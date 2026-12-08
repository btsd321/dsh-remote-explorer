/**
 * @file 内联 SVG 图标集
 * @description 面板里的小图标统一用 16px 线条 SVG（stroke 跟随 currentColor），
 *              不依赖第一方 ui-primitives 的图标包（dsh 实践禁止 require）。
 *              替代此前的 Unicode 字符（↻ ✕）：字形在不同字体下渲染不一致，
 *              浅色主题下甚至接近不可见。每个图标都是装饰性的——按钮自己带 aria-label。
 */

import * as React from 'react';
import type { ReactNode } from 'react';

/** 图标尺寸（px） */
const SIZE = 16;

/** 图标 props */
export interface IconProps {
  /** 尺寸，缺省 16 */
  size?: number | undefined;
}

/**
 * SVG 壳（普通函数，不走 JSX 调用）。
 *
 * @param props - 尺寸
 * @param children - 路径
 * @returns svg
 */
function renderSvg(props: IconProps, children: ReactNode): ReactNode {
  const size = props.size ?? SIZE;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

/**
 * 刷新（循环箭头）。
 *
 * @param props - 尺寸
 * @returns svg
 */
export function IconRefresh(props: IconProps = {}): ReactNode {
  return renderSvg(props, <>
    <path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9" />
    <path d="M13.5 2.5v3h-3" />
  </>);
}

/**
 * 关闭 / 删除（叉）。
 *
 * @param props - 尺寸
 * @returns svg
 */
export function IconClose(props: IconProps = {}): ReactNode {
  return renderSvg(props, <path d="M4 4l8 8M12 4l-8 8" />);
}
