/**
 * @file WSL 远程会话管理面板
 * @description 专管 WSL（Windows Subsystem for Linux）传输类型的连接表单、
 *              会话表与进度日志。布局与 SSH 面板类似但简化：无密码/私钥字段，
 *              以发行版下拉选择替代主机别名输入。数据全部来自宿主
 *              /api/dsh-remote-explorer/* 路由（同源 fetch 自动带 dsh 会话
 *              Cookie），列表 2s 轮询、选中会话的日志 1.5s 增量轮询。
 *
 * 窗口形态分流逻辑与 SSH 面板一致（桌面端整窗浮层、浏览器端双入口）。
 * 连接时 postConnect 传 transportType='wsl' + distroName + wslUser。
 *
 * 高级选项按传输形态分域：本面板挂环境变量弹窗（读写 wsl 域，域内只有
 * env——WSL 无代理、无跳板机概念，不提供这两项入口）。
 *
 * 样式：宿主 --dsw-* 令牌 + CSS Module（form / picker / page），与 ssh-panel
 * 共用 Field/Input/Button 基础控件和 SessionList/LogView 组件。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { RemoteExplorerLocaleKey } from './locales.js';
import {
  messageOf, postConnect, postDisconnect, probeWslDistros,
  type WslDistroSummary,
} from './api.js';
import { openRemoteWindow, OVERLAY_INTENT_ORIGIN } from './remote-window.js';
import { SessionList } from './session-list.js';
import { LogView } from './log-view.js';
import { EnvDialog } from './dialogs/env-dialog.js';
import { createLogger } from '../util/logger.js';
import { DESKTOP, HANDOFF_COUNTDOWN_SECONDS } from './constants.js';
import { useSessionPolling } from './use-session-polling.js';
import { useDshVersions } from './use-dsh-versions.js';
import { useNodeVersions } from './use-node-versions.js';
import { VersionPicker } from './version-picker.js';
import { Button } from './ui/button.js';
import { IconRefresh } from './ui/icons.js';
import { Input } from './ui/input.js';
import { Field } from './field.js';
import css from './styles/form.module.css';
import pickerCss from './styles/picker.module.css';
import pageCss from './styles/page.module.css';

// 标题与说明由页面壳（remote-session-page）统一；本面板只是 tab 下的一块内容

const logger = createLogger('wsl-panel');

/** localStorage 里「上次远端目录」的键前缀（按发行版记忆） */
const LAST_CWD_KEY_PREFIX = 'dsh-remote-explorer:wsl:lastCwd:';

/** localStorage 里「上次 dsh 版本」的键（WSL 域，不按发行版区分） */
const DSH_VERSION_KEY = 'dsh-remote-explorer:dshVersion:wsl';

/** localStorage 里「上次 Node 版本」的键（WSL 域，不按发行版区分） */
const NODE_VERSION_KEY = 'dsh-remote-explorer:nodeVersion:wsl';

