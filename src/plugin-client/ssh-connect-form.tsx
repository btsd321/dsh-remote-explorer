/**
 * @file SSH 连接表单（含高级选项三弹窗）
 * @description SSH 连接表单（ssh-panel 的子组件）：主机/目录/密码/私钥
 *              等连接字段、高级选项折叠区（端口/版本/开关 + 跳板机/环境
 *              变量/代理三个弹窗入口）与连接发起。面板（ssh-panel）只保留
 *              会话表、进度日志与轮询编排——表单经 onConnected 回调上抛
 *              连接结果，不感知轮询细节。
 *
 * 高级选项的持久化语义（用户拍板）：
 * - **按传输形态分域只记上一次输入**（~/.dsh/remote-advanced.json 的 ssh
 *   域，域内不按主机区分）：换主机连接沿用同一份 env/proxy/跳板
 *   target+私钥；WSL 域另存（本表单只读写 ssh 域）
 * - **连接密码绝不落盘**：表单密码与跳板机密码都只在内存（连接请求携带），
 *   连接尝试结束后立即清除引用（JS 字符串不可清零是已知限制，靠 GC）
 * - 跳板机按主机类型分流（详见 jump-host-dialog）：config 别名只读、
 *   user@host[:port] 可编辑；连接请求只在直连目标时携带跳板条目
 *
 * 凭据纪律：密码框旁明示「仅存宿主进程内存」；提交成功或失败后立即清掉
 * 本地 state 引用（宿主侧同样不落盘不进日志）。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { JumpEntry, SshHostSummary } from '../hosts/ssh-config-parser.js';
import type { LocalResourceDownloadMode } from '../provision/local-download-mode.js';
import type { DeploymentMode } from '../provision/intranet-runtime.js';
import type { RemoteExplorerLocaleKey } from './locales.js';
import { messageOf, fetchAdvanced, postAdvanced, postConnect, type PanelSession } from './api.js';
import { HostPicker } from './host-picker.js';
import { VersionPicker } from './version-picker.js';
import { useDshVersions } from './use-dsh-versions.js';
import { useNodeVersions } from './use-node-versions.js';
import { OVERLAY_INTENT_ORIGIN } from './remote-window.js';
import { EnvDialog } from './dialogs/env-dialog.js';
import { ProxyDialog } from './dialogs/proxy-dialog.js';
import { JumpHostDialog } from './dialogs/jump-host-dialog.js';
import { formRuntimeOverrides } from './runtime-options.js';
import { DESKTOP } from './constants.js';
import { Button } from './ui/button.js';
import { IconRefresh } from './ui/icons.js';
import { Input } from './ui/input.js';
import { Field } from './field.js';
import css from './styles/form.module.css';

/** localStorage 里「上次远端目录」的键前缀（按主机别名记忆） */
const LAST_CWD_KEY_PREFIX = 'dsh-remote-explorer:lastCwd:';

/** localStorage 里「上次 dsh 版本」的键（SSH 域，不按主机区分） */
const DSH_VERSION_KEY = 'dsh-remote-explorer:dshVersion:ssh';

/** localStorage 里「上次 Node 版本」的键（SSH 域，不按主机区分） */
const NODE_VERSION_KEY = 'dsh-remote-explorer:nodeVersion:ssh';

/** 直连语法粗判（与宿主 parseAdHocHost 同族形态：user@host[:port]） */
const AD_HOC_HOST_RE = /^([^@\s]+)@([^@\s]+?)(?::(\d+))?$/;

/** 表单 props */
export interface SshConnectFormProps {
  /** 命名空间绑定的翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
  /** 主机列表（HostPicker 与跳板机弹窗分流共用） */
  hosts: SshHostSummary[];
  /** 已连接主机别名集合（按钮形态切换判定） */
  connectedHostAliases: ReadonlySet<string>;
  /**
   * 连接已受理回调（postConnect 成功）：面板接管选中态与窗口导航意图，
   * 表单不感知轮询细节
   */
  onConnected: (session: PanelSession, mode: 'current' | 'new' | 'window') => void;
  /** 断开某主机在本进程维持的全部活跃会话（面板层：需要会话表数据） */
  onDisconnectHost: (hostAlias: string) => void;
  /** 刷新主机列表（面板层：重读 ssh config） */
  onRefreshHosts: () => void;
}

/**
 * SSH 连接表单。
 *
 * @param props - 见 {@link SshConnectFormProps}
 * @returns 表单区块
 */
