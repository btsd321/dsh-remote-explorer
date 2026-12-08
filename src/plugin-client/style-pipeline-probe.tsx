/**
 * @file CSS Module 管线探针（B1 临时）
 * @description 把四个复刻控件渲染出来，验证三件事：module.css 进了 bundle、
 *              类名被哈希成 dre-* 前缀、`meta.stylesheets` 真的被宿主安装。
 *              没有它复刻件会被 tree-shake 摇掉、样式表不进 meta。
 *
 *              **只在 dev 沙箱渲染**：构建期由 `__DRE_DEV_PROBE__` 控制，常规构建
 *              与 pre-commit hook 都注入 false，正式安装的用户不会看到这排假按钮。
 *              B4 删菜单页时一并删除本文件。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { Button } from './ui/button.js';
import { Input } from './ui/input.js';
import { StateDot } from './ui/state-dot.js';
import { Switch } from './ui/switch.js';
import { SessionList } from './session-list.js';
import { zh } from './locales.js';
import type { PanelSession } from './api.js';

/** 构建期注入：dev 沙箱为 true（scripts/dev-plugin.ts 走 buildPlugin({ devProbe: true })） */
declare const __DRE_DEV_PROBE__: boolean;

/** 探针用的假会话：覆盖 done / ongoing / warning / error 四种状态与外部会话 */
const PROBE_SESSIONS: PanelSession[] = [
  { sessionId: 'p1', hostAlias: 'dev-server', remoteCwd: '/home/me/proj', transportType: 'ssh', connecting: false, state: { tag: 'connected', missedHeartbeats: 0, reconnectAttempts: 0 }, localPort: 41234, startedAt: '2026-12-08T14:02:11Z', url: 'http://127.0.0.1:41234/' },
  { sessionId: 'p2', hostAlias: 'build-box', remoteCwd: '~/ci', transportType: 'ssh', connecting: true, state: { tag: 'idle', missedHeartbeats: 0, reconnectAttempts: 0 }, startedAt: '2026-12-08T14:03:00Z' },
  { sessionId: 'p3', hostAlias: 'db-primary', remoteCwd: '/srv/app', transportType: 'ssh', connecting: false, state: { tag: 'heartbeat-missed', missedHeartbeats: 2, reconnectAttempts: 0 }, startedAt: '2026-12-08T13:00:00Z', url: 'http://127.0.0.1:41235/' },
  { sessionId: 'p4', hostAlias: 'old-host', remoteCwd: '', transportType: 'ssh', connecting: false, state: { tag: 'reconnect-exhausted', missedHeartbeats: 5, reconnectAttempts: 3 }, startedAt: '2026-12-08T12:00:00Z', connectError: 'ssh: connect to host 10.0.0.9 port 22: timed out', external: true },
];

/**
 * 渲染一行控件。
 *
 * @returns 按钮四种变体 + 输入框 + 三种状态点 + 开关 + 会话列表样例；非 dev 沙箱返回 null
 */
export function StylePipelineProbe(): ReactNode {
  const [on, setOn] = React.useState(true);
  const [selected, setSelected] = React.useState<string | null>('p1');
  if (!__DRE_DEV_PROBE__) return null;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginTop: 24 }} data-dre-style-probe="">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, opacity: 0.9 }}>
        <Button variant="primary">连接</Button>
        <Button variant="outline">高级选项</Button>
        <Button variant="ghost" size="sm">刷新</Button>
        <Button variant="danger" size="sm">断开</Button>
        <Input mono placeholder="user@host[:port]" aria-label="host" />
        <StateDot state="done" />
        <StateDot state="warning" />
        <StateDot state="ongoing" />
        <Switch checked={on} onChange={setOn} label="probe" />
      </div>
      <div style={{ maxWidth: 720 }}>
        <SessionList
          t={key => zh[key]}
          sessions={PROBE_SESSIONS}
          selectedId={selected}
          onSelect={setSelected}
          onDisconnect={() => {}}
          loadError=""
          isDesktop={false}
        />
      </div>
      <div style={{ maxWidth: 720 }}>
        <SessionList
          t={key => zh[key]}
          sessions={[]}
          selectedId={null}
          onSelect={() => {}}
          onDisconnect={() => {}}
          loadError="示例：无法读取会话列表"
          isDesktop={false}
        />
      </div>
    </div>
  );
}