/** 面板 props：locale 面由 slots 框架注入 */
export interface WslSessionPanelProps {
  /** 命名空间绑定的翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
}

/**
 * WSL 远程会话管理面板。
 *
 * @param props - locale 注入面
 * @returns 面板内容
 */
export function WslSessionPanel(props: WslSessionPanelProps): ReactNode {
  const { t } = props;

  // ---- 连接表单状态 ----
  const [distroName, setDistroName] = React.useState('');
  const [cwd, setCwd] = React.useState('');
  const [wslUser, setWslUser] = React.useState('');
  const [localPort, setLocalPort] = React.useState('');
  const [nodeVersion, setNodeVersion] = React.useState(() => {
    try { return localStorage.getItem(NODE_VERSION_KEY) ?? ''; } catch { return ''; }
  });
  const [dshVersion, setDshVersion] = React.useState(() => {
    try { return localStorage.getItem(DSH_VERSION_KEY) ?? ''; } catch { return ''; }
  });
  const [forceRestart, setForceRestart] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [formError, setFormError] = React.useState('');

  // ---- 数据状态 ----
  const [distros, setDistros] = React.useState<WslDistroSummary[]>([]);
  /** 发行版**查询**失败原因（区别于「确实没装」——不能显示成未安装） */
  const [distroError, setDistroError] = React.useState('');
  const dshVersions = useDshVersions();
  const nodeVersions = useNodeVersions();
  const [stopRemote, setStopRemote] = React.useState(true);

  // ---- 环境变量弹窗入口按钮的 ref：关闭后焦点回到它 ----
  const envButtonRef = React.useRef<HTMLButtonElement | null>(null);

  // ---- 高级选项弹窗（null = 关闭；WSL 只挂环境变量弹窗，读写 wsl 域） ----
  const [openDialog, setOpenDialog] = React.useState<'env' | null>(null);
  const closeDialog = React.useCallback((): void => {
    setOpenDialog(null);
  }, []);

  // ---- 会话轮询（提取到共享 Hook，消除与 ssh-panel 的重复） ----
  const {
    sessions, loadError, setLoadError, selectedId, setSelectedId, log,
    pendingNav, countdown, setCountdown,
  } = useSessionPolling({
    onSessionReady: (ready) => {
      // Hook 保证调用时 ready.url 已定义；此处再守一次满足类型检查
      if (ready.url === undefined) return;
      // 会话就绪：一次性日志 + 触发窗口交接
      logger.info('会话就绪，触发窗口交接', { mode: pendingNav.current?.mode, url: ready.url, sessionId: ready.sessionId });
      if (pendingNav.current?.mode === 'window') {
        openRemoteWindow({
          sessionId: ready.sessionId,
          url: ready.url,
          hostAlias: ready.hostAlias,
        });
      } else if (pendingNav.current?.mode === 'current') {
        setCountdown({ url: ready.url, seconds: HANDOFF_COUNTDOWN_SECONDS });
      }
    },
    onSessionError: (sessionId) => {
      logger.info('会话连接失败', { sessionId });
    },
  });

  // 发行版列表：挂载时拉一次；「刷新」按钮带 refresh=1。
  // 用 probe 而不是 fetch：wsl.exe 查询失败（超时/服务未起）必须显示原因，
  // 不能退化成「未检测到发行版」——那正是本版要修的误导
  const loadDistros = React.useCallback(async (refresh: boolean): Promise<void> => {
    try {
      const result = await probeWslDistros(refresh);
      setDistros(result.distros);
      setDistroError(result.error ?? '');
    } catch (error) {
      // 请求本身失败（401 / 网络）：走会话级错误；wsl.exe 的失败在 probe 的 error 里
      setLoadError(messageOf(error));
    }
  }, [setLoadError]);
  React.useEffect(() => { void loadDistros(false); }, [loadDistros]);


  // 换发行版时带出上次用过的远端目录
  const onDistroChange = (value: string): void => {
    setDistroName(value);
    try {
      setCwd(localStorage.getItem(`${LAST_CWD_KEY_PREFIX}${value}`) ?? '');
    } catch { /* 隐私模式等场景 localStorage 不可用，跳过记忆 */ }
  };

  /**
   * 发起 WSL 连接。
   *
   * @param mode - 窗口形态
   */
  const onConnect = async (mode: 'current' | 'new' | 'window'): Promise<void> => {
    if (distroName.trim() === '' || busy) return;
    setBusy(true);
    setFormError('');
    try {
      const port = Number.parseInt(localPort, 10);
      logger.info('postConnect 请求', { distroName: distroName.trim(), mode, desktop: DESKTOP });
      const session = await postConnect({
        // WSL 模式下 hostAlias 带 wsl: 前缀，与 CLI 和 WslTransport.hostAlias 保持一致
        hostAlias: `wsl:${distroName.trim()}`,
        transportType: 'wsl',
        distroName: distroName.trim(),
        ...(wslUser.trim() !== '' ? { wslUser: wslUser.trim() } : {}),
        ...(cwd.trim() !== '' ? { cwd: cwd.trim() } : {}),
        ...(Number.isFinite(port) && port > 0 ? { localPort: port } : {}),
        ...(nodeVersion.trim() !== '' ? { nodeVersion: nodeVersion.trim() } : {}),
        ...(dshVersion.trim() !== '' ? { dshVersion: dshVersion.trim() } : {}),
        forceRestart,
        managerUrl: DESKTOP ? OVERLAY_INTENT_ORIGIN : window.location.origin,
      });
      logger.info('postConnect 返回', { sessionId: session.sessionId, connecting: session.connecting, url: session.url });
      pendingNav.current = { sessionId: session.sessionId, mode };
      try {
        localStorage.setItem(`${LAST_CWD_KEY_PREFIX}${distroName.trim()}`, cwd.trim());
        // dsh 版本按传输形态（WSL）记忆，下次连接时恢复上次选择
        localStorage.setItem(DSH_VERSION_KEY, dshVersion.trim());
        // Node 版本同纪律（WSL 域独立记忆）
        localStorage.setItem(NODE_VERSION_KEY, nodeVersion.trim());
      } catch { /* 记忆失败不影响连接 */ }
      setSelectedId(session.sessionId);
    } catch (error) {
      setFormError(messageOf(error));
    } finally {
      setBusy(false);
    }
  };

  const onDisconnect = async (target: string): Promise<void> => {
    setLoadError('');
    try {
      await postDisconnect(target, stopRemote);
    } catch (error) {
      setLoadError(messageOf(error));
    }
  };

  /** 格式化发行版状态文案 */
  const formatState = (state: string): string => {
    const lower = state.toLowerCase();
    if (lower === 'running') return t('wslStateRunning');
    if (lower === 'stopped') return t('wslStateStopped');
    return state;
  };

  // 日志标题旁显示当前选中的会话名
  const selected = sessions.find(item => item.sessionId === selectedId);

  return (
    <div className={pageCss.panel}>
      {/* ---- 同标签自动切入远端的倒计时（可取消） ---- */}
      {countdown !== null
        ? (
          <div className={pageCss.countdown}>
            <span>{t('countdown')} {countdown.seconds}s</span>
            <Button variant="outline" size="sm"
              onClick={() => { pendingNav.current = null; setCountdown(null); }}>
              {t('cancelCountdown')}
            </Button>
          </div>
        )
        : null}

      {/* ---- 连接表单 ---- */}
      <section className={css.form}>
        <div className={css.fields}>
          <Field label={t('wslDistro')}
            error={distroError === '' ? undefined : `${t('loadError')}：${distroError}`}
            helper={distroError === '' && distros.length === 0 ? t('wslNoDistros') : undefined}>
            {({ id, describedBy }) => (
              <span className={css.inlineRow}>
                <input
                  id={id}
                  type="text"
                  aria-describedby={describedBy}
                  list={`${id}-datalist`}
                  className={`${pickerCss.input} ${pickerCss.mono}`}
                  value={distroName}
                  placeholder={t('wslDistroPlaceholder')}
                  autoComplete="off"
                  spellCheck={false}
                  onChange={event => onDistroChange(event.target.value)}
                />
                <datalist id={`${id}-datalist`}>
                  {distros.map(distro => (
                    <option key={distro.name} value={distro.name}>
                      {`${distro.name} (${t('wslVersion')} ${distro.version}, ${formatState(distro.state)}${distro.isDefault ? `, ${t('wslDefault')}` : ''})`}
                    </option>
                  ))}
                </datalist>
                <Button variant="ghost" size="sm" aria-label={t('refreshDistros')}
                  icon={<IconRefresh />} title={t('refreshDistros')} onClick={() => { void loadDistros(true); }} />
              </span>
            )}
          </Field>
          <Field label={t('cwd')} helper={t('cwdHelper')}>
            {({ id, describedBy }) => (
              <Input id={id} aria-describedby={describedBy} mono
                value={cwd} placeholder={t('cwdPlaceholder')}
                onChange={event => setCwd(event.target.value)} />
            )}
          </Field>
          <Field label={t('wslUser')} helper={t('wslUserHelper')}>
            {({ id, describedBy }) => (
              <Input id={id} aria-describedby={describedBy} mono
                value={wslUser} placeholder={t('wslUserPlaceholder')}
                onChange={event => setWslUser(event.target.value)} />
            )}
          </Field>
        </div>

        <details className={css.disclosure}>
          <summary className={css.summary}>
            <span className={css.chevron} aria-hidden="true" />
            {t('advanced')}
          </summary>
          <div className={css.disclosureBody}>
            {/* WSL 只有环境变量（无代理/跳板机概念）；对齐 ssh-connect-form */}
            <div className={css.dialogEntries}>
              <Button ref={envButtonRef} variant="outline" size="sm" onClick={() => { setOpenDialog('env'); }}>{t('advancedEnv')}</Button>
            </div>
            <div className={css.fields}>
              <Field label={t('localPort')}>
                {({ id }) => (
                  <Input id={id} inputMode="numeric" value={localPort} placeholder="0"
                    onChange={event => setLocalPort(event.target.value)} />
                )}
              </Field>
              <Field label={t('nodeVersion')}>
                {({ id }) => (
                  <VersionPicker id={id} value={nodeVersion} onChange={setNodeVersion}
                    versions={nodeVersions} placeholder={nodeVersions[0] ?? 'v24'} />
                )}
              </Field>
              <Field label={t('dshVersion')}>
                {({ id }) => (
                  <VersionPicker id={id} value={dshVersion} onChange={setDshVersion} versions={dshVersions} />
                )}
              </Field>
              <label className={css.check}>
                <input type="checkbox" checked={forceRestart}
                  onChange={event => setForceRestart(event.target.checked)} />
                {t('forceRestart')}
              </label>
            </div>
          </div>
        </details>

        <div className={css.footer}>
          {DESKTOP
            ? (
              <Button variant="primary" disabled={busy || distroName.trim() === ''}
                onClick={() => { void onConnect('window'); }}>
                {busy ? t('connecting') : t('connectWindow')}
              </Button>
            )
            : (
              <>
                <Button variant="primary" disabled={busy || distroName.trim() === ''}
                  onClick={() => { void onConnect('current'); }}>
                  {busy ? t('connecting') : t('connectCurrent')}
                </Button>
                <Button variant="outline" disabled={busy || distroName.trim() === ''}
                  onClick={() => { void onConnect('new'); }}>
                  {t('connectNew')}
                </Button>
              </>
            )}
          {formError !== ''
            ? <p className={css.formError} role="alert">{t('connectError')}：{formError}</p>
            : null}
        </div>

        {/* ---- 高级选项弹窗（环境变量，读写 wsl 域；共享 DialogShell 浮层） ---- */}
        {openDialog === 'env' ? <EnvDialog transportType="wsl" onClose={closeDialog} t={t} triggerRef={envButtonRef} /> : null}
      </section>

      {/* ---- 会话列表（共享组件） ---- */}
      <section>
        <div className={pageCss.sectionHead}>
          <strong>{t('sessions')}</strong>
          <label className={pageCss.check}>
            <input type="checkbox" checked={stopRemote}
              onChange={event => setStopRemote(event.target.checked)} />
            {t('stopRemote')}
          </label>
        </div>
        <SessionList
          t={t}
          sessions={sessions}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onDisconnect={target => { void onDisconnect(target); }}
          loadError={loadError}
          isDesktop={DESKTOP}
        />
      </section>

      {/* ---- 进度日志（共享组件） ---- */}
      <section>
        <div className={pageCss.sectionHead}>
          <strong>{t('log')}</strong>
          {selected !== undefined && <span className={pageCss.sectionContext}>{selected.hostAlias}</span>}
        </div>
        <LogView t={t} log={log} selectedId={selectedId} />
      </section>
    </div>
  );
}
