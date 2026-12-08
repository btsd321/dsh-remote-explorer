/**
 * @file 进度日志视图
 * @description 两个传输形态面板共用的会话日志区（从 ssh-panel / wsl-panel 抽出）。
 *
 *              贴底规则：用户没往上翻时新日志自动滚到底；一旦上翻超过阈值就停止跟随，
 *              直到滚回底部或切换会话。实现用 scroll 事件维护「贴底」标志，而不是在
 *              effect 里量 scrollHeight——effect 跑在 React 提交之后，那时 scrollHeight
 *              已经包含了新追加的行，量出来的不是用户上翻前的距离。
 *
 *              时间戳走本地时钟（宿主写入的是 UTC ISO，直接切片会差时区）。
 *              不用 Intl：固定 HH:mm:ss 宽度便于跨行对照。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { LogEntry } from '../plugin/supervisor.js';
import type { RemoteExplorerLocaleKey } from './locales.js';
import css from './styles/log.module.css';

/** 判定「贴底」的距离阈值（px）：距底小于它视为仍在底部 */
const STICK_THRESHOLD_PX = 40;

/** 日志视图 props */
export interface LogViewProps {
  /** 翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
  /** 日志条目（选中会话的增量轮询结果） */
  log: readonly LogEntry[];
  /** 选中会话 id；null = 未选中 */
  selectedId: string | null;
}

/** 日志级别 → 文案键（state 是内部术语，对用户说「状态」） */
const KIND_LABEL_KEYS: Record<LogEntry['kind'], RemoteExplorerLocaleKey> = {
  info: 'logKindInfo',
  state: 'logKindState',
  warn: 'logKindWarn',
  error: 'logKindError',
};

/**
 * ISO 时间戳 → 本地 HH:mm:ss。
 *
 * @param iso - 宿主写入的 ISO 8601（UTC）
 * @returns 本地时钟的时分秒
 */
function formatClock(iso: string): string {
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return '--:--:--';
  const pad2 = (value: number): string => String(value).padStart(2, '0');
  return `${pad2(at.getHours())}:${pad2(at.getMinutes())}:${pad2(at.getSeconds())}`;
}

/**
 * 渲染进度日志。
 *
 * @param props - 见 {@link LogViewProps}
 * @returns 可聚焦的 log 区域
 */
export function LogView(props: LogViewProps): ReactNode {
  const { log, selectedId, t } = props;
  const boxRef = React.useRef<HTMLDivElement | null>(null);
  const stickRef = React.useRef(true);

  // 用 scroll 事件维护贴底标志（被动监听，不阻塞滚动）
  React.useEffect(() => {
    const box = boxRef.current;
    if (box === null) return undefined;
    const onScroll = (): void => {
      stickRef.current = box.scrollHeight - box.scrollTop - box.clientHeight < STICK_THRESHOLD_PX;
    };
    box.addEventListener('scroll', onScroll, { passive: true });
    return () => { box.removeEventListener('scroll', onScroll); };
  }, []);

  // 切换会话：日志从头开始，重新贴底
  React.useEffect(() => { stickRef.current = true; }, [selectedId]);

  React.useEffect(() => {
    const box = boxRef.current;
    if (box === null || !stickRef.current) return;
    box.scrollTop = box.scrollHeight;
  }, [log]);

  // 三分支拆开写，不用嵌套三元（仓库规则）；三种态语义不同：未选中 / 选中但还没日志 / 有日志
  let body: ReactNode;
  if (selectedId === null) {
    body = <span className={css.empty}>{t('logEmpty')}</span>;
  } else if (log.length === 0) {
    body = <span className={css.empty}>{t('logPending')}</span>;
  } else {
    body = log.map(entry => (
      <div key={entry.seq} className={css.line} data-kind={entry.kind}>
        <span className={css.time}>{formatClock(entry.ts)}</span>
        {' '}
        <span className={css.kind}>[{t(KIND_LABEL_KEYS[entry.kind])}]</span>
        {' '}
        {entry.text}
      </div>
    ));
  }

  return (
    <div
      ref={boxRef}
      className={css.log}
      role="log"
      aria-live="polite"
      aria-relevant="additions"
      aria-label={t('log')}
      tabIndex={0}
    >
      {body}
    </div>
  );
}
