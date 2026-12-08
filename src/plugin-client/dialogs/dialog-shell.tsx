/**
 * @file 弹窗共享壳（遮罩 + 居中卡片 + 焦点管理）
 * @description 三个高级选项弹窗（环境变量 / 代理 / 跳板机）共用的浮层骨架：
 *              遮罩、卡片样式、焦点陷阱、Esc、标题/按钮行——弹窗组件只填业务差异。
 *
 * 焦点管理（emil-design-eng：模态框必须管好焦点）：
 * - 打开时焦点进入弹窗（落在卡片本身，不抢第一个输入框——用户可能只是看看）
 * - Tab / Shift+Tab 在弹窗内循环；焦点跑到弹窗外（点了不关闭的遮罩等）时拉回来
 * - 关闭时焦点回到触发元素（调用方传 triggerRef）
 *
 * 交互约束（行为基线不漂移）：**点击遮罩不关闭**——行编辑是无暂存的本地 state，
 *              误触丢失成本高；关闭走「取消」按钮或 Esc（等同取消，不保存）。
 *              输入法组合中的 Esc 不关闭（那是用户在关候选词窗）。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { Button } from '../ui/button.js';
import { IconClose } from '../ui/icons.js';
import css from '../styles/dialog.module.css';

/** 弹窗壳 props */
export interface DialogShellProps {
  /** 标题 */
  title: string;
  /** 关闭按钮的可访问名称（locale） */
  closeLabel: string;
  /** 关闭弹窗（Esc 等同取消，不保存） */
  onClose: () => void;
  /** 弹窗主体 */
  children: ReactNode;
  /** 底部按钮行（取消/保存） */
  footer: ReactNode;
  /** 触发元素：关闭后焦点回到它 */
  triggerRef: React.RefObject<HTMLElement | null>;
}

/** 可聚焦元素选择器（焦点陷阱用） */
const FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';

/**
 * 弹窗壳。
 *
 * @param props - 见 {@link DialogShellProps}
 * @returns 浮层
 */
export function DialogShell(props: DialogShellProps): ReactNode {
  const { title, closeLabel, onClose, children, footer, triggerRef } = props;
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const titleId = React.useId();

  // 打开：焦点进弹窗；关闭：焦点回触发元素
  React.useEffect(() => {
    dialogRef.current?.focus();
    return () => { triggerRef.current?.focus(); };
  }, [triggerRef]);

  // Esc 关闭 + Tab 焦点陷阱
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent): void => {
      // 输入法组合中：Esc 是在关候选词窗，不是关弹窗
      if (event.isComposing) return;
      if (event.key === 'Escape') {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== 'Tab') return;
      const root = dialogRef.current;
      if (root === null) return;
      const focusables = [...root.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (focusables.length === 0) { event.preventDefault(); root.focus(); return; }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      // 焦点在弹窗外（如点了遮罩）：拉回弹窗内
      if (!(active instanceof Node) || !root.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
        return;
      }
      if (event.shiftKey && (active === first || active === root)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => { window.removeEventListener('keydown', onKeyDown); };
  }, [onClose]);

  return (
    <div className={css.backdrop}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={css.dialog}
      >
        <div className={css.header}>
          <h2 id={titleId} className={css.title}>{title}</h2>
          <Button variant="ghost" size="sm" icon={<IconClose />} aria-label={closeLabel} onClick={onClose} />
        </div>
        <div className={css.body}>{children}</div>
        <div className={css.footer}>{footer}</div>
      </div>
    </div>
  );
}

/**
 * 弹窗通用加载/错误态。
 *
 * @param phase - loading 拉取中；error 拉取失败（可重试）
 * @param loadError - 失败详情文案
 * @param onRetry - 重试回调
 * @param t - 翻译函数（dlgLoading/dlgLoadError/retry 键）
 * @returns 对应态的 JSX；ready 态返回 null
 */
export function dialogLoadState(
  phase: 'loading' | 'error' | 'ready',
  loadError: string,
  onRetry: () => void,
  t: (key: 'dlgLoading' | 'dlgLoadError' | 'retry') => string,
): ReactNode {
  if (phase === 'loading') return <div className={css.loadState}>{t('dlgLoading')}</div>;
  if (phase === 'error') {
    return (
      <div className={css.errorState}>
        <p className={css.loadError} role="alert">{t('dlgLoadError')}{loadError}</p>
        <Button variant="outline" size="sm" onClick={onRetry}>{t('retry')}</Button>
      </div>
    );
  }
  return null;
}

/** 弹窗里的次级说明文案 */
export function DialogHint(props: { children: ReactNode }): ReactNode {
  return <p className={css.hint}>{props.children}</p>;
}

/** 弹窗保存错误 */
export function DialogSaveError(props: { children: ReactNode }): ReactNode {
  return <p className={css.saveError} role="alert">{props.children}</p>;
}

/** 行编辑器的一行 */
export function DialogRow(props: { children: ReactNode }): ReactNode {
  return <div className={css.row}>{props.children}</div>;
}

/** 行尾动作（删除按钮）的类名：显式类，避免 `:last-child` 误伤「最后一项是输入框」的行 */
export const rowActionClass = css.rowAction;

/** 「添加一行」+ 说明 */
export function DialogAddRow(props: { onClick: () => void; label: string; hint?: string | undefined }): ReactNode {
  return (
    <div className={css.addRow}>
      <Button variant="outline" size="sm" onClick={props.onClick}>+ {props.label}</Button>
      {props.hint !== undefined && <span className={css.skipHint}>{props.hint}</span>}
    </div>
  );
}
