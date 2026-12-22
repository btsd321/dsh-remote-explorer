/**
 * @file plugin-client/log-cursor.ts 单元测试
 * @description 面板日志轮询的游标归并：同一 epoch 正常追加；首次拿到 epoch、
 *              代际变化或服务端 reset=true 时整表替换（不能把全量当增量追加）；
 *              旧宿主无 epoch 时保持增量兼容。
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { applyLogDelta, EMPTY_LOG_CURSOR } from '../../src/plugin-client/log-cursor.ts';
import type { LogEntry } from '../../src/plugin/session-log.ts';

/**
 * 构造一条测试日志。
 *
 * @param seq - 序号
 * @returns 日志条目
 */
function entry(seq: number): LogEntry {
  return { seq, ts: '2026-12-22T00:00:00.000Z', kind: 'info', text: `line-${seq}` };
}

describe('applyLogDelta 游标归并', () => {
  it('首次响应带 epoch（空游标）→ 采纳代际并追加（写入空列表即全量）', () => {
    const next = applyLogDelta(EMPTY_LOG_CURSOR, {
      epoch: 'epoch-1', log: [entry(1), entry(2)], reset: false,
    });
    assert.equal(next.epoch, 'epoch-1');
    assert.equal(next.lastSeq, 2);
    assert.deepEqual(next.log.map(item => item.seq), [1, 2]);
  });

  it('同一 epoch 且非 reset → 追加增量并推进 lastSeq', () => {
    const state = { epoch: 'epoch-1', lastSeq: 2, log: [entry(1), entry(2)] };
    const next = applyLogDelta(state, { epoch: 'epoch-1', log: [entry(3)], reset: false });
    assert.equal(next.lastSeq, 3);
    assert.deepEqual(next.log.map(item => item.seq), [1, 2, 3]);
    // 不改入参
    assert.equal(state.log.length, 2);
  });

  it('reset=true → 用响应日志整表替换，不追加重复', () => {
    const state = { epoch: 'epoch-1', lastSeq: 99, log: [entry(1), entry(2)] };
    const next = applyLogDelta(state, {
      epoch: 'epoch-1', log: [entry(3), entry(4)], reset: true,
    });
    assert.deepEqual(next.log.map(item => item.seq), [3, 4]);
    assert.equal(next.lastSeq, 4);
  });

  it('epoch 变化（即便 reset 未带）→ 整表替换', () => {
    const state = { epoch: 'epoch-old', lastSeq: 50, log: [entry(50)] };
    const next = applyLogDelta(state, { epoch: 'epoch-new', log: [entry(1)], reset: false });
    assert.equal(next.epoch, 'epoch-new');
    assert.deepEqual(next.log.map(item => item.seq), [1]);
    assert.equal(next.lastSeq, 1);
  });

  it('旧宿主累积（epoch=null）后首次拿到 epoch：只采纳代际，仍按增量追加，不丢已累积日志', () => {
    const state = { epoch: null, lastSeq: 2, log: [entry(1), entry(2)] };
    const next = applyLogDelta(state, { epoch: 'epoch-new', log: [entry(3)], reset: false });
    assert.equal(next.epoch, 'epoch-new');
    assert.equal(next.lastSeq, 3);
    assert.deepEqual(next.log.map(item => item.seq), [1, 2, 3]);
  });

  it('reset=true 且空日志 → 清空并归零 lastSeq', () => {
    const state = { epoch: 'epoch-1', lastSeq: 10, log: [entry(10)] };
    const next = applyLogDelta(state, { epoch: 'epoch-2', log: [], reset: true });
    assert.deepEqual(next.log, []);
    assert.equal(next.lastSeq, 0);
  });

  it('旧宿主无 epoch：按原逻辑追加增量', () => {
    const state = { epoch: null, lastSeq: 1, log: [entry(1)] };
    const next = applyLogDelta(state, { log: [entry(2)] });
    assert.equal(next.epoch, null);
    assert.equal(next.lastSeq, 2);
    assert.deepEqual(next.log.map(item => item.seq), [1, 2]);
  });

  it('空增量（同 epoch）返回同一引用，不触发无谓重渲染', () => {
    const state = { epoch: 'epoch-1', lastSeq: 1, log: [entry(1)] };
    assert.equal(applyLogDelta(state, { epoch: 'epoch-1', log: [], reset: false }), state);
  });
});
