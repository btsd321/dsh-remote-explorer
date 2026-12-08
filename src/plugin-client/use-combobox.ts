/**
 * @file combobox 共享 Hook
 * @description HostPicker / VersionPicker 共用的键盘+浮层状态机：打开态、高亮索引、
 *              过滤、外部点击关闭、↑/↓/Enter/Esc、aria-activedescendant、高亮项滚入视口。
 *              两处曾各写一份，已经漂移过（一个有无匹配提示、一个没有），所以收口。
 *
 * 焦点模型：DOM 焦点始终留在输入框，高亮只靠 aria-activedescendant 暴露给辅助技术。
 *              选项用 onClick（不是 onMouseDown + preventDefault）：外部关闭监听是
 *              document 级 mousedown 且排除 root 内目标，click 不会被抢先；而 preventDefault
 *              会让输入框选后仍持有焦点、再点也触发不了 onFocus，浮层就打不开了。
 */

import * as React from 'react';

/** 浮层最大高度（超出滚动） */
export const DROPDOWN_MAX_HEIGHT = 240;

/** combobox 选项的最小形状：有稳定 key 与可读标签 */
export interface ComboboxItem {
  /** 稳定键（别名 / 版本号） */
  key: string;
  /** 过滤用的文本（小写比较） */
  match: string;
}

/** useCombobox 选项 */
export interface UseComboboxOptions<T extends ComboboxItem> {
  /** 输入框 id（生成 listbox / option 的 id） */
  id: string;
  /** 当前输入值 */
  value: string;
  /** 全量条目（已排序） */
  items: readonly T[];
  /** 选中某条目 */
  onPick: (item: T) => void;
}

/** useCombobox 返回值 */
export interface UseComboboxResult<T extends ComboboxItem> {
  /** 是否打开 */
  open: boolean;
  /** 设置打开态 */
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  /** 过滤后的可见条目 */
  visible: T[];
  /** 当前高亮索引（已对 visible.length 取模，不会越界） */
  highlighted: number;
  /** 设置高亮索引（鼠标悬停同步） */
  setHighlighted: (index: number) => void;
  /** listbox 元素 id */
  listId: string;
  /** 当前高亮 option 的 id（aria-activedescendant 用）；无高亮时 undefined */
  activeDescendant: string | undefined;
  /** 挂在输入框上的 onKeyDown */
  onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  /** 挂在输入框上的 onFocus：全选 + 打开 */
  onFocus: (event: React.FocusEvent<HTMLInputElement>) => void;
  /** 挂在输入框上的 onClick：再点也打开（焦点未变时 onFocus 不触发） */
  onClick: () => void;
  /** 根容器 ref（外部点击判定用） */
  rootRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * combobox 状态机。
 *
 * @param options - 见 {@link UseComboboxOptions}
 * @returns 见 {@link UseComboboxResult}
 */
export function useCombobox<T extends ComboboxItem>(options: UseComboboxOptions<T>): UseComboboxResult<T> {
  const { id, value, items, onPick } = options;
  const [open, setOpen] = React.useState(false);
  const [highlighted, setHighlighted] = React.useState(0);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const listId = `${id}-listbox`;

  // 过滤：只在用户主动输入后（值非空）收窄；清空即回到全部
  const filter = value.trim().toLowerCase();
  const visible = React.useMemo(
    () => (filter === '' ? [...items] : items.filter(item => item.match.includes(filter))),
    [items, filter],
  );

  // 外部点击关闭：document 级 mousedown，排除 root 内目标
  React.useEffect(() => {
    if (!open) return undefined;
    const onDocMouseDown = (event: MouseEvent): void => {
      if (rootRef.current !== null && !rootRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDocMouseDown);
    return () => { document.removeEventListener('mousedown', onDocMouseDown); };
  }, [open]);

  // 高亮越界保护：visible 变短时夹回范围内
  const safeIndex = visible.length === 0 ? 0 : highlighted % visible.length;

  // 高亮项滚入视口（否则 ↓ 到可视区外时 Enter 会选中看不见的项）
  React.useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector<HTMLElement>(`#${CSS.escape(`${listId}-${safeIndex}`)}`)
      ?.scrollIntoView({ block: 'nearest' });
  }, [open, safeIndex, listId]);

  /**
   * 键盘：Esc 关闭；↑/↓ 移高亮；Enter 选中高亮项。
   *
   * 关闭态按 ↓/↑ 时由这里直接给出初始索引（↓ 第一项、↑ 最后一项）——
   * 不要在 effect 里「打开就归零」，那会覆盖本函数刚算出的索引。
   *
   * @param event - 键盘事件
   */
  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Escape') { setOpen(false); return; }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const forward = event.key === 'ArrowDown';
      if (!open) {
        setOpen(true);
        setHighlighted(visible.length === 0 ? 0 : forward ? 0 : visible.length - 1);
        return;
      }
      setHighlighted(index => (visible.length === 0 ? 0 : (index + (forward ? 1 : -1) + visible.length) % visible.length));
      return;
    }
    if (event.key === 'Enter' && open) {
      const picked = visible[safeIndex];
      if (picked !== undefined) {
        event.preventDefault();
        onPick(picked);
        setOpen(false);
      }
    }
  };

  return {
    open,
    setOpen,
    visible,
    highlighted: safeIndex,
    setHighlighted,
    listId,
    activeDescendant: open && visible.length > 0 ? `${listId}-${safeIndex}` : undefined,
    onKeyDown,
    onFocus: (event) => { event.target.select(); setHighlighted(0); setOpen(true); },
    onClick: () => { setHighlighted(0); setOpen(true); },
    rootRef,
  };
}
