/**
 * @file 会话日志流与增量游标
 * @description 每个 sessionId 一条逻辑日志流：它不随单次连接尝试的 record 对象生灭。
 *              断开后重连同一会话时 record 会被替换，但日志缓冲、seq 与 epoch 都要延续——
 *              面板拿着上一轮末尾的 seq 当 since 增量拉取，序号若从 1 重来，新日志会被
 *              `seq > since` 全部滤掉（重连后管理页看不到任何新日志的根因）。
 *
 * 游标契约：
 * - 正常：`read(since, epoch)` 返回 `seq > since` 的增量，reset=false。
 * - 代际不符：epoch 对不上（监督器重建 / 日志流被重置）→ reset=true，返回当前全部保留日志，
 *   调用方必须**整表替换**本地日志，不能追加。
 * - since 早于保留窗口：环形缓冲裁剪掉了中间一段 → reset=true、truncated=true，
 *   返回当前全部保留日志。不能静默返回空数组让它看起来像「没有新日志」。
 * - epoch 缺省：按当前代际正常增量读（旧客户端 / 旧 handoff bundle 的向后兼容路径）。
 *
 * 分层：本文件属插件入口层，只依赖基础类型；不感知 SSH、会话状态与 React。
 */

import { randomUUID } from 'node:crypto';

/** 日志条目类别（只允许 info/warn/error + state 生命周期） */
export type LogKind =
  /** 生命周期状态变化 */
  | 'state'
  /** 错误（连接失败、转发失败等） */
  | 'error'
  /** 警告 */
  | 'warn'
  /** 一般信息（含阶段进度，以 [开始]/[完成]/[跳过] 前缀区分） */
  | 'info';

/** 一条面板/命令可读的日志 */
export interface LogEntry {
  /** 单调递增序号（增量拉取用 ?since=seq；跨 record 重建延续，不归零） */
  seq: number;
  /** ISO 8601 时间戳 */
  ts: string;
  /** 类别 */
  kind: LogKind;
  /** 内容（中文；绝不含密码/令牌） */
  text: string;
}

/** 每个日志流保留的最大条目数（超出丢最旧；面板按 seq 增量拉取） */
export const MAX_LOG_ENTRIES = 1_000;

/** 一次增量读的结果（也是 /session 与 /manage/log 的日志部分响应形状） */
export interface LogReadResult {
  /** 当前日志流的代际标识；调用方下次请求原样带回 */
  epoch: string;
  /** reset=true 时是当前保留的全部条目；否则是 seq 大于 since 的增量 */
  log: LogEntry[];
  /** true = 返回全量快照（代际不符或 since 落在保留窗口之前），调用方应整表替换 */
  reset: boolean;
  /** true = since 与保留窗口之间有日志已被裁剪丢失（此时 log 是全量快照） */
  truncated: boolean;
}

/**
 * 单个会话的日志流。
 *
 * 生命周期（由 supervisor 的 Map 持有）：首次 push 时创建；record 被替换、
 * disconnect、重连都不销毁；只有 disposeAll 清空 supervisor 时才丢弃（新流 = 新 epoch，
 * 客户端据此 reset）。
 */
export class SessionLogStore {
  /** 流代际标识：客户端游标只在同一 epoch 内有效 */
  readonly epoch: string;

  /** 最近一次分配的序号（从 1 开始，只增不减） */
  private seq = 0;

  /** 有界环形缓冲：超出上限丢最旧 */
  private readonly entries: LogEntry[] = [];

  /**
   * @param epoch - 流代际标识；缺省随机生成（supervisor 不传，测试可固定）
   */
  constructor(epoch: string = randomUUID()) {
    this.epoch = epoch;
  }

  /**
   * 追加一条日志。
   *
   * @param kind - 类别
   * @param text - 内容（不得含密码/令牌）
   */
  append(kind: LogKind, text: string): void {
    this.seq += 1;
    this.entries.push({ seq: this.seq, ts: new Date().toISOString(), kind, text });
    if (this.entries.length > MAX_LOG_ENTRIES) {
      this.entries.splice(0, this.entries.length - MAX_LOG_ENTRIES);
    }
  }

  /**
   * 取最近 n 条（快照里的 logTail 用）。
   *
   * @param count - 条数；不大于 0 时返回空数组
   * @returns 最近 count 条日志的浅拷贝
   */
  tail(count: number): LogEntry[] {
    return count <= 0 ? [] : this.entries.slice(-count);
  }

  /**
   * 按游标读取日志。
   *
   * @param since - 已收到的最大 seq（不含）；0 = 从头
   * @param epoch - 调用方所持的代际；undefined = 旧客户端，按当前代际增量读
   * @returns 增量或全量快照 + 复位/截断标记
   */
  read(since: number, epoch?: string): LogReadResult {
    // 代际不符：游标的 seq 空间已经不同，返回全量让调用方整表替换
    if (epoch !== undefined && epoch !== this.epoch) {
      return { epoch: this.epoch, log: this.entries.slice(), reset: true, truncated: false };
    }
    // 旧客户端（缺省 epoch）可能携带上一代日志流的 since：游标比当前 seq 还大时
    // 不能返回空增量（会永远追不上）——按代际失效返回全量快照让其重新同步
    if (since > this.seq) {
      return { epoch: this.epoch, log: this.entries.slice(), reset: true, truncated: false };
    }
    const oldest = this.entries[0];
    // since 早于最早保留条目的前一条 → 中间有日志已被环形缓冲裁掉
    if (oldest !== undefined && since < oldest.seq - 1) {
      return { epoch: this.epoch, log: this.entries.slice(), reset: true, truncated: true };
    }
    return {
      epoch: this.epoch,
      log: this.entries.filter(entry => entry.seq > since),
      reset: false,
      truncated: false,
    };
  }
}
