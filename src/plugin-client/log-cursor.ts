/**
 * @file 面板增量日志的游标归并（纯函数）
 * @description 从 use-session-polling 抽出，便于单测验证游标失效语义：
 *              （epoch, lastSeq）只在同一日志流代际内有效；reset=true 或代际变化时
 *              响应是当前保留日志的全量快照，必须整表替换，不能当增量追加。
 *              游标协议的服务端定义见 src/plugin/session-log.ts。
 */

import type { LogEntry } from '../plugin/session-log.js';
import type { SessionLogResponse } from './api.js';

/** 面板日志轮询的游标状态 */
export interface LogCursorState {
  /** 日志流代际；null = 尚未收到过（新订阅） */
  epoch: string | null;
  /** 已收到的最大 seq；0 = 尚未收到 */
  lastSeq: number;
  /** 已累积的日志 */
  log: LogEntry[];
}

/** 新订阅（切换会话）时的空游标 */
export const EMPTY_LOG_CURSOR: LogCursorState = { epoch: null, lastSeq: 0, log: [] };

/**
 * 把一次 /session 响应归并进游标状态。
 *
 * @param state - 归并前的游标状态（不可变，不修改入参）
 * @param response - /session 响应（含 log 与 epoch/reset 标记）
 * @returns 归并后的新状态；没有任何变化时返回原 state 引用
 */
export function applyLogDelta(state: LogCursorState, response: SessionLogResponse): LogCursorState {
  const nextEpoch = response.epoch ?? state.epoch;
  // 显式 reset，或已在某代际内收到另一个 epoch → 整表替换。
  // state.epoch === null 是「新订阅」或「刚从旧宿主升级」：旧宿主不带 epoch
  // 时可能已经累积了 lastSeq>0 的日志，此刻首次拿到 epoch 只能采纳代际，
  // 服务端按 since 返回的仍是增量，不能当全量替换（会丢已累积的前段）。
  const reset = response.reset === true
    || (response.epoch !== undefined && state.epoch !== null && response.epoch !== state.epoch);
  if (reset) {
    const lastSeq = response.log[response.log.length - 1]?.seq ?? 0;
    return { epoch: nextEpoch, lastSeq, log: response.log };
  }
  if (response.log.length === 0) {
    return nextEpoch === state.epoch ? state : { ...state, epoch: nextEpoch };
  }
  const lastSeq = response.log[response.log.length - 1]?.seq ?? state.lastSeq;
  return { epoch: nextEpoch, lastSeq, log: [...state.log, ...response.log] };
}
