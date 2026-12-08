/**
 * @file 文本输入框（复刻 dsh ui-primitives Input）
 * @description 复刻自 dsh 0.2.3-alpha.4 packages/client/ui-primitives/src/client/Input.tsx，
 *              差异：类名经 CSS Modules 哈希；增加 mono 变体（机器标识用等宽）；
 *              disabled 与 focus-visible 样式补齐。原生 input 属性透传。
 */

import * as React from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import css from './input.module.css';
import { cx } from './cx.js';

/** 输入框 props。`style` 落在外层 wrap 上（布局用），`inputStyle` 落在原生 input 上 */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className' | 'style'> {
  /** 前置图标（16px） */
  icon?: ReactNode;
  /** 等宽字体变体 */
  mono?: boolean;
  /** 额外类名（布局落位用；外层 span 上） */
  className?: string | undefined;
  /** 外层 wrap 的布局样式（flex / width 等） */
  style?: React.CSSProperties | undefined;
  /** 原生 input 自己的样式 */
  inputStyle?: React.CSSProperties | undefined;
}

/**
 * 渲染输入框。
 *
 * @param props - 见 {@link InputProps}
 * @returns 包着原生 input 的 span
 */
export function Input(props: InputProps): ReactNode {
  const { icon, mono = false, className, style, inputStyle, ...rest } = props;
  return (
    <span className={cx(css.wrap, mono && css.mono, className)} style={style}>
      {icon !== undefined && icon !== null && <span className={css.icon}>{icon}</span>}
      <input className={css.input} style={inputStyle} {...rest} />
    </span>
  );
}
