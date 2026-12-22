/**
 * @file 重连耗尽后再次连接的监督器行为测试
 * @description 覆盖两件事：① 重连耗尽的终结 record 仍持有（已死的）RemoteSession 时，
 *              startConnect 不得按 already_active 拒绝，且必须先等旧会话关闭再 runOpen
 *              （避免旧 close 的 removeSession 删掉新登记行、固定端口尚未释放）；
 *              ② 正常活跃会话依旧被 already_active 拒绝。
 *              用 fake session + 替换 runOpen 避免真实 SSH 连接。
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SessionSupervisor } from '../../src/plugin/supervisor.ts';
import { SessionLogStore } from '../../src/plugin/session-log.ts';
import { computeSessionId } from '../../src/util/session-id.ts';

/**
 * 构造取默认配置的监督器。
 *
 * @returns 监督器实例
 */
function makeSupervisor(): SessionSupervisor {
  return new SessionSupervisor({
    offline: true, cwd: '', localPort: 0, nodeVersion: '', dshVersion: '',
    forceRestart: false, refreshMirrors: false,
  });
}

/** 测试所需的最小 record 字段（监督器内部字段，用 any 风格的结构断言注入） */
interface TestRecord {
  sessionId: string;
  hostAlias: string;
  remoteCwd: string;
  transportType: 'ssh' | 'wsl';
  state: { tag: string; missedHeartbeats: number; reconnectAttempts: number };
  connecting: boolean;
  connectError: undefined;
  session: { close: (options: unknown) => Promise<void> } | undefined;
  startedAt: string;
  managerUrl: undefined;
}

describe('SessionSupervisor 重连耗尽后的再次连接', () => {
  it('终结态 record 仍持有 RemoteSession 时允许新连接：先 close 旧会话，再 runOpen', async () => {
    const supervisor = makeSupervisor();
    const sessionId = computeSessionId('myhost', '');
    const order: string[] = [];
    const internals = supervisor as unknown as {
      sessions: Map<string, TestRecord>;
      logStreams: Map<string, SessionLogStore>;
      runOpen: (record: unknown, request: unknown) => Promise<void>;
    };
    const store = new SessionLogStore('epoch-1');
    store.append('info', '上一轮日志');
    internals.logStreams.set(sessionId, store);
    internals.sessions.set(sessionId, {
      sessionId,
      hostAlias: 'myhost',
      remoteCwd: '',
      transportType: 'ssh',
      state: { tag: 'reconnect-exhausted', missedHeartbeats: 5, reconnectAttempts: 3 },
      connecting: false,
      connectError: undefined,
      session: {
        close: async (options: unknown) => { order.push(`close:${JSON.stringify(options)}`); },
      },
      startedAt: '2026-12-22T00:00:00.000Z',
      managerUrl: undefined,
    });
    internals.runOpen = async () => { order.push('runOpen'); };

    const snapshot = supervisor.startConnect({ hostAlias: 'myhost', cwd: '' });
    assert.equal(snapshot.connecting, true);
    assert.equal(snapshot.sessionId, sessionId);

    // 让 reopenAfterStaleSession 的 await close 链跑完
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(order, ['close:{"stopRemote":false}', 'runOpen']);
    // 同一日志流续写：上一轮日志还在，新一轮「发起连接」接在后面
    const read = supervisor.getLog(sessionId, 0, 'epoch-1');
    assert.ok(read !== undefined);
    assert.ok(read.log.some(entry => entry.text === '上一轮日志'));
    assert.ok(read.log.some(entry => entry.text.startsWith('发起连接 myhost')));
  });

  it('正常活跃会话仍按 already_active 拒绝', () => {
    const supervisor = makeSupervisor();
    const sessionId = computeSessionId('myhost', '');
    const internals = supervisor as unknown as { sessions: Map<string, TestRecord> };
    internals.sessions.set(sessionId, {
      sessionId,
      hostAlias: 'myhost',
      remoteCwd: '',
      transportType: 'ssh',
      state: { tag: 'connected', missedHeartbeats: 0, reconnectAttempts: 0 },
      connecting: false,
      connectError: undefined,
      session: { close: async () => {} },
      startedAt: '2026-12-22T00:00:00.000Z',
      managerUrl: undefined,
    });
    assert.throws(
      () => supervisor.startConnect({ hostAlias: 'myhost', cwd: '' }),
      (error: unknown) => error instanceof Error && (error as { code?: string }).code === 'already_active',
    );
  });
});
