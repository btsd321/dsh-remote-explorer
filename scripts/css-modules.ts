/**
 * @file esbuild CSS Modules 插件
 * @description 让浏览器半源码能用 `import css from './x.module.css'`，与 dsh 第一方
 *              包和 zhu1090093659/dsh-web 的 dsh-ssh 同一写法。产物不落 .css 文件——
 *              每个 module.css 在构建期变成一个 JS 模块（`export default { 原始类名: 哈希类名 }`），
 *              CSS 文本按文件汇总，由 build-plugin 注入成 `__DRE_CSS__`，运行时由
 *              ui/style-host.tsx 装成一个共享的 `<style>`（详见该文件头）。
 *
 * 为什么要哈希类名：插件与宿主、其他插件共用一个 document，`.row` `.input` 这种
 *              名字一撞就互相覆盖。哈希输入是「相对扫描根的路径」，不含绝对路径与机器信息，
 *              保证不同机器、不同 cwd 构建产物一致（dsh-web 的注释特别强调过这点）。
 *
 * 为什么 build 之前就先编译：类名表与汇总 CSS 都要注入成 define 常量
 *              （`__DRE_CSS__`），必须在 esbuild 开始前准备好；onLoad 只复用结果。
 *
 * 为什么不用宿主 meta.stylesheets：那是 dsh **0.2.3-alpha.1** 才有的机制
 *              （0.2.2-rc.x 的 ui-renderer 里没有 DocumentStyles），而本插件仍承诺
 *              0.2.2-rc.2 起的宿主。样式改为插件自己以 React 元素渲染 <style>
 *              （dsh 官方 ui-plugin.md 允许「组件局部样式渲染为 React 元素，
 *              卸载即移除」），对所有受支持版本一致生效。
 *
 * 为什么不用 esbuild 自带的 css loader：它会为每个 .css 单独 emit 文件并要求
 *              用 `<link>` 引入，而 dsh 的浏览器半只有一个 `client.js`，没有静态资源通道。
 * 为什么不用 lightningcss：它是原生二进制 devDep，本仓库的 CSS 是扁平规则、
 *              不用嵌套/composes，一个「剥注释 → 只改选择器 prelude」的扫描足够。
 */

import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import type { Plugin, PluginBuild } from 'esbuild';

/** 类名前缀：与包名 dsh-remote-explorer 对应，避免与宿主/其他插件撞名 */
const CLASS_PREFIX = 'dre';

/** 哈希长度：6 位十六进制，同一插件内几十个文件足够区分 */
const HASH_LENGTH = 6;

/** module.css 的 onResolve 过滤器 */
const MODULE_CSS_FILTER = /\.module\.css$/;

/** esbuild 的 onLoad namespace：命中过滤器的文件都转到这里处理 */
const NAMESPACE = 'dre-css-module';

/** 一个 module.css 的编译结果 */
interface CompiledCssModule {
  /** 相对扫描根的路径（统一正斜杠），既是哈希输入，也是产物里的样式分组标记 */
  fileId: string;
  /** 原始类名 → 哈希类名 */
  classes: Record<string, string>;
  /** @keyframes 原名 → 哈希名 */
  keyframes: Record<string, string>;
  /** 替换好类名与 keyframes 名的 CSS 文本 */
  css: string;
}

/** 编译结果表：键是绝对路径（统一正斜杠） */
export type CssModuleTable = Map<string, CompiledCssModule>;

/**
 * 剥掉 CSS 注释：注释里的 `.name` 不该参与作用域替换，也不该进类名表。
 *
 * @param css - 源 CSS
 * @returns 无注释文本（注释替换成等长空白，保持行号便于排错）
 */
