/**
 * @file 会话列表
 * @description 两个传输形态（SSH / WSL）面板共用的会话列表。从 ssh-panel /
 *              wsl-panel 各自的重复段抽出——此前两处各 ~45 行相同样板。
 *
 * 行形态（用户定案）：ds-harness-remote 式描边卡片行。每行是一个 <li>，里面
 *              **选择区与操作区是兄弟**：选择区（状态点 + 标识 + 状态胶囊）是一个
 *              aria-pressed 的 button，负责「选中看日志」；打开/断开是旁边的独立
 *              button / a。不把操作按钮塞进选择 button 里——button 嵌 button 是
 *              无效 HTML，且 role=option 的子节点对辅助技术是 presentational。
 *              选中只变边框色，hover 只变底色。
 *
 * 窗口形态分流沿用原语义：桌面端单入口（开整窗浮层），浏览器端双入口
 *              （同标签切入 / 新标签打开）。外部会话（其他本机进程维持）只读并带标签。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { RemoteExplorerLocaleKey } from './locales.js';
import type { PanelSession } from './api.js';
import { openRemoteWindow } from './remote-window.js';
import { STATE_DOT_SEMANTICS, STATE_LABEL_KEYS, type SessionDisplayTag } from '../util/session-display.js';
import { Button } from './ui/button.js';
import { StateDot, type StateDotState } from './ui/state-dot.js';
import css from './styles/session.module.css';

/** 会话列表 props */
export interface SessionListProps {
  /** 翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
  /** 会话快照列表 */
  sessions: readonly PanelSession[];
  /** 当前选中（高亮 + 日志联动） */
  selectedId: string | null;
  /** 选中某会话 */
  onSelect: (sessionId: string) => void;
  /** 断开某会话 */
  onDisconnect: (sessionId: string) => void;
  /** 列表加载错误（空串 = 无） */
  loadError: string;
  /** 是否桌面壳（决定行内入口按钮形态） */
  isDesktop: boolean;
}

/**
 * 归一化状态标签：connecting 优先于 state.tag（连接中时 state 还停在 idle）。
 * 状态点与胶囊都从这里取，保证两者不会不一致。
 *
 * @param session - 会话快照
 * @returns 展示用状态标签
 */
function stateTagOf(session: PanelSession): SessionDisplayTag {
  const tag = session.connecting ? 'connecting' : session.state.tag;
  return (Object.hasOwn(STATE_DOT_SEMANTICS, tag) ? tag : 'idle') as SessionDisplayTag;
}

/**
 * 渲染一行会话。
 *
 * @param props - 列表 props + 当前会话
 * @returns li 行
 */
function SessionRow(props: SessionListProps & { session: PanelSession }): ReactNode {
  const { session, selectedId, t, isDesktop, onSelect, onDisconnect } = props;
  const { sessionId } = session;
  const tag = stateTagOf(session);
  const dot = STATE_DOT_SEMANTICS[tag];
  const stateLabel = t(STATE_LABEL_KEYS[tag] as RemoteExplorerLocaleKey);
  const selected = sessionId === selectedId;
  const external = session.external === true;
  const missingKeys = session.missingKeyEnvs ?? [];
  const cwd = session.remoteCwd === '' ? '~' : session.remoteCwd;
  // 外层已判 !== undefined，但 TS 的属性收窄进不了回调；提前取出来避免 ?? '' 兜底
  const url = session.url;
  const ready = url !== undefined && url !== '';

  return (
    <li className={css.item} data-selected={selected || undefined} data-external={external || undefined}>
      <button
        type="button"
        className={css.row}
        aria-pressed={selected}
        // 不要用 aria-label：它会替换按钮的可见内容，读屏就听不到路径与端口。
        // 可见文本（主机名 + 路径/端口 + 状态胶囊）本身就是完整名称
        onClick={() => { onSelect(sessionId); }}
      >
        <StateDot state={dot as StateDotState} />
        <span className={css.identity}>
          <span className={css.host}>{session.hostAlias}</span>
          <span className={css.meta}>
            <span className={css.path}>{cwd}</span>
            {session.localPort !== undefined && (
              <>
                <span className={css.metaSeparator} aria-hidden="true">·</span>
                <span className={css.port}>127.0.0.1:{session.localPort}</span>
              </>
            )}
          </span>
        </span>
        <span className={css.badge} data-state={dot}>{stateLabel}</span>
      </button>
      <span className={css.actions}>
        {external
          ? <span className={css.badge} title={t('external')}>{t('externalShort')}</span>
          : null}
        {ready && url !== undefined && (isDesktop
          ? (
            // 桌面端单入口：开整窗浮动桌面（跨 origin 导航会被桌面壳甩给系统浏览器）
            <Button size="sm" variant="outline"
              onClick={() => { openRemoteWindow({ sessionId, url, hostAlias: session.hostAlias }); }}>
              {t('openWindow')}
            </Button>
          )
          : (
            // 浏览器端双入口：同标签切入 / 新标签（链接语义用 a，保留 Cmd/Ctrl+click）
            <>
              <Button size="sm" variant="outline"
                onClick={() => { window.location.href = url; }}>
                {t('enterCurrent')}
              </Button>
              <a href={url} target="_blank" rel="noreferrer" className={css.link}>
                {t('openNew')} ↗
              </a>
            </>
          ))}
        {!external && (
          <Button size="sm" variant="danger" onClick={() => { onDisconnect(sessionId); }}>
            {t('disconnect')}
          </Button>
        )}
      </span>
      {session.connectError !== undefined && (
        <span className={css.notice} role="alert">{session.connectError}</span>
      )}
      {missingKeys.length > 0 && (
        <span className={css.notice} data-kind="warn">
          {t('missingKeys')}: {missingKeys.join(', ')}
        </span>
      )}
    </li>
  );
}

/**
 * 渲染会话列表。
 *
 * @param props - 见 {@link SessionListProps}
 * @returns 列表 / 空状态 / 加载错误
 */
export function SessionList(props: SessionListProps): ReactNode {
  const { sessions, loadError, t } = props;
  return (
    <>
      {loadError !== '' && <p className={css.loadError} role="alert">{t('loadError')}：{loadError}</p>}
      {sessions.length === 0
        ? <div className={css.empty}>{t('noSessions')}</div>
        : (
          <ul className={css.list} aria-label={t('sessions')}>
            {sessions.map(session => <SessionRow key={session.sessionId} {...props} session={session} />)}
          </ul>
        )}
    </>
  );
}
