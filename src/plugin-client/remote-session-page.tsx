/**
 * @file 远程会话页面壳
 * @description main 槽的入口组件（替代 0.6.x 的「SSH / WSL 两张卡片」菜单页）：
 *              标题 + 一句说明 + 右侧下划线式 tab 栏（SSH / WSL），tab 下直接是
 *              对应面板。少一次点击，少一个页面；tab 是宿主其他管理页的通用导航语言。
 *
 *              WSL 仅在 Windows 平台显示；切到 WSL tab 时先检测 WSL 是否安装，
 *              检测期间显示「检测中」而不是先挂载表单（避免表单与检测并发请求、
 *              以及「先出表单再换成安装引导」的闪烁）。检测失败（网络/API 错误）
 *              与「未安装」（空列表）分开呈现。
 *
 *              面板不再各自渲染 h2 与 intro——标题区由本壳统一。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { RemoteExplorerLocaleKey } from './locales.js';
import { fetchHostPlatform, messageOf, probeWslDistros } from './api.js';
import { SshSessionPanel } from './ssh-panel.js';
import { WslSessionPanel } from './wsl-panel.js';
import { Button } from './ui/button.js';
import css from './styles/page.module.css';

/** 传输形态 */
type TransportTab = 'ssh' | 'wsl';

/** WSL 检测状态 */
type WslProbe =
  /** 尚未检测 */
  | { kind: 'idle' }
  /** 检测中 */
  | { kind: 'checking' }
  /** 已安装（有发行版） */
  | { kind: 'ready' }
  /** 未安装或无发行版 */
  | { kind: 'absent' }
  /** 检测请求本身失败（网络 / API 错误）——不能当成「未安装」 */
  | { kind: 'error'; message: string };

/** 页面 props（locale 面由 slots 框架注入） */
export interface RemoteSessionPageProps {
  /** 命名空间绑定的翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
}

/**
 * 远程会话页面。
 *
 * @param props - locale 注入面
 * @returns 页面内容
 */
export function RemoteSessionPage(props: RemoteSessionPageProps): ReactNode {
  const { t } = props;
  /**
   * 宿主平台（process.platform）。WSL 是宿主能力，必须问宿主：
   * 用 navigator.platform 看的是浏览器所在系统，Windows 浏览器访问跑在
   * Linux 上的 dsh 时会错误地给出 WSL 入口。未知（未取到）时按不支持处理。
   */
  const [hostPlatform, setHostPlatform] = React.useState<string | undefined>(undefined);
  const showWsl = hostPlatform === 'win32';
  const [tab, setTab] = React.useState<TransportTab>('ssh');
  const [probe, setProbe] = React.useState<WslProbe>({ kind: 'idle' });
  const probing = React.useRef(false);
  const tabRefs = React.useRef<Record<TransportTab, HTMLButtonElement | null>>({ ssh: null, wsl: null });

  // 挂载时问一次宿主平台；只问一次，平台不会在进程生命周期内变化
  React.useEffect(() => {
    let stopped = false;
    void fetchHostPlatform().then((platform) => {
      if (!stopped) setHostPlatform(platform);
    });
    return () => { stopped = true; };
  }, []);

  // 平台判定为不支持 WSL 时把 tab 拉回 SSH（例如用户在判定完成前点过 WSL）
  React.useEffect(() => {
    if (!showWsl && tab === 'wsl') setTab('ssh');
  }, [showWsl, tab]);

  /**
   * 检测 WSL 可用性。用 ref 做 in-flight 守卫：重复点击 / 来回切 tab 不会并发多次请求。
   */
  const probeWsl = async (): Promise<void> => {
    if (probing.current) return;
    probing.current = true;
    setProbe({ kind: 'checking' });
    try {
      const result = await probeWslDistros(true);
      // 宿主能区分「查询失败」与「确实没装」——失败时显示原因，别误导用户去装 WSL
      if (result.error !== undefined) setProbe({ kind: 'error', message: result.error });
      else setProbe(result.distros.length > 0 ? { kind: 'ready' } : { kind: 'absent' });
    } catch (error) {
      setProbe({ kind: 'error', message: messageOf(error) });
    } finally {
      probing.current = false;
    }
  };

  /**
   * 切换 tab；切到 WSL 且尚未有结论时顺带检测。
   *
   * @param next - 目标 tab
   */
  const onSelectTab = async (next: TransportTab): Promise<void> => {
    setTab(next);
    if (next === 'wsl' && (probe.kind === 'idle' || probe.kind === 'absent' || probe.kind === 'error')) {
      await probeWsl();
    }
  };

  /**
   * tab 栏的键盘导航（ARIA APG：←/→ 切换、Home/End 到首尾；焦点随选中移动）。
   *
   * @param event - 键盘事件
   */
  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    const order: TransportTab[] = showWsl ? ['ssh', 'wsl'] : ['ssh'];
    const index = order.indexOf(tab);
    let next: TransportTab | undefined;
    if (event.key === 'ArrowRight') next = order[(index + 1) % order.length];
    else if (event.key === 'ArrowLeft') next = order[(index - 1 + order.length) % order.length];
    else if (event.key === 'Home') next = order[0];
    else if (event.key === 'End') next = order[order.length - 1];
    if (next === undefined) return;
    event.preventDefault();
    void onSelectTab(next);
    tabRefs.current[next]?.focus();
  };

