/**
 * @file 远端交接意图横幅（shell.overlay 全局浮层）
 * @description 远端窗口的「关闭远程连接并返回 / 停止远端 dsh 并返回」是
 *              navigate-then-act：远端菜单先同标签导航回本管理页（带
 *              `#handoff-disconnect=` / `#handoff-stop=` intent hash），动作由
 *              存活的本页执行——断开会立刻杀死经隧道服务的远端页面，反之则不会。
 *
 *              横幅注册在 shell.overlay 而非面板内部：导航回来时默认落在主聊天
 *              视图，面板未必挂载；overlay 与视图选择无关，用户无需先找面板。
 *              确认才执行（断开/停止都是不可逆动作），执行或取消都清掉 hash
 *              （避免刷新后重复询问）。
 *
 *              执行结果：**请求期间横幅保留**（按钮 disabled），失败时显示错误并
 *              保留横幅让用户重试——此前先 dismiss 再 await，失败时横幅已经消失，
 *              错误永远显示不出来。成功后才清除 intent 与 hash。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { postDisconnect } from './api.js';
import type { RemoteExplorerLocaleKey } from './locales.js';
import { Button } from './ui/button.js';
import { StyleHost } from './ui/style-host.js';
import css from './styles/intent-banner.module.css';

/** intent 横幅 props（locale 面由 slots 框架注入） */
export interface IntentBannerProps {
  /** 命名空间绑定的翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
}

/** 解析结果：目标会话 id 与是否连远端一起停 */
interface Intent {
  id: string;
  stop: boolean;
}

/**
 * 从地址栏解析交接意图。
 *
 * @returns 意图；hash 不匹配时 null
 */
function parseIntent(): Intent | null {
  const match = /^#handoff-(disconnect|stop)=([^&]+)$/.exec(window.location.hash);
  if (match === null) return null;
  return { id: decodeURIComponent(match[2] ?? ''), stop: match[1] === 'stop' };
}

/** 清掉地址栏的交接意图 hash（避免刷新后重复弹确认） */
function clearIntentHash(): void {
  window.history.replaceState(null, '', window.location.pathname + window.location.search);
}

/**
 * 交接意图横幅。
 *
 * @param props - locale 注入面
 * @returns 横幅；无 intent 时不渲染
 */
export function IntentBanner(props: IntentBannerProps): ReactNode {
  const { t } = props;
  const [intent, setIntent] = React.useState<Intent | null>(() => parseIntent());
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  const bannerRef = React.useRef<HTMLDivElement | null>(null);

  // 意图出现时把焦点移进横幅（alertdialog 契约：初始焦点落在内部元素上），
  // 读屏才会播报这条确认提示
  React.useEffect(() => { bannerRef.current?.focus(); }, [intent]);

  // 执行后远端页面已死、本页可能随后被用户切走；hash 变化（如再次交接）也重读
  React.useEffect(() => {
    const onHash = (): void => { setIntent(parseIntent()); };
    window.addEventListener('hashchange', onHash);
    return () => { window.removeEventListener('hashchange', onHash); };
  }, []);

  if (intent === null) return null;

  const dismiss = (): void => {
    setIntent(null);
    setError('');
    clearIntentHash();
  };

  const run = async (): Promise<void> => {
    if (busy) return;
    const { id, stop } = intent;
    setBusy(true);
    setError('');
    try {
      await postDisconnect(id, stop);
      dismiss();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <StyleHost />
      <div
        ref={bannerRef}
        className={css.banner}
        role="alertdialog"
        aria-modal="false"
        aria-describedby="dre-intent-desc"
        aria-label={intent.stop ? t('intentStop') : t('intentDisconnect')}
        tabIndex={-1}
      >
        <span id="dre-intent-desc" className={css.text}>
          {intent.stop ? t('intentStop') : t('intentDisconnect')}
          {error !== '' && <span className={css.error}>（{error}）</span>}
        </span>
        <Button variant="primary" size="sm" disabled={busy} onClick={() => { void run(); }}>
          {t('intentExecute')}
        </Button>
        {/* 取消**不禁用**：请求挂住时它是唯一的退路（dismiss 只清本地状态与 hash） */}
        <Button variant="outline" size="sm" onClick={dismiss}>
          {t('intentCancel')}
        </Button>
      </div>
    </>
  );
}
