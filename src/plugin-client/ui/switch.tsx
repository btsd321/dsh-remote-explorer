/**
 * @file 开关（复刻 dsh ui-primitives Switch）
 * @description 复刻自 dsh 0.2.3-alpha.4 packages/client/ui-primitives/src/client/Switch.tsx。
 *              label 必填——渲染点不可能交出一个没有可访问名称的开关。
 *              视觉状态绑定 aria-checked（不另设 class），避免视觉与读屏分叉。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import css from './switch.module.css';
import { cx } from './cx.js';

/** 开关 props */
export interface SwitchProps {
  /** 当前状态（完全受控） */
  checked: boolean;
  /** 用户点击时给出的目标状态 */
  onChange: (next: boolean) => void;
  /** 可访问名称 */
  label: string;
  /** 禁用 */
  disabled?: boolean;
  /** 悬停说明（通常是「为什么锁住」） */
  title?: string | undefined;
  /** 额外类名 */
  className?: string | undefined;
  /** 描述元素的 id */
  describedBy?: string | undefined;
}

/**
 * 渲染开关。
 *
 * @param props - 见 {@link SwitchProps}
 * @returns role=switch 的 button
 */
export function Switch(props: SwitchProps): ReactNode {
  const { checked, onChange, label, disabled = false, title, className, describedBy } = props;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      aria-describedby={describedBy}
      title={title}
      disabled={disabled}
      className={cx(css.switch, className)}
      onClick={() => { onChange(!checked); }}
    >
      <span className={css.thumb} />
    </button>
  );
}