export function stripComments(css: string): string {
  // 先归一化换行：Windows 工作区（core.autocrlf）检出的 CSS 是 CRLF，原样嵌进
  // bundle 会让产物与构建机有关——Linux 上构建会翻回 LF，产生无意义的大 diff
  return css.replace(/\r\n/g, '\n').replace(/\/\*[\s\S]*?\*\//g, (match) => match.replace(/[^\n]/g, ' '));
}

/** 其块内仍是「规则」而非声明的 at-rule（嵌套一层规则，prelude 照常改写） */
const NESTING_AT_RULE = /^@(?:media|supports|layer|container|scope)\b/;

/**
 * 把 CSS 源文本里的类选择器与 @keyframes 名替换成带前缀的哈希名，并返回映射表。
 *
 * **只改选择器 prelude**（`{` 之前的文本），声明块原样保留——这是与「全文正则」
 * 的根本区别：`url(./x.svg)`、`content: '.x'`、`margin: .25em`、`0.5px` 都在声明里，
 * 天然不会被误伤；prelude 里的 `.a.b`、`button.primary`、`.a:hover` 则逐个 `.name`
 * 都替换。`@media` 这类 at-rule 的块内仍是规则，prelude 照常改写；`@keyframes`
 * 块内只有 `from` / `to` / 百分比，不含类名。
 *
 * `@keyframes name` 与声明里的 `animation: name` 一并改写——动画名是全局的，
 * 没有 CSS Modules 原生的作用域保护；只改本文件定义过的名字，引用宿主动画保持原样。
 *
 * @param source - 源 CSS（含注释）
 * @param hash - 文件哈希
 * @returns 替换后的 CSS、类名表、keyframes 表（普通对象，便于外部 deepEqual）
 */
export function scopeCssModules(source: string, hash: string): {
  css: string;
  classes: Record<string, string>;
  keyframes: Record<string, string>;
} {
  const css = stripComments(source);
  const classes: Record<string, string> = Object.create(null);
  const keyframes: Record<string, string> = Object.create(null);
  const classFor = (local: string): string => {
    if (classes[local] === undefined) classes[local] = `${CLASS_PREFIX}-${local}_${hash}`;
    return classes[local];
  };

  // 第一遍：收集 @keyframes 名（animation 引用要在改写 prelude 之前知道映射）
  for (const match of css.matchAll(/@keyframes\s+([A-Za-z_][\w-]*)/g)) {
    const name = match[1];
    if (name !== undefined && keyframes[name] === undefined) {
      keyframes[name] = `${CLASS_PREFIX}-kf-${name}_${hash}`;
    }
  }

  // 第二遍：按 `{` / `}` 切分。inDeclarations 栈记录每一层 `{` 进入的是
  // 「声明块」（规则体，里面的 .name 是值）还是「规则块」（@media 等，里面还是规则）
  const out: string[] = [];
  const inDeclarations: boolean[] = [];
  for (const token of css.split(/(?=[{}])|(?<=[{}])/)) {
    if (token === '{') {
      const prelude = out[out.length - 1] ?? '';
      inDeclarations.push(!NESTING_AT_RULE.test(prelude.trimStart()));
      out.push(token);
      continue;
    }
    if (token === '}') {
      inDeclarations.pop();
      out.push(token);
      continue;
    }
    if (inDeclarations.includes(true)) {
      // 声明体内：只改 animation / animation-name 的**取值**里的动画名。
      // 取值可能有多段（`200ms fade`、`fade, pulse`），所以对整段值逐个标识符
      // 与已知 keyframes 名比对，而不是只匹配第一个 token——否则名字不在首位的
      // 引用不会被改写，而 @keyframes 定义已被哈希，动画会静默失效。
      out.push(token.replace(/(animation(?:-name)?\s*:\s*)([^;}]*)/g, (_m, head: string, value: string) => {
        const scopedValue = value.replace(/[A-Za-z_][\w-]*/g, (name: string) => keyframes[name] ?? name);
        return `${head}${scopedValue}`;
      }));
      continue;
    }
    // 规则层 prelude：@keyframes 名 + 所有 .name
    let prelude = token.replace(/@keyframes\s+([A-Za-z_][\w-]*)/g, (m, name: string) => {
      const scoped = keyframes[name];
      return scoped === undefined ? m : `@keyframes ${scoped}`;
    });
    prelude = prelude.replace(/\.([A-Za-z_][\w-]*)/g, (_m, local: string) => `.${classFor(local)}`);
    out.push(prelude);
  }
  return { css: out.join(''), classes: { ...classes }, keyframes: { ...keyframes } };
}

