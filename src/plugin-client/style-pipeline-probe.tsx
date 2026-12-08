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

/** 构建期注入：dev 沙箱为 true（scripts/dev-plugin.ts 走 buildPlugin({ devProbe: true })） */
declare const __DRE_DEV_PROBE__: boolean;

/**
 * 渲染一行控件。
 *
 * @returns 按钮四种变体 + 输入框 + 三种状态点 + 开关；非 dev 沙箱返回 null
 */
export function StylePipelineProbe(): ReactNode {
  const [on, setOn] = React.useState(true);
  if (!__DRE_DEV_PROBE__) return null;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12, marginTop: 24, opacity: 0.9 }}
      data-dre-style-probe="">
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
  );
}
