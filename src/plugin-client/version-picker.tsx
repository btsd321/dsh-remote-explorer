/**
 * @file 版本选择 combobox
 * @description 替代原生 datalist 的版本选择组件。datalist 的下拉弹窗行为
 *              不可控——部分浏览器/WebView 不支持鼠标滚轮滚动，列表过长时
 *              无侧边滚动条。本组件用自定义浮层替代，保证鼠标滚轮可滚动、
 *              超过最大高度时显示侧边滚动条。
 *
 *              键盘/浮层状态机在 use-combobox.ts（与 HostPicker 共用）。保留自由
 *              输入能力——用户可输入探测列表之外的版本号（如 dist-tag `next`）。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import { useCombobox, DROPDOWN_MAX_HEIGHT } from './use-combobox.js';
import css from './styles/picker.module.css';

/** 版本条目 */
interface VersionItem {
  /** 版本号 */
  key: string;
  /** 过滤文本 */
  match: string;
}

/** combobox props */
export interface VersionPickerProps {
  /** 输入框 id（与外部 label 关联） */
  id: string;
  /** 当前输入值（受控；可能是列表中的版本号或用户自由输入的值） */
  value: string;
  /** 值变化（浮层选择或自由输入都走这里） */
  onChange: (value: string) => void;
  /** 可选版本列表（已排序，最新在前） */
  versions: readonly string[];
  /** 输入框占位提示 */
  placeholder?: string | undefined;
}

/**
 * 版本选择 combobox。
 *
 * @param props - 受控值、变更回调、版本列表、占位提示
 * @returns 输入框 + 条件渲染的浮层
 */
export function VersionPicker(props: VersionPickerProps): ReactNode {
  const { id, value, onChange, versions, placeholder } = props;
  const items: VersionItem[] = versions.map(version => ({ key: version, match: version.toLowerCase() }));
  const combo = useCombobox<VersionItem>({ id, value, items, onPick: item => { onChange(item.key); } });
  const { open, visible, highlighted, listId, activeDescendant } = combo;

  return (
    <div ref={combo.rootRef} className={css.root}>
      <input
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={activeDescendant}
        aria-autocomplete="list"
        className={`${css.input} ${css.mono}`}
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        spellCheck={false}
        onChange={event => onChange(event.target.value)}
        onFocus={combo.onFocus}
        onClick={combo.onClick}
        onKeyDown={combo.onKeyDown}
      />
      {open
        ? (
          <ul id={listId} role="listbox" className={css.listbox} style={{ maxHeight: DROPDOWN_MAX_HEIGHT }}>
            {visible.length === 0
              ? <li role="presentation" className={css.noMatch}>{value}</li>
              : visible.map((item, index) => (
                <li
                  key={item.key}
                  id={`${listId}-${index}`}
                  role="option"
                  aria-selected={item.key === value}
                  data-highlighted={index === highlighted || undefined}
                  className={css.option}
                  onClick={() => { onChange(item.key); combo.setOpen(false); }}
                  onMouseEnter={() => { combo.setHighlighted(index); }}
                >
                  <span className={css.alias}>{item.key}</span>
                </li>
              ))}
          </ul>
        )
        : null}
    </div>
  );
}
