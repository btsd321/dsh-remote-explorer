/**
 * @file 状态点（复刻 dsh ui-primitives StateDot）
 * @description 复刻自 dsh 0.2.3-alpha.4 packages/client/ui-primitives/src/client/StateDot.tsx。
 *              差异：不复制 useOngoingLoaderClock——第一方用它让页面上几十个加载器
 *              相位对齐，本面板同时最多几个，相位差不可感知；不复制 step 外观。
 *              这是整个面板唯一的动效（连接中 / 重连中）。
 *
 *              无障碍：元素 aria-hidden，状态文字由旁边的时间标签承担。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import css from './state-dot.module.css';
import { cx } from './cx.js';

/** 状态语义：done 绿 / warning 黄 / ongoing 旋转弧 / error 红 / idle 中性灰 */
export type StateDotState = 'done' | 'warning' | 'ongoing' | 'error' | 'idle';

/** 旋转弧加载器 props */
interface OngoingLoaderProps {
  /** 外径（px） */
  edge: number;
  /** 额外类名 */
  className?: string | undefined;
}

/**
 * 旋转弧加载器：静态轨道 + 呼吸弧，三者共用 1.5s 周期。
 *
 * @param props - 见 {@link OngoingLoaderProps}
 * @returns 加载器元素
 */
function OngoingLoader(props: OngoingLoaderProps): ReactNode {
  const { edge, className } = props;
  // 描边与内缩按 SVG 的 24 单位比例从外径推导
  const style: React.CSSProperties = {
    width: edge,
    height: edge,
    '--dre-state-dot-stroke': `${edge / 12}px`,
    '--dre-state-dot-inset': `${edge / 16}px`,
  } as React.CSSProperties;
  return (
    <span className={cx(css.spinner, className)} data-state="ongoing" style={style} aria-hidden="true">
      <span className={css.spinnerTrack} />
      <span className={css.spinnerRotor}>
        <span className={css.spinnerClip} data-side="left"><span className={css.spinnerArc} /></span>
        <span className={css.spinnerClip} data-side="right"><span className={css.spinnerArc} /></span>
      </span>
    </span>
  );
}

/** 状态点 props */
export interface StateDotProps {
  /** 状态 */
  state: StateDotState;
  /** 外径（px）；ongoing 缺省 16（列表行里 14 太淡），实心缺省 10 */
  size?: number | undefined;
  /** 额外类名 */
  className?: string | undefined;
}

/**
 * 渲染状态点。
 *
 * @param props - 见 {@link StateDotProps}
 * @returns 状态点元素
 */
export function StateDot(props: StateDotProps): ReactNode {
  const { state, size, className } = props;
  const edge = size ?? (state === 'ongoing' ? 16 : 10);
  if (state === 'ongoing') return <OngoingLoader edge={edge} className={className} />;
  return (
    <span
      className={cx(css.dot, className)}
      data-state={state}
      style={{ width: edge, height: edge }}
      aria-hidden="true"
    />
  );
}
