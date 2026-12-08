/**
 * @file 会话状态展示常量
 * @description 基础层纯常量，定义会话生命周期状态的语义色与 locale 键映射。
 *              供入口层面板（plugin-client/）与能力层交接组件（handoff/）共用，
 *              消除跨层重复定义。状态标签集合与 session/lifecycle-state.ts 的
 *              SessionStateTag 一一对应——基础层不能 import 上层拿类型，所以这里
 *              自带 SESSION_STATE_TAGS；面板用的 STATE_DOT_SEMANTICS 以它为键类型
 *              （Record 让漏键/多键都编译失败），STATE_COLORS / STATE_LABEL_KEYS 保持
 *              string 键供 handoff 侧用远端 tag 直接索引。与 SessionStateTag 的
 *              一致性由 tests/unit/session-display.test.ts 对照兜底。
 */

/** 会话生命周期状态标签全集（与 SessionStateTag 同步；测试对照） */
export const SESSION_STATE_TAGS = [
  'idle', 'connecting', 'connected', 'heartbeat-missed',
  'reconnecting', 'reconnect-failed', 'reconnect-exhausted', 'disconnected',
] as const;

/** 状态标签类型（来自常量数组，与 SessionStateTag 结构相同） */
export type SessionDisplayTag = (typeof SESSION_STATE_TAGS)[number];

/** 状态标签 → 语义色（状态点用；文案走各自 locale）。
 *  键类型是 string：handoff 侧用远端 JSON 里的 tag 直接索引，跨进程边界不做收窄 */
export const STATE_COLORS: Record<string, string> = {
  connected: '#22c55e',
  connecting: '#3b82f6',
  idle: '#9ca3af',
  'heartbeat-missed': '#f59e0b',
  reconnecting: '#f59e0b',
  'reconnect-failed': '#f97316',
  'reconnect-exhausted': '#ef4444',
  disconnected: '#9ca3af',
};

/** 状态标签 → locale 键（同上，string 键） */
export const STATE_LABEL_KEYS: Record<string, string> = {
  idle: 'stateIdle',
  connecting: 'stateConnecting',
  connected: 'stateConnected',
  'heartbeat-missed': 'stateHeartbeatMissed',
  reconnecting: 'stateReconnecting',
  'reconnect-failed': 'stateReconnectFailed',
  'reconnect-exhausted': 'stateReconnectExhausted',
  disconnected: 'stateDisconnected',
};

/**
 * 状态点语义（与 dsh ui-primitives StateDot 的五值一致）：
 * done 绿 / warning 黄 / ongoing 旋转弧 / error 红 / idle 中性灰
 */
export type StateDotSemantic = 'done' | 'warning' | 'ongoing' | 'error' | 'idle';

/** 状态标签 → 状态点语义。面板用统一的五值而不是逐状态调色 */
export const STATE_DOT_SEMANTICS: Record<SessionDisplayTag, StateDotSemantic> = {
  connected: 'done',
  connecting: 'ongoing',
  reconnecting: 'ongoing',
  idle: 'idle',
  disconnected: 'idle',
  'heartbeat-missed': 'warning',
  'reconnect-failed': 'warning',
  'reconnect-exhausted': 'error',
};