/**
 * 递归列出目录下全部 .module.css 的绝对路径（统一正斜杠）。
 *
 * @param dir - 扫描根目录
 * @returns 文件路径列表
 */
function listModuleCss(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name).replaceAll('\\', '/');
    if (entry.isDirectory()) out.push(...listModuleCss(full));
    else if (MODULE_CSS_FILTER.test(entry.name)) out.push(full);
  }
  return out.sort();
}

/**
 * 扫描并编译目录下全部 module.css。
 *
 * @param sourceRoot - 浏览器半源码目录（fileId 与哈希都相对它推导，与 cwd 无关）
 * @returns 编译结果表
 */
export function collectStylesheets(sourceRoot: string): CssModuleTable {
  const root = resolve(sourceRoot).replaceAll('\\', '/');
  const table: CssModuleTable = new Map();
  for (const abs of listModuleCss(root)) {
    const fileId = relative(root, abs).replaceAll('\\', '/');
    const hash = createHash('sha1').update(fileId).digest('hex').slice(0, HASH_LENGTH);
    const { css, classes, keyframes } = scopeCssModules(readFileSync(abs, 'utf8'), hash);
    table.set(abs, { fileId, classes, keyframes, css });
  }
  return table;
}

/**
 * 汇总全部编译后的 CSS 文本（按 fileId 排序，与文件系统遍历顺序无关）。
 *
 * 不按「是否被 import」过滤：按 import 过滤需要两遍构建（先跑一遍才知道谁被引用），
 * 而扫描根下都是本插件自己的样式。代价是未被引用的 module.css 也会进产物——
 * 所以删组件时要连带删它的 module.css（build-plugin 的 assertStylesInBundle
 * 反向盯着「该进的必须进」，这条盯着「不该留的别留」靠人工）。
 *
 * @param table - collectStylesheets 的产物
 * @returns 可直接塞进 <style> 的 CSS 文本
 */
export function aggregateCss(table: CssModuleTable): string {
  return [...table.values()]
    .sort((a, b) => Number(a.fileId > b.fileId) - Number(a.fileId < b.fileId))
    .map((entry) => `/* ${entry.fileId} */\n${entry.css}`)
    .join('\n');
}

/**
 * 构造 CSS Modules 插件：onResolve 解析成绝对路径作为模块身份，onLoad 取类名表。
 *
 * 模块身份必须是绝对路径而不是 import 写法：esbuild 按 (namespace, path) 去重，
 * 两个目录下各自 `import './index.module.css'` 若按写法会被合并成一个模块。
 *
 * @param table - 由 {@link collectStylesheets} 产出的编译结果表
 * @returns esbuild 插件
 */
export function cssModulesPlugin(table: CssModuleTable): Plugin {
  return {
    name: 'dre-css-modules',
    setup(build: PluginBuild): void {
      build.onResolve({ filter: MODULE_CSS_FILTER }, (args) => {
        const abs = resolve(args.resolveDir, args.path).replaceAll('\\', '/');
        return { path: abs, namespace: NAMESPACE };
      });
      build.onLoad({ filter: /.*/, namespace: NAMESPACE }, (args) => {
        const compiled = table.get(args.path);
        if (compiled === undefined) {
          throw new Error(`css-modules：${args.path} 不在编译结果表里——它是否位于 collectStylesheets 的扫描目录之外？`);
        }
        return {
          contents: `export default ${JSON.stringify(compiled.classes)};`,
          loader: 'js',
        };
      });
    },
  };
}