  /** tab 的 id / 面板的 aria-labelledby 互指；面板 id 固定，aria-controls 始终指向存在的元素 */
  const tabId = (value: TransportTab): string => `dre-remote-tab-${value}`;
  const panelId = 'dre-remote-panel';

  let body: ReactNode;
  if (tab === 'ssh') {
    body = <SshSessionPanel t={t} />;
  } else if (probe.kind === 'checking' || probe.kind === 'idle') {
    body = <p className={css.intro}>{t('wslChecking')}</p>;
  } else if (probe.kind === 'error') {
    body = (
      <div className={css.notice}>
        <p className={css.noticeTitle}>{t('loadError')}：{probe.message}</p>
        <Button variant="outline" size="sm" onClick={() => { void probeWsl(); }}>{t('retry')}</Button>
      </div>
    );
  } else if (probe.kind === 'absent') {
    // WSL 未安装：在面板位置给安装引导，不进入表单
    body = (
      <div className={css.notice}>
        <p className={css.noticeTitle}>{t('wslNotInstalledTitle')}</p>
        <p className={css.intro}>{t('wslNotInstalledHint')}</p>
        <Button variant="outline" size="sm" onClick={() => { void probeWsl(); }}>{t('retry')}</Button>
      </div>
    );
  } else {
    body = <WslSessionPanel t={t} />;
  }

  return (
    <div className={css.page}>
      <header className={css.head}>
        <div className={css.heading}>
          <h1 className={css.title}>{t('nav')}</h1>
          <p className={css.intro}>{t('sectionIntro')}</p>
        </div>
        <div className={css.tabs} role="tablist" aria-label={t('nav')}>
          <button
            type="button"
            role="tab"
            id={tabId('ssh')}
            aria-selected={tab === 'ssh'}
            aria-controls={panelId}
            tabIndex={tab === 'ssh' ? 0 : -1}
            ref={element => { tabRefs.current.ssh = element; }}
            className={css.tab}
            onClick={() => { void onSelectTab('ssh'); }}
            onKeyDown={onTabKeyDown}
          >
            {t('menuSsh')}
          </button>
          {showWsl && (
            <button
              type="button"
              role="tab"
              id={tabId('wsl')}
              aria-selected={tab === 'wsl'}
              aria-controls={panelId}
              tabIndex={tab === 'wsl' ? 0 : -1}
              ref={element => { tabRefs.current.wsl = element; }}
              className={css.tab}
              onClick={() => { void onSelectTab('wsl'); }}
              onKeyDown={onTabKeyDown}
            >
              {t('menuWsl')}
            </button>
          )}
        </div>
      </header>
      <hr className={css.divider} />
      <div className={css.body} role="tabpanel" id={panelId} aria-labelledby={tabId(tab)}>
        {body}
      </div>
    </div>
  );
}
