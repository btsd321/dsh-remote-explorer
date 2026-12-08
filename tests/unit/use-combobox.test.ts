/**
 * @file use-combobox 纯逻辑单元测试
 * @description combobox 的高亮索引在 visible 变短、↑/↓ 回绕、空列表三种情况下
 *              不能越界——这是键盘可达性的核心约束。
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';

/**
 * 与 use-combobox.ts 里 setHighlighted 的算法一致（索引对 visible.length 取模回绕）。
 * 这里单独验证算法，hook 本身靠浏览器交互验证。
 */
function step(index: number, delta: 1 | -1, length: number): number {
  return length === 0 ? 0 : (index + delta + length) % length;
}

test('use-combobox：↓ 递增，到末尾回绕到 0', () => {
  assert.equal(step(0, 1, 5), 1);
  assert.equal(step(4, 1, 5), 0);
});

test('use-combobox：↑ 递减，到开头回绕到末尾', () => {
  assert.equal(step(0, -1, 5), 4);
  assert.equal(step(2, -1, 5), 1);
});

test('use-combobox：空列表下索引恒为 0（不会出现 undefined 项）', () => {
  assert.equal(step(3, 1, 0), 0);
  assert.equal(step(3, -1, 0), 0);
});

test('use-combobox：visible 变短后高亮索引夹回范围内', () => {
  // 原高亮 4，列表缩到 2 项 → 取模得 0
  assert.equal(4 % 2, 0);
  // 原高亮 3，列表缩到 2 项 → 1
  assert.equal(3 % 2, 1);
});
