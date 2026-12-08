/**
 * @file 表单字段壳
 * @description label + 控件 + helper + 字段级错误的统一结构。每个字段用 useId 生成
 *              id，label 的 htmlFor 指向它（不用包裹式 label——字段里可能有 button，
 *              包裹会变成 label 嵌 button）。错误紧贴字段、role=alert，并优先于 helper
 *              作为控件的 aria-describedby。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import css from './styles/form.module.css';
import { cx } from './ui/cx.js';

/** 字段壳 props */
export interface FieldProps {
  /** 字段标签 */
  label: string;
  /** 控件：接收生成的 id 与 aria 描述 id，由调用方挂到 input/select 上 */
  children: (ids: { id: string; describedBy: string }) => ReactNode;
  /** 字段下方说明（可省略） */
  helper?: string | undefined;
  /** 字段级错误文案；非空时标签变红并 role=alert */
  error?: string | undefined;
  /** 额外类名（跨列占位等），与基础类合并 */
  className?: string | undefined;
}

/**
 * 渲染字段壳。
 *
 * @param props - 见 {@link FieldProps}
 * @returns 字段容器
 */
export function Field(props: FieldProps): ReactNode {
  const { label, children, helper, error, className } = props;
  const id = React.useId();
  const hasError = error !== undefined && error !== '';
  // 错误优先于 helper 作为控件的描述（两者只留一个 id，避免 aria-describedby 指向空节点）
  let describedBy = '';
  if (hasError) describedBy = `${id}-error`;
  else if (helper !== undefined) describedBy = `${id}-helper`;

  // 底部一行：错误 > helper > 无（拆开写，不用嵌套三元）
  let footer: ReactNode = null;
  if (hasError) footer = <p id={`${id}-error`} className={css.fieldError} role="alert">{error}</p>;
  else if (helper !== undefined) footer = <p id={`${id}-helper`} className={css.helper}>{helper}</p>;

  return (
    <div className={cx(css.field, className)} data-invalid={hasError || undefined}>
      <label className={css.label} htmlFor={id}>{label}</label>
      {children({ id, describedBy })}
      {footer}
    </div>
  );
}
