/**
 * @file 按钮（复刻 dsh ui-primitives Button）
 * @description dsh 实践明文禁止 `require('@deepseek-ai/dsh-client-ui-primitives')`
 *              （第一方控件随时变、抛错会白掉整个 slot），要求照抄源码改名。
 *              本文件复刻自 dsh 0.2.3-alpha.4 的
 *              packages/client/ui-primitives/src/client/Button.tsx，差异：
 *              - 类名经 CSS Modules 哈希，不依赖 clsx（用 ui/cx.ts）
 *              - 增加 danger 变体（断开动作）与 iconButton 尺寸
 *              - 按压缩放与 focus-visible 环放在 module.css 里
 *
 *              用 forwardRef 而不是把 ref 当普通 prop 解构：peer 范围仍含 React 18.x
 *              宿主（dsh 0.2.2-rc.2），18 下函数组件的 ref 不会进 props。
 */

import * as React from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import css from './button.module.css';
import { cx } from './cx.js';

/** 视觉变体：primary = 页面唯一强调；ghost = 无边框；outline = 描边；danger = 破坏性 */
export type ButtonVariant = 'primary' | 'ghost' | 'outline' | 'danger';

/** 尺寸：md = 36px 控件；sm = 28px 紧凑 */
export type ButtonSize = 'md' | 'sm';

/** 原生 button 属性 + 本控件的扩展 */
interface ButtonBaseProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  /** 视觉变体，缺省 ghost */
  variant?: ButtonVariant;
  /** 尺寸，缺省 md */
  size?: ButtonSize;
  /** 前置图标节点（16px） */
  icon?: ReactNode;
  /** 额外类名（布局落位用） */
  className?: string | undefined;
}

/**
 * 按钮 props。没有 children（纯图标）时 `aria-label` 必填——类型层面强制，
 * 否则读屏用户听到的是一个无名按钮。
 */
export type ButtonProps = ButtonBaseProps & ({ children: ReactNode } | { children?: undefined; 'aria-label': string });

/** 内部实现（接收 forwardRef 注入的 ref） */
function ButtonImpl({ variant = 'ghost', size = 'md', icon, className, children, type = 'button', ...rest }: ButtonProps,
  ref: React.Ref<HTMLButtonElement> | undefined): ReactNode {
  const iconOnly = children === undefined || children === null;
  return (
    <button
      ref={ref}
      type={type}
      className={cx(css.button, css[variant], css[size], iconOnly && css.iconButton, className)}
      {...rest}
    >
      {icon !== undefined && icon !== null && <span className={css.icon}>{icon}</span>}
      {children}
    </button>
  );
}

/**
 * 渲染按钮。
 *
 * @param props - 见 {@link ButtonProps}
 * @returns button 元素
 */
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(ButtonImpl);
