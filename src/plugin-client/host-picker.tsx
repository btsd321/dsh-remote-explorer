/**
 * @file 主机选择 combobox
 * @description 连接表单的主机输入 + 完整主机列表浮层。替代原生 datalist：
 *              datalist 在输入框有残留值时按值过滤下拉（配置过环境变量的
 *              主机留在输入框时，点开只见它一台），本组件点开浮层**始终列出
 *              ssh config 全部主机**，仅在用户主动输入时做子串过滤；已连接
 *              主机带状态标记。自由输入（user@host[:port] 直连语法）保留。
 *
 *              键盘/浮层状态机在 use-combobox.ts（与 VersionPicker 共用）。
 */

import * as React from 'react';
import type { ReactNode } from 'react';
import type { SshHostSummary } from '../hosts/ssh-config-parser.js';
import type { RemoteExplorerLocaleKey } from './locales.js';
import { StateDot } from './ui/state-dot.js';
import { useCombobox, DROPDOWN_MAX_HEIGHT } from './use-combobox.js';
import css from './styles/picker.module.css';

/** 带匹配文本的主机条目 */
interface HostItem {
  /** 别名 */
  key: string;
  /** 过滤文本 */
  match: string;
  /** 主机摘要 */
  host: SshHostSummary;
}

/** combobox props */
export interface HostPickerProps {
  /** 输入框 id（与外部 label 关联） */
  id: string;
  /** 描述元素 id（helper / 错误） */
  describedBy: string;
  /** 当前输入值（受控；可能是别名或 user@host 直连语法） */
  value: string;
  /** 值变化（浮层选择或自由输入都走这里） */
  onChange: (value: string) => void;
  /** ssh config 主机摘要列表（「↻ 刷新」后的最新数据） */
  hosts: readonly SshHostSummary[];
  /**
   * 有活跃会话（含连接中与外部视图）的主机别名集合。
   * 仅作浮层项的「已连接」标记展示——按钮形态切换由外层基于同一集合判定
   */
  connectedHosts: ReadonlySet<string>;
  /** locale 翻译函数 */
  t: (key: RemoteExplorerLocaleKey) => string;
}

/**
 * 取主机的过滤匹配文本。
 *
 * @param host - 主机摘要
 * @returns 「别名 + user@host:port」拼接并小写化
 */
function matchText(host: SshHostSummary): string {
  const target = `${host.user === '' ? '' : `${host.user}@`}${host.hostName}:${host.port}`;
  return `${host.alias}\n${target}`.toLowerCase();
}

/**
 * 主机选择 combobox。
 *
 * @param props - 受控值、变更回调、主机列表、已连接集合、locale 面
 * @returns 输入框 + 条件渲染的浮层
 */
export function HostPicker(props: HostPickerProps): ReactNode {
  const { id, describedBy, value, onChange, hosts, connectedHosts, t } = props;
  const items: HostItem[] = hosts.map(host => ({ key: host.alias, match: matchText(host), host }));
  const combo = useCombobox<HostItem>({ id, value, items, onPick: item => { onChange(item.key); } });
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
        aria-describedby={describedBy === '' ? undefined : describedBy}
        aria-autocomplete="list"
        className={`${css.input} ${css.mono}`}
        value={value}
        placeholder={t('hostPlaceholder')}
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
              ? <li role="presentation" className={css.noMatch}>{t('hostPickerNoMatch')}</li>
              : visible.map((item, index) => {
                const { host } = item;
                const connected = connectedHosts.has(host.alias);
                const target = `${host.user === '' ? '' : `${host.user}@`}${host.hostName}:${host.port}`;
                const optionId = `${listId}-${index}`;
                return (
                  <li
                    key={host.alias}
                    id={optionId}
                    role="option"
                    aria-selected={host.alias === value}
                    data-highlighted={index === highlighted || undefined}
                    className={css.option}
                    // 选项里不能有交互子元素（listbox/option 子节点对 AT 是 presentational）
                    onClick={() => { onChange(host.alias); combo.setOpen(false); }}
                    onMouseEnter={() => { combo.setHighlighted(index); }}
                  >
                    <span className={css.alias}>{host.alias}</span>
                    <span className={css.target}>{target}</span>
                    {connected
                      ? <span className={css.connected}><StateDot state="done" size={8} />{t('stateConnected')}</span>
                      : null}
                  </li>
                );
              })}
          </ul>
        )
        : null}
    </div>
  );
}
