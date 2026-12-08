/**
 * @file scopeCssModules 单元测试
 * @description CSS Modules 作用域替换是整条样式管线里最容易出错的纯函数：
 *              选择器位置的判断、注释剥离、数字里的点、复合选择器、keyframes
 *              改写、原型链污染——每一项都对应过一次真实缺陷。
 */

import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aggregateCss, scopeCssModules, type CssModuleTable } from '../../scripts/css-modules.js';

test('scopeCssModules：选择器位置的类名被哈希，数字与小数值不受影响', () => {
  const { css, classes } = scopeCssModules('.row { opacity: 0.5; margin: .25em; }', 'abc123');
  assert.equal(css, '.dre-row_abc123 { opacity: 0.5; margin: .25em; }');
  assert.deepEqual(classes, { row: 'dre-row_abc123' });
});

test('scopeCssModules：复合选择器 .a.b 的两个类都替换，且都在类名表里', () => {
  const { css, classes } = scopeCssModules('.button.primary { color: red; }', 'h1');
  assert.equal(css, '.dre-button_h1.dre-primary_h1 { color: red; }');
  assert.deepEqual(Object.keys(classes).sort(), ['button', 'primary']);
});

test('scopeCssModules：限定选择器 button.primary 与伪类 .a:hover', () => {
  const { css } = scopeCssModules('button.primary {}\n.a:hover, .a:focus-visible {}', 'h2');
  assert.equal(css, 'button.dre-primary_h2 {}\n.dre-a_h2:hover, .dre-a_h2:focus-visible {}');
});

test('scopeCssModules：@media 内的规则照样替换', () => {
  const { css } = scopeCssModules('@media (pointer: coarse) { .input { font-size: 16px; } }', 'h3');
  assert.equal(css, '@media (pointer: coarse) { .dre-input_h3 { font-size: 16px; } }');
});

test('scopeCssModules：注释里的 .name 不被改写也不进类名表', () => {
  const { css, classes } = scopeCssModules('/* 复刻自 .step，不复制 */\n.dot {}', 'h4');
  // 注释被替换成空白（保持行号），内容不得残留
  assert.ok(!css.includes('.step'), `注释内容泄漏进产物：${css}`);
  assert.ok(css.trimEnd().endsWith('\n.dre-dot_h4 {}'), css);
  assert.deepEqual(Object.keys(classes), ['dot']);
});

test('scopeCssModules：@keyframes 定义与 animation 引用一并改写', () => {
  const { css, keyframes } = scopeCssModules(
    '@keyframes rotate { to { transform: rotate(360deg); } }\n.spinner { animation: rotate 1.5s linear infinite; }\n.other { animation-name: rotate; }',
    'h5',
  );
  assert.ok(css.includes('@keyframes dre-kf-rotate_h5'));
  assert.ok(css.includes('animation: dre-kf-rotate_h5 1.5s linear infinite'));
  assert.ok(css.includes('animation-name: dre-kf-rotate_h5'));
  assert.deepEqual(keyframes, { rotate: 'dre-kf-rotate_h5' });
});

test('scopeCssModules：引用未在本文件定义的 animation 名保持原样', () => {
  const { css } = scopeCssModules('.a { animation: host-spin 1s; }', 'h6');
  assert.equal(css, '.dre-a_h6 { animation: host-spin 1s; }');
});

test('scopeCssModules：与原型链同名的类（constructor/toString）不会被污染', () => {
  const { css, classes } = scopeCssModules('.constructor {}\n.toString {}', 'h7');
  assert.equal(css, '.dre-constructor_h7 {}\n.dre-toString_h7 {}');
  assert.deepEqual(Object.keys(classes).sort(), ['constructor', 'toString']);
});

test('scopeCssModules：同一类名多次出现复用同一哈希', () => {
  const { css, classes } = scopeCssModules('.a {}\n.a:hover {}\n.b .a {}', 'h8');
  assert.equal(css, '.dre-a_h8 {}\n.dre-a_h8:hover {}\n.dre-b_h8 .dre-a_h8 {}');
  assert.deepEqual(Object.keys(classes).sort(), ['a', 'b']);
});

test('scopeCssModules：url() 与 content 里的点号开头 token 不被当作类', () => {
  const { css, classes } = scopeCssModules('.i { background: url(./x.svg); content: ".x"; }', 'h9');
  assert.equal(css, '.dre-i_h9 { background: url(./x.svg); content: ".x"; }');
  assert.deepEqual(Object.keys(classes), ['i']);
});

/** 构造一条编译结果（aggregateCss 只读 fileId 与 css） */
function entry(fileId: string, css: string) {
  return { fileId, classes: {}, keyframes: {}, css };
}

test('aggregateCss：按 fileId 排序，与 Map 插入顺序无关', () => {
  const table: CssModuleTable = new Map([
    ['/b/x.module.css', entry('ui/x.module.css', '.x{}')],
    ['/a/y.module.css', entry('styles/y.module.css', '.y{}')],
  ]);
  const out = aggregateCss(table);
  assert.ok(out.indexOf('styles/y.module.css') < out.indexOf('ui/x.module.css'), out);
});

test('aggregateCss：每个文件带 /* fileId */ 标记（构建产物据此断言）', () => {
  const table: CssModuleTable = new Map([['/a/x.module.css', entry('styles/x.module.css', '.x{}')]]);
  assert.ok(aggregateCss(table).includes('/* styles/x.module.css */'));
});

test('aggregateCss：空表返回空串', () => {
  assert.equal(aggregateCss(new Map()), '');
});
test('scopeCssModules：animation 简写里动画名不在首位也要改写', () => {
  const { css, keyframes } = scopeCssModules('@keyframes fade { to { opacity: 0; } }\n.a { animation: 200ms ease fade; }', 'ha');
  assert.ok(css.includes('animation: 200ms ease dre-kf-fade_ha'), css);
  assert.deepEqual(keyframes, { fade: 'dre-kf-fade_ha' });
});

test('scopeCssModules：animation-name 逗号列表逐个改写', () => {
  const { css } = scopeCssModules(
    '@keyframes fade { }\n@keyframes pulse { }\n.a { animation-name: fade, pulse; }',
    'hb',
  );
  assert.ok(css.includes('animation-name: dre-kf-fade_hb, dre-kf-pulse_hb'), css);
});

test('scopeCssModules：animation 里未定义的名字保持原样（引用宿主动画）', () => {
  const { css } = scopeCssModules('.a { animation: 1s host-spin; }', 'hc');
  assert.ok(css.includes('animation: 1s host-spin'), css);
});