export function SshConnectForm(props: SshConnectFormProps): ReactNode {
  const { t, hosts, connectedHostAliases, onConnected, onDisconnectHost, onRefreshHosts } = props;

  // ---- 连接表单状态 ----
  const [host, setHost] = React.useState('');
  const [cwd, setCwd] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [privateKey, setPrivateKey] = React.useState('');
  const [localPort, setLocalPort] = React.useState('');
  const [nodeVersion, setNodeVersion] = React.useState(() => {
    try { return localStorage.getItem(NODE_VERSION_KEY) ?? ''; } catch { return ''; }
  });
  const [dshVersion, setDshVersion] = React.useState(() => {
    try { return localStorage.getItem(DSH_VERSION_KEY) ?? ''; } catch { return ''; }
  });
  const [forceRestart, setForceRestart] = React.useState(false);
  const [refreshMirrors, setRefreshMirrors] = React.useState(false);
  /**
   * 本地资源下载模式。
   *
   * 唯一持久化位置是宿主侧 advanced-store 的 SSH 域（与代理/环境变量/跳板机
   * 三个弹窗同一份文件）：挂载时 GET /advanced 读回，用户改选时立即 POST 写回。
   * 不用 localStorage——同一个设置有两份存储必然对不上（面板显示一个值、
   * 命令入口连接时读到另一个值）。三值里 auto 就是默认语义，因此无需「清除」。
   */
  const [localResourceDownload, setLocalResourceDownload] =
    React.useState<LocalResourceDownloadMode>('auto');
  /**
   * 部署方式与内网运行时输入。
   *
   * undefined = 用户尚未在面板显式选择/存储过：连接请求不带该字段，让宿主
   * 回落到插件配置（例如管理员把 offline 设为默认），避免表单默认值 auto
   * 意外覆盖全局严格离线配置。
   */
  const [deploymentMode, setDeploymentMode] = React.useState<DeploymentMode | undefined>(undefined);
  const [nodePath, setNodePath] = React.useState('');
  const [npmRegistry, setNpmRegistry] = React.useState('');
  // auto 的显式源独立保存，避免把 existing 的历史输入当成本次覆盖。
  const [autoNpmRegistry, setAutoNpmRegistry] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const [formError, setFormError] = React.useState('');

  // ---- 三个弹窗入口按钮的 ref：弹窗关闭后焦点回到触发按钮 ----
  const jumpButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const envButtonRef = React.useRef<HTMLButtonElement | null>(null);
  const proxyButtonRef = React.useRef<HTMLButtonElement | null>(null);

  // ---- 高级选项折叠区（校验失败时自动展开，让用户看到折叠区里的错误字段） ----
  const detailsRef = React.useRef<HTMLDetailsElement | null>(null);

  // ---- 高级选项弹窗（null = 全关；三个互斥，同时只开一个） ----
  const [openDialog, setOpenDialog] = React.useState<'jump' | 'env' | 'proxy' | null>(null);
  const closeDialog = React.useCallback((): void => {
    setOpenDialog(null);
  }, []);

  // ---- 跳板机条目（直连主机专用；含内存态密码，绝不落盘） ----
  /**
   * 弹窗保存后的完整条目快照。undefined = 用户未保存过弹窗（连接请求不带
   * jumpHosts，宿主回落全局存储的持久化子集）；密码在每次连接尝试后清除
   * （targets/私钥保留在内存里继续沿用）
   */
  const [jumpEntries, setJumpEntries] = React.useState<JumpEntry[] | undefined>(undefined);

  // ---- 版本下拉列表（挂载时探测 registry/发行站填充 datalist） ----
  const dshVersions = useDshVersions();
  const nodeVersions = useNodeVersions();

  // 挂载时读回宿主侧持久化的本地资源下载模式（SSH 域）
  React.useEffect(() => {
    let cancelled = false;
    void fetchAdvanced('ssh')
      .then(payload => {
        if (cancelled) return;
        if (payload.localResourceDownload !== undefined) {
          setLocalResourceDownload(payload.localResourceDownload);
        }
        if (payload.deploymentMode !== undefined) setDeploymentMode(payload.deploymentMode);
        if (payload.nodePath !== undefined) setNodePath(payload.nodePath);
        if (payload.npmRegistry !== undefined) setNpmRegistry(payload.npmRegistry);
      })
      .catch(() => { /* 读取失败沿用默认 auto；不阻断表单填写 */ });
    return () => { cancelled = true; };
  }, []);

  /**
   * 改选本地资源下载模式：先更新本地态（UI 立即响应），再写回宿主 side
   * SSH 域。写失败只提示不阻断——连接请求本身也会带上当前值，用户看到的
   * 选择在本次连接里照样生效。
   *
   * @param mode - 新选择的模式
   */
  const onLocalResourceDownloadChange = (mode: LocalResourceDownloadMode): void => {
    setLocalResourceDownload(mode);
    void postAdvanced('ssh', { localResourceDownload: mode })
      .catch(error => { setFormError(`${t('dlgSaveError')}${messageOf(error)}`); });
  };

  /**
   * 改选部署方式：立即写回宿主侧 SSH 域（与本地资源下载同语义）。
   *
   * @param mode - 新选择
   */
  const onDeploymentModeChange = (mode: DeploymentMode): void => {
    setDeploymentMode(mode);
    void postAdvanced('ssh', { deploymentMode: mode })
      .catch(error => { setFormError(`${t('dlgSaveError')}${messageOf(error)}`); });
  };

  /**
   * 主机输入是否直连语法（跳板机携带判据：仅直连目标把面板跳板条目放进
   * 连接请求——config 别名主机的跳板由 ssh config 决定，带了也会被服务端
   * 忽略并打 warn，不如前端就不带）。
   */
  const hostIsAdHoc = (value: string): boolean => {
    const trimmed = value.trim();
    if (trimmed === '') return false;
    if (AD_HOC_HOST_RE.test(trimmed) === false) return false;
    return !hosts.some(item => item.alias.toLowerCase() === trimmed.toLowerCase());
  };

  // 换主机时带出上次用过的远端目录（localStorage 记忆）
  const onHostChange = (value: string): void => {
    setHost(value);
    try {
      setCwd(localStorage.getItem(`${LAST_CWD_KEY_PREFIX}${value}`) ?? '');
    } catch { /* 隐私模式等场景 localStorage 不可用，跳过记忆 */ }
  };

  /**
   * 发起连接。
   *
   * @param mode - 窗口形态：current/new = 浏览器端双入口（同标签倒计时 /
   *               会话行开新标签）；window = 桌面端整窗浮动桌面
   */
  const onConnect = async (mode: 'current' | 'new' | 'window'): Promise<void> => {
    if (host.trim() === '' || busy) return;
    if (deploymentMode === 'existing' && npmRegistry.trim() === '') {
      // 错误字段在折叠区里：先把折叠区展开，用户才看得到红字与字段
      setFormError(t('npmRegistryRequired'));
      if (detailsRef.current !== null) detailsRef.current.open = true;
      return;
    }
    setBusy(true);
    setFormError('');
    try {
      const port = Number.parseInt(localPort, 10);
      // 记住本次输入（宿主侧 SSH 域）：保存失败不阻断连接——连接请求本身
      // 也携带同一组值，用户看到的配置在本次连接照样生效
      try {
        await postAdvanced('ssh', {
          ...(deploymentMode !== undefined ? { deploymentMode } : {}),
          // auto 模式不覆盖此前保存的 existing 配置，方便来回切换
          ...(deploymentMode === 'existing'
            ? { nodePath: nodePath.trim(), npmRegistry: npmRegistry.trim() }
            : {}),
        });
      } catch { /* 持久化失败不影响本次连接 */ }
      const session = await postConnect({
        hostAlias: host.trim(),
        ...(cwd.trim() !== '' ? { cwd: cwd.trim() } : {}),
        ...(password !== '' ? { password } : {}),
        ...(privateKey.trim() !== '' ? { privateKey: privateKey.trim() } : {}),
        ...(Number.isFinite(port) && port > 0 ? { localPort: port } : {}),
        ...(nodeVersion.trim() !== '' ? { nodeVersion: nodeVersion.trim() } : {}),
        ...(dshVersion.trim() !== '' ? { dshVersion: dshVersion.trim() } : {}),
        // 总是带上当前选择：写回 /advanced 失败时这里仍能保证「用户看到什么就
        // 用什么」（请求值优先于宿主存储值）
        localResourceDownload,
        ...(deploymentMode !== undefined ? { deploymentMode } : {}),
        ...formRuntimeOverrides(deploymentMode, nodePath, npmRegistry, autoNpmRegistry),
        forceRestart,
        refreshMirrors,
        // 跳板机条目：仅直连目标携带（分流规则见文件头）；面板未配置过弹窗
        // 时不带（宿主回落全局存储的持久化子集）
        ...(hostIsAdHoc(host) && jumpEntries !== undefined && jumpEntries.length > 0
          ? { jumpHosts: jumpEntries }
          : {}),
        // 管理页 origin：浏览器端给真实 origin（handoff「返回」同标签导航回
        // 管理页）；桌面端给假意图 origin——webview 策略拒绝导航回应用
        // origin，改用这个 origin 让 handoff 三个动作变成可被整窗浮层拦截
        // 的意图信号（见 remote-window.tsx 文件头）
        managerUrl: DESKTOP ? OVERLAY_INTENT_ORIGIN : window.location.origin,
      });
      try {
        localStorage.setItem(`${LAST_CWD_KEY_PREFIX}${host.trim()}`, cwd.trim());
        // dsh 版本按传输形态（SSH）记忆，下次连接时恢复上次选择
        localStorage.setItem(DSH_VERSION_KEY, dshVersion.trim());
        // Node 版本同纪律（SSH 域独立记忆）
        localStorage.setItem(NODE_VERSION_KEY, nodeVersion.trim());
      } catch { /* 记忆失败不影响连接 */ }
      onConnected(session, mode);
    } catch (error) {
      setFormError(messageOf(error));
    } finally {
      // 无论成败立即丢弃密码引用（宿主侧也只存内存）；跳板机密码同纪律——
      // targets/私钥保留，下次连接要重新输密码
      setPassword('');
      setJumpEntries(prev => prev === undefined ? undefined : stripJumpPasswords(prev));
      setBusy(false);
    }
  };


  // existing 模式下「内网 npm 源必填」的字段级错误；不以此禁用按钮——错误文案在折叠区
  // 里，禁用只会让用户看到一个没有解释的灰按钮。提交时 onConnect 报 formError 并展开折叠
  const registryError = deploymentMode === 'existing' && npmRegistry.trim() === ''
    ? t('npmRegistryRequired')
    : undefined;

  /**
   * 底部主操作区：已连接主机 → 断开；否则桌面端单入口 / 浏览器端双入口。
   * 三分支拆开写（不用嵌套三元），每条分支的语义各自独立。
   *
   * @returns 主操作按钮
   */
  const renderPrimaryActions = (): ReactNode => {
    if (host.trim() !== '' && connectedHostAliases.has(host.trim())) {
      // 选中已连接主机：按钮组整体切换为「断开」（含连接中与外部视图的主机都算
      // 已连接；断开逻辑在面板层——需要会话表数据）
      return (
        <Button variant="danger" disabled={busy} onClick={() => { void onDisconnectHost(host.trim()); }}>
          {busy ? t('connecting') : t('disconnect')}
        </Button>
      );
    }
    if (DESKTOP) {
      // 桌面端单入口：就绪后开整窗浮动桌面（桌面壳无跨 origin 导航能力）
      return (
        <Button variant="primary" disabled={busy || host.trim() === ''} onClick={() => { void onConnect('window'); }}>
          {busy ? t('connecting') : t('connectWindow')}
        </Button>
      );
    }
    // 浏览器端双入口（VS Code 语义）：当前标签 = 就绪后同标签切入；新标签 = 本页留守管理
    return (
      <>
        <Button variant="primary" disabled={busy || host.trim() === ''} onClick={() => { void onConnect('current'); }}>
          {busy ? t('connecting') : t('connectCurrent')}
        </Button>
        <Button variant="outline" disabled={busy || host.trim() === ''} onClick={() => { void onConnect('new'); }}>
          {t('connectNew')}
        </Button>
      </>
    );
  };

  return (
    <section className={css.form}>
      <div className={css.fields}>
        <Field label={t('host')} helper={t('hostHelper')}>
          {({ id, describedBy }) => (
            <span className={css.inlineRow}>
              <HostPicker
                id={id}
                describedBy={describedBy}
                value={host}
                onChange={onHostChange}
                hosts={hosts}
                connectedHosts={connectedHostAliases}
                t={t}
              />
              <Button variant="ghost" size="sm" aria-label={t('refreshHosts')}
                icon={<IconRefresh />} title={t('refreshHosts')} onClick={onRefreshHosts} />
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
        <Field label={t('password')} helper={t('passwordWarning')}>
          {({ id, describedBy }) => (
            <Input id={id} aria-describedby={describedBy} type="password" autoComplete="off"
              value={password} onChange={event => setPassword(event.target.value)} />
          )}
        </Field>
      </div>

      <details ref={detailsRef} className={css.disclosure}>
        <summary className={css.summary}>
          <span className={css.chevron} aria-hidden="true" />
          {t('advanced')}
        </summary>
        <div className={css.disclosureBody}>
          {/* 高级选项三弹窗入口：连接前可配（全局记忆；跳板机按主机类型分流） */}
          <div className={css.dialogEntries}>
            <Button ref={jumpButtonRef} variant="outline" size="sm" onClick={() => { setOpenDialog('jump'); }}>{t('advancedJump')}</Button>
            <Button ref={envButtonRef} variant="outline" size="sm" onClick={() => { setOpenDialog('env'); }}>{t('advancedEnv')}</Button>
            <Button ref={proxyButtonRef} variant="outline" size="sm" onClick={() => { setOpenDialog('proxy'); }}>{t('advancedProxy')}</Button>
          </div>
          <div className={css.fields}>
            <Field label={t('privateKey')}>
              {({ id }) => (
                <Input id={id} mono value={privateKey} placeholder="~/.ssh/id_ed25519"
                  onChange={event => setPrivateKey(event.target.value)} />
              )}
            </Field>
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
            <Field label={t('deploymentMode')}>
              {({ id }) => (
                <select id={id} className={css.select} value={deploymentMode ?? 'auto'}
                  onChange={event => { onDeploymentModeChange(event.target.value as DeploymentMode); }}>
                  <option value="auto">{t('deploymentModeAuto')}</option>
                  <option value="existing">{t('deploymentModeExisting')}</option>
                  <option value="offline">{t('deploymentModeOffline')}</option>
                </select>
              )}
            </Field>
            {deploymentMode === 'existing'
              ? (
                <Field label={t('existingNodePath')}>
                  {({ id }) => (
                    <Input id={id} mono value={nodePath} placeholder="/opt/node/bin/node"
                      onChange={event => setNodePath(event.target.value)} />
                  )}
                </Field>
              )
              : null}
            {deploymentMode !== 'offline'
              ? (
                <Field label={t('npmRegistry')} error={registryError}>
                  {({ id, describedBy }) => (
                    <Input id={id} aria-describedby={describedBy} mono
                      value={deploymentMode === 'existing' ? npmRegistry : autoNpmRegistry}
                      placeholder="https://nexus.example.com/repository/npm/"
                      onChange={event => (deploymentMode === 'existing'
                        ? setNpmRegistry(event.target.value)
                        : setAutoNpmRegistry(event.target.value))} />
                  )}
                </Field>
              )
              : null}
            <Field label={t('localResourceDownload')}>
              {({ id }) => (
                <select id={id} className={css.select} value={localResourceDownload}
                  onChange={event => { onLocalResourceDownloadChange(event.target.value as LocalResourceDownloadMode); }}>
                  <option value="auto">{t('localResourceDownloadAuto')}</option>
                  <option value="always">{t('localResourceDownloadAlways')}</option>
                  <option value="off">{t('localResourceDownloadOff')}</option>
                </select>
              )}
            </Field>
            <label className={css.check}>
              <input type="checkbox" checked={forceRestart}
                onChange={event => setForceRestart(event.target.checked)} />
              {t('forceRestart')}
            </label>
            <label className={css.check}>
              <input type="checkbox" checked={refreshMirrors}
                onChange={event => setRefreshMirrors(event.target.checked)} />
              {t('refreshMirrors')}
            </label>
          </div>
        </div>
      </details>

      <div className={css.footer}>
        {renderPrimaryActions()}
        {formError !== ''
          ? <p className={css.formError} role="alert">{t('connectError')}：{formError}</p>
          : null}
      </div>

      {/* ---- 高级选项弹窗（三选一挂载；共享 DialogShell 浮层）。环境变量
          弹窗读写 ssh 域——高级选项按传输形态分域存储 ---- */}
      {openDialog === 'jump'
        ? <JumpHostDialog hostValue={host} hosts={hosts} onClose={closeDialog} triggerRef={jumpButtonRef}
          onSaved={entries => { setJumpEntries(entries); }} t={t} />
        : null}
      {openDialog === 'env' ? <EnvDialog transportType="ssh" onClose={closeDialog} t={t} triggerRef={envButtonRef} /> : null}
      {openDialog === 'proxy' ? <ProxyDialog onClose={closeDialog} t={t} triggerRef={proxyButtonRef} /> : null}
    </section>
  );
}

/**
 * 剥离跳板机条目的密码字段（连接尝试后的内存清理——targets/私钥保留，
 * 密码要求用户下次连接重新输入）。
 *
 * @param entries - 完整条目（可能含密码）
 * @returns 不含密码的条目
 */
function stripJumpPasswords(entries: readonly JumpEntry[]): JumpEntry[] {
  return entries.map(entry => ({
    target: entry.target,
    ...(entry.identityFile !== undefined ? { identityFile: entry.identityFile } : {}),
  }));
}

