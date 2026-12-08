/**
 * @file SSH 远程会话管理面板
 * @description 面板壳：连接表单（ssh-connect-form，含高级选项三弹窗）、
 *              会话表与进度日志的编排。数据全部来自宿主
 *              /api/dsh-remote-explorer/* 路由（同源 fetch 自动带 dsh 会话
 *              Cookie），列表 2s 轮询、选中会话的日志 1.5s 增量轮询。
 *              连接表单子系统已拆出（状态与提交逻辑见 ssh-connect-form.tsx），
 *              本文件只做轮询接线与会话/日志呈现。
 *
 * 窗口形态按环境分流（桌面壳单 OS 窗口，跨 origin 导航全被甩给系统浏览器）：
 * - 桌面端：单按钮「在新窗口连接」；就绪后开整窗浮动桌面（remote-window.tsx
 *   的 body 级 webview 覆盖浮层，远程页面铺满整窗、无自建顶栏）。managerUrl 传
 *   假意图 origin，让远端 handoff pill 的返回/关闭/停止变成可被浮层拦截的意图信号
 * - 浏览器端：双入口原样——「当前标签」就绪后 3 秒倒计时同标签切入；
 *   「新标签」target=_blank 弹新页（session.url = 隧道转发后的**远端 dsh
 *   界面**，含远端访问令牌，语义等同 CLI 把 URL 打进终端后用户点开）
 *
 * 样式纪律：不猜 dsh 设计令牌名（错名 = 文字不可见，参考插件踩过 *-fill
 *   当文字色的坑）——中性色一律 inherit/rgba 半透明灰，仅状态点用语义色；
 *   深浅主题都成立。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { SshHostSummary } from '../hosts/ssh-config-parser.js';
import type { RemoteExplorerLocaleKey } from './locales.js';
import {
  fetchHosts, messageOf, postDisconnect, type PanelSession,
} from './api.js';
import { openRemoteWindow } from './remote-window.js';
import { SshConnectForm } from './ssh-connect-form.js';
import { Button } from './ui/button.js';
import pageCss from './styles/page.module.css';
import { SessionList } from './session-list.js';
import { LogView } from './log-view.js';
import { DESKTOP, HANDOFF_COUNTDOWN_SECONDS } from './constants.js';
import { useSessionPolling } from './use-session-polling.js';

/** 面板 props：locale 面由 slots 框架注入（注册时声明了 locale 命名空间） */
export interface SshSessionPanelProps {
  /** 命名空间绑定的翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
}

/**
 * SSH 远程会话管理面板。
 *
 * @param props - locale 注入面
 * @returns 面板内容
 */
export function SshSessionPanel(props: SshSessionPanelProps): ReactNode {
  const { t } = props;

  // ---- 数据状态 ----
  const [hosts, setHosts] = React.useState<SshHostSummary[]>([]);
  const [stopRemote, setStopRemote] = React.useState(true);

  // ---- 会话轮询（提取到共享 Hook，消除与 wsl-panel 的重复） ----
  const {
    sessions, loadError, setLoadError, selectedId, setSelectedId, log,
    pendingNav, countdown, setCountdown,
  } = useSessionPolling({
    onSessionReady: (ready) => {
      // Hook 保证调用时 ready.url 已定义；此处再守一次满足类型检查
      if (ready.url === undefined) return;
      // 桌面端直接开整窗浮层；浏览器端「当前标签」起倒计时，「新标签」
      // 不起（弹窗拦截不允许无手势开标签），会话行按钮接管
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
    // 失败不空等：错误已在表单区呈现
  });

  // 主机列表：挂载时拉一次；「刷新」按钮带 refresh=1 让宿主重读 ssh config
  const loadHosts = React.useCallback(async (refresh: boolean): Promise<void> => {
    try {
      setHosts(await fetchHosts(refresh));
    } catch (error) {
      setLoadError(messageOf(error));
    }
  }, [setLoadError]);
  React.useEffect(() => { void loadHosts(false); }, [loadHosts]);

  // 连接已受理（表单回调）：接管选中态与窗口导航意图
  const onConnected = (session: PanelSession, mode: 'current' | 'new' | 'window'): void => {
    pendingNav.current = { sessionId: session.sessionId, mode };
    setSelectedId(session.sessionId);
  };

  const onDisconnect = async (target: string): Promise<void> => {
    setLoadError('');
    try {
      await postDisconnect(target, stopRemote);
    } catch (error) {
      setLoadError(messageOf(error));
    }
  };

  /**
   * 判断会话是否活跃（非终态）。
   * 终态包括 disconnected（用户主动断开）与 reconnect-exhausted（连接失败或重连耗尽）。
   */
  const isActiveSession = (item: PanelSession): boolean => {
    return item.connecting
      || (item.state.tag !== 'disconnected' && item.state.tag !== 'reconnect-exhausted');
  };

  // 日志标题旁显示当前选中的会话名
  const selected = sessions.find(item => item.sessionId === selectedId);

  // 有活跃会话（含连接中与外部视图）的主机集合：连接表单的「已连接」
  // 标记（combobox 浮层 + 按钮形态切换）共用同一判定
  const connectedHostAliases = React.useMemo(() => {
    const set = new Set<string>();
    for (const item of sessions) {
      if (isActiveSession(item)) set.add(item.hostAlias);
    }
    return set;
  }, [sessions]);

  /**
   * 断开某主机在本进程维持的全部活跃会话（连接表单的「断开」按钮）。
   *
   * 串行逐个断开（对远端操作默认串行的仓库纪律）；连接中的会话会被宿主
   * 拒绝（still_connecting）并提示，不阻断其余；外部会话不归本进程管，
   * 只提示不操作。
   *
   * @param hostAlias - 目标主机别名
   */
  const onDisconnectHost = async (hostAlias: string): Promise<void> => {
    const targets = sessions.filter(item =>
      item.hostAlias === hostAlias
      && item.external !== true
      && isActiveSession(item));
    if (targets.length === 0) {
      // 集合判定含外部会话：走到这里说明该主机的会话全由其他本机进程维持
      setLoadError(t('hostDisconnectExternal'));
      return;
    }
    const errors: string[] = [];
    try {
      for (const item of targets) {
        try {
          await postDisconnect(item.sessionId, stopRemote);
        } catch (error) {
          errors.push(messageOf(error));
        }
      }
    } finally {
      if (errors.length > 0) setLoadError(errors.join('；'));
    }
  };

  // 标题与说明由页面壳（remote-session-page）统一；本面板只是 tab 下的一块内容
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

      {/* ---- 连接表单（含高级选项三弹窗；状态与提交在表单内） ---- */}
      <SshConnectForm
        t={t}
        hosts={hosts}
        connectedHostAliases={connectedHostAliases}
        onConnected={onConnected}
        onDisconnectHost={hostAlias => { void onDisconnectHost(hostAlias); }}
        onRefreshHosts={() => { void loadHosts(true); }}
      />

      {/* ---- 会话列表（共享组件，卡片行 + StateDot + 状态胶囊） ---- */}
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
