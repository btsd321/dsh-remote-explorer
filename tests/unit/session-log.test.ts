/**
 * @file plugin/session-log.ts 单元测试
 * @description 覆盖日志流游标契约：seq 跨连接尝试连续、epoch 不符要 reset、
 *              since 早于保留窗口要显式 truncated（不能静默返回空增量）。
 *              这是「重连后管理页不显示重连日志」根因的回归测试——
 *              同一 store 续写后，旧 since 必须能取到新一轮的条目。
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { MAX_LOG_ENTRIES, SessionLogStore } from '../../src/plugin/session-log.ts';

describe('SessionLogStore 增量游标契约', () => {
  it('seq 从 1 单调递增，tail 取最近 n 条', () => {
    const store = new SessionLogStore('epoch-1');
    store.append('info', 'a');
    store.append('state', 'b');
    store.append('error', 'c');
    const all = store.read(0);
    assert.deepEqual(all.log.map(entry => entry.seq), [1, 2, 3]);
    assert.deepEqual(all.log.map(entry => entry.text), ['a', 'b', 'c']);
    assert.deepEqual(store.tail(2).map(entry => entry.text), ['b', 'c']);
    assert.deepEqual(store.tail(0), []);
  });

  it('同一 epoch：只返回 since 之后的增量', () => {
    const store = new SessionLogStore('epoch-1');
    store.append('info', '第一条');
    store.append('info', '第二条');
    const delta = store.read(1, 'epoch-1');
    assert.equal(delta.reset, false);
    assert.equal(delta.truncated, false);
    assert.equal(delta.epoch, 'epoch-1');
    assert.deepEqual(delta.log.map(entry => entry.seq), [2]);
  });

  it('epoch 不符 → reset=true + 返回当前全部保留日志（不是静默空）', () => {
    const store = new SessionLogStore('epoch-new');
    store.append('info', 'a');
    store.append('info', 'b');
    const result = store.read(99, 'epoch-old');
    assert.equal(result.reset, true);
    assert.equal(result.truncated, false);
    assert.equal(result.epoch, 'epoch-new');
    assert.deepEqual(result.log.map(entry => entry.text), ['a', 'b']);
  });

  it('epoch 缺省（旧客户端 / 旧 handoff bundle）按当前代际增量读', () => {
    const store = new SessionLogStore('epoch-1');
    store.append('info', 'a');
    store.append('info', 'b');
    const result = store.read(1);
    assert.equal(result.reset, false);
    assert.deepEqual(result.log.map(entry => entry.seq), [2]);
  });

  it('since 早于保留窗口 → reset=true 且 truncated=true，返回全部保留条目', () => {
    const store = new SessionLogStore('epoch-1');
    for (let i = 0; i < MAX_LOG_ENTRIES + 5; i += 1) store.append('info', `line-${i}`);
    const result = store.read(3, 'epoch-1');
    assert.equal(result.reset, true);
    assert.equal(result.truncated, true);
    assert.equal(result.log.length, MAX_LOG_ENTRIES);
    assert.equal(result.log[0]?.seq, 6);
    assert.equal(result.log[result.log.length - 1]?.seq, MAX_LOG_ENTRIES + 5);
  });

  it('since 恰为最早保留条目的前一条：仍完整，不算截断', () => {
    const store = new SessionLogStore('epoch-1');
    for (let i = 0; i < MAX_LOG_ENTRIES + 5; i += 1) store.append('info', `line-${i}`);
    // 保留 6..1005；since=5 表示 6 之后全部没丢
    const result = store.read(5, 'epoch-1');
    assert.equal(result.reset, false);
    assert.equal(result.truncated, false);
    assert.equal(result.log.length, MAX_LOG_ENTRIES);
    assert.equal(result.log[0]?.seq, 6);
  });

  it('旧客户端 since 比当前最大 seq 还大 → reset 全量（不能返回永远追不上的空增量）', () => {
    const store = new SessionLogStore('epoch-1');
    store.append('info', 'a');
    store.append('info', 'b');
    const result = store.read(10);
    assert.equal(result.reset, true);
    assert.equal(result.truncated, false);
    assert.deepEqual(result.log.map(entry => entry.seq), [1, 2]);
  });

  it('环形缓冲上限：超出丢最旧，保持最近 MAX_LOG_ENTRIES 条', () => {
    const store = new SessionLogStore('epoch-1');
    for (let i = 0; i < MAX_LOG_ENTRIES + 3; i += 1) store.append('info', `line-${i}`);
    const all = store.read(0).log;
    assert.equal(all.length, MAX_LOG_ENTRIES);
    assert.equal(all[0]?.seq, 4);
    assert.equal(all[all.length - 1]?.seq, MAX_LOG_ENTRIES + 3);
  });

  it('根因回归：同一 store 续写时序号接续，旧 since 能取到重连后的新行', () => {
    const store = new SessionLogStore('epoch-1');
    store.append('info', '第一次连接：发起连接');
    store.append('state', '已连接');
    const firstRound = store.read(0).log;
    const previousLastSeq = firstRound[firstRound.length - 1]?.seq ?? 0;
    // 断开后 reconnect：record 重建但日志流仍是同一条 store（supervisor 按 sessionId 复用）
    store.append('info', '重连：发起连接');
    const delta = store.read(previousLastSeq, 'epoch-1');
    assert.equal(delta.reset, false);
    assert.equal(delta.log.length, 1);
    assert.equal(delta.log[0]?.seq, previousLastSeq + 1);
    assert.equal(delta.log[0]?.text, '重连：发起连接');
  });

  it('空流读取返回空增量（reset=false），不是重置信号', () => {
    const store = new SessionLogStore('epoch-1');
    const result = store.read(0, 'epoch-1');
    assert.equal(result.reset, false);
    assert.equal(result.truncated, false);
    assert.deepEqual(result.log, []);
  });
});
