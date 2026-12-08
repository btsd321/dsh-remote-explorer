/**
 * @file 插件构建脚本
 * @description esbuild 双入口，产出 dsh 插件形态需要的两个文件：
 *              - lib/index.js  宿主半（ESM/Node）——dsh loader 纯 ESM import
 *                加载；对 @deepseek-ai/* peer 的裸导入必须保持 ESM import 形态，
 *                才能经 profile 的安装回退链接（$DSH_HOME/profiles/node_modules）
 *                解析到宿主的同一份实例。实测 CJS 产物 require() ESM-only 的
 *                dsh-tools 会直接崩（ERR_INTERNAL_ASSERTION），不能走那条路
 *              - lib/client.js 浏览器半（CJS/browser）——外层包成
 *                window.__ModuleLoader__.load({ id: <包名>, factory }) 注册壳
 *
 * 与「仓库无构建步骤」的关系：开发流程仍然 tsx 直跑 .ts（CLI 形态零变化），
 * 本脚本只服务插件分发——dsh 宿主经纯 ESM import 加载插件，不走 tsx，所以
 * 插件入口必须是构建产物。产物落 lib/（已 gitignore），随 npm files 发布。
 *
 * 宿主半 ESM 与 ssh2 惰性 require 的矛盾用 createRequire banner 化解：
 * esbuild 的 __require 垫片在 typeof require !== 'undefined' 时直接用它，
 * banner 注入的真实 require 让 require('net')/require('cpu-features') 照常工作。
 * （scripts/package.ts 仍选 CJS——它独立运行，没有 loader/peer 解析问题。）
 *
 * 用法：
 *   pnpm exec tsx scripts/build-plugin.ts [--minify]
 */

import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { build } from 'esbuild';
import { bold, cyan, dim, green, println, ProgressReporter, red } from '../src/cli/output.js';
import { HANDOFF_PKG_NAME } from '../src/handoff/protocol.js';
import { aggregateCss, collectStylesheets, cssModulesPlugin, type CssModuleTable } from './css-modules.js';
import { toErrorMessage } from '../src/util/errors.js';

/** 仓库根目录（脚本在 scripts/ 下，上一级即根） */
const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** 插件构建产物目录（已 gitignore，随 npm files 发布） */
const LIB_DIR = join(REPO_ROOT, 'lib');

/**
 * 宿主半 external：@deepseek-ai/* 全部走宿主实例。
 *
 * cordis 单实例是硬约束（插件与宿主必须共享同一个服务注册表）；dsh 服务包
 * 经 profile 的安装回退链接（$DSH_HOME/profiles/node_modules）解析到 dsh
 * 安装树的同一份。ssh2 的可选原生件 cpu-features/nan 与 package.ts 同理
 * external，缺件回落纯 JS。schemastery 是 dependencies（对齐参考插件的
 * 做法），pnpm 会装进 profile，external 后运行时从那里解析。
 */
const HOST_EXTERNAL = ['@deepseek-ai/*', 'cpu-features', 'nan'];

/**
 * 宿主半 banner：给 ESM 产物补齐 CJS 环境三件套（require/__filename/__dirname）。
 *
 * ssh2 等被内联的 CJS 依赖里有惰性 require('net')/require('cpu-features')
 * 与 __dirname 引用（crypto.js 定位内置资源）——esbuild 的 __require 垫片在
 * ESM 输出下优先使用作用域里的 require，__dirname 则完全是自由变量；
 * banner 注入的三个绑定让它们照常工作（实测缺 __dirname 会在 ssh2 初始化时崩）。
 */
const HOST_BANNER = [
  "import { createRequire as __dshRemoteCreateRequire } from 'node:module';",
  "import { fileURLToPath as __dshRemoteFileURLToPath } from 'node:url';",
  "import { dirname as __dshRemoteDirname } from 'node:path';",
  'const require = __dshRemoteCreateRequire(import.meta.url);',
  'const __filename = __dshRemoteFileURLToPath(import.meta.url);',
  'const __dirname = __dshRemoteDirname(__filename);',
].join('\n');

/** 构建选项 */
export interface BuildPluginOptions {
  /** 是否压缩产物（默认否——dev 沙箱与冒烟判读都依赖可读产物） */
  minify?: boolean;
  /** 内联非宿主依赖，供离线专用插件包使用 */
  offline?: boolean;
  /** 分发专用隔离输出目录，仅允许仓库 dist 下，避免与普通构建互相覆盖 */
  outputDirectory?: string;
}

/**
 * 构建插件双入口。
 *
 * @param options - 构建选项
 * @throws Error esbuild 失败
 */
export async function buildPlugin(options: BuildPluginOptions = {}): Promise<void> {
  const libDirectory = options.outputDirectory ? resolve(options.outputDirectory) : LIB_DIR;
  if (libDirectory !== LIB_DIR && !libDirectory.startsWith(`${join(REPO_ROOT, 'dist')}${sep}`)) {
    throw new Error(`构建输出必须是 lib 或仓库 dist 内目录：${libDirectory}`);
  }
  const pkg = JSON.parse(readFileSync(join(REPO_ROOT, 'package.json'), 'utf8')) as {
    name: string;
    version: string;
    peerDependencies: Record<string, string>;
  };
  const hostExternal = options.offline
    ? [...Object.keys(pkg.peerDependencies), 'cpu-features', 'nan']
    : HOST_EXTERNAL;
  const emptyNativeModules = {
    name: 'empty-native-modules',
    setup(pluginBuild: import('esbuild').PluginBuild): void {
      // `.node` 原生件一律替成空模块。不能只靠 `loader: { '.node': 'empty' }`——
      // 它仅在文件**存在**时生效；没装原生构建工具链的机器上 ssh2 的
      // `require('./build/Release/sshcrypto.node')` 解析不到，esbuild 会退化成
      // `__require(...)` 原样留在产物里，于是同一个 bundle 在不同机器上产出
      // 不一样的内容。空模块让 ssh2 的 try/catch 稳定回落纯 JS
      pluginBuild.onResolve({ filter: /\.node$/ }, args => ({ path: args.path, namespace: 'empty-native' }));
      pluginBuild.onLoad({ filter: /.*/, namespace: 'empty-native' }, () => ({ contents: '', loader: 'js' }));
    },
  };
  rmSync(libDirectory, { recursive: true, force: true });
  mkdirSync(libDirectory, { recursive: true });

  // 版本号构建期注入（ping 路由回报用），避免运行时读 package.json 的路径耦合
  const define = { __PLUGIN_VERSION__: JSON.stringify(pkg.version) };
  const minify = options.minify === true;

  // 0. handoff 双入口先构建：产物文本随后经 define 内联进宿主半（单文件
  //    分发形态运行期没有相邻 lib/ 可读，见 src/handoff/payload.ts）
  await build({
    entryPoints: [join(REPO_ROOT, 'src', 'handoff', 'host.ts')],
    outfile: join(libDirectory, 'handoff-host.js'),
    format: 'esm',
    platform: 'node',
    target: 'node20',
    bundle: true,
    external: hostExternal,
    // ssh2 可选原生件（sshcrypto.node）：单文件 bundle 带不走它，
    // 空模块让 require 拿到空壳，ssh2 的 try/catch 自然回落纯 JS
    // （与 package.ts 对 cpu-features 的 external 同一哲学）
    loader: { '.node': 'empty' },
    plugins: [emptyNativeModules],
    define,
    minify,
  });
  await build({
    entryPoints: [join(REPO_ROOT, 'src', 'handoff', 'client.tsx')],
    outfile: join(libDirectory, 'handoff-client.js'),
    format: 'cjs',
    platform: 'browser',
    target: 'es2020',
    bundle: true,
    external: ['react'],
    jsx: 'transform',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    define,
    minify,
    // 注册壳 id 是合成包名（不是本包名）：graph 行以它键控，check-plugin 盯守
    banner: {
      js: `window.__ModuleLoader__.load({ id: ${JSON.stringify(HANDOFF_PKG_NAME)}, factory: (require) => { `
        + 'var module = { exports: {} }; var exports = module.exports;',
    },
    footer: { js: 'return module.exports; } });' },
  });
  const handoffDefine = {
    ...define,
    __HANDOFF_HOST_SRC__: JSON.stringify(readFileSync(join(libDirectory, 'handoff-host.js'), 'utf8')),
    __HANDOFF_CLIENT_SRC__: JSON.stringify(readFileSync(join(libDirectory, 'handoff-client.js'), 'utf8')),
  };

  // 1. 宿主半 → lib/index.js（ESM，理由见文件头：peer 裸导入必须走 ESM
  //    解析链才能命中 profile 的安装回退链接；CJS require(esm) 实测会崩）
  await build({
    entryPoints: [join(REPO_ROOT, 'src', 'plugin', 'index.ts')],
    outfile: join(libDirectory, 'index.js'),
    format: 'esm',
    platform: 'node',
    target: 'node20',
    bundle: true,
    external: hostExternal,
    banner: { js: HOST_BANNER },
    // 同 handoff 宿主半：宿主半 bundle 了 ssh2，须把 .node 原生件替成空模块
    // （插件拦截，与原生件是否存在无关，产物因此与编译机无关）
    loader: { '.node': 'empty' },
    plugins: [emptyNativeModules],
    // handoff 产物文本随宿主半内联（引导期写进远端会话 profile）
    define: handoffDefine,
    minify,
  });

  // 2. 浏览器半 → lib/client.js（classic script，外层包 factory 注册壳）
  //    banner/footer 手工声明 module/exports：esbuild 的 CJS 产物末尾
  //    `module.exports = __toCommonJS(...)` 整体重赋值，footer 返回它即为
  //    factory 的返回值（含 name/inject/apply）。
  //    样式：collectStylesheets 先把全部 module.css 编译成「类名表 + CSS 文本」，
  //    CSS 文本经 define 注入成 __DRE_CSS__，由 ui/style-host.tsx 以单例 <style>
  //    装进 document.head——不依赖宿主 meta.stylesheets（那是 0.2.3-alpha.1 才有
  //    的机制，0.2.2-rc.x 会静默丢弃）
  const stylesheets = collectStylesheets(join(REPO_ROOT, 'src', 'plugin-client'));
  const clientBanner = `window.__ModuleLoader__.load({ id: ${JSON.stringify(pkg.name)}, factory: (require) => { `
    + 'var module = { exports: {} }; var exports = module.exports;';
  await build({
    entryPoints: [join(REPO_ROOT, 'src', 'plugin-client', 'index.tsx')],
    outfile: join(libDirectory, 'client.js'),
    format: 'cjs',
    platform: 'browser',
    target: 'es2020',
    bundle: true,
    // react 由 __ModuleLoader__ factory 的同步 require 命中模块表——dsh 0.2.3 起
    // 由 @deepseek-ai/dsh-client-ui-react row 提供 React 19.3（0.2.2 及之前由外壳
    // 种子提供 18.x）。本插件不用 19-only API，两级运行时都能跑；external 必须
    // 保留，inline 会造成双 React 实例
    external: ['react'],
    // classic JSX transform：产物只做 React.createElement 调用，不依赖自动 runtime
    jsx: 'transform',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    // CSS Modules：源码 import x.module.css → 类名表（见 scripts/css-modules.ts）
    plugins: [cssModulesPlugin(stylesheets)],
    define: { ...define, __DRE_CSS__: JSON.stringify(aggregateCss(stylesheets)) },
    minify,
    banner: { js: clientBanner },
    footer: { js: 'return module.exports; } });' },
  });
  assertStylesInBundle(join(libDirectory, 'client.js'), stylesheets);

  // 两个浏览器半产物同一条 React 边界，都要断言（handoff 在远端会话里跑，
  // 漂移只会在远端暴露，本地沙箱看不到）
  for (const bundle of ['client.js', 'handoff-client.js']) {
    assertReactExternal(join(libDirectory, bundle));
  }
}

/**
 * 断言每个 module.css 都进了浏览器半产物。
 *
 * 样式全靠一个 define 常量（`__DRE_CSS__`）承载：StyleHost 若被 tree-shake 掉、
 * define 键名被改、或扫描根不再匹配，构建照样成功，但发布出去的 client.js 一条
 * CSS 都没有——运行时表现正是「只有文本和边框线」这种只在真实安装里才发现的
 * 静默缺陷。这里按 fileId 逐条核对产物里的 `/* fileId *&#47;` 标记（aggregateCss
 * 为每个文件写一行），missing 就构建失败。
 *
 * @param clientBundlePath - lib/client.js 路径
 * @param table - collectStylesheets 的产物
 * @throws Error 有样式没进产物
 */
function assertStylesInBundle(clientBundlePath: string, table: CssModuleTable): void {
  if (table.size === 0) {
    throw new Error('没有扫描到任何 module.css——扫描根失效或样式文件被移走，会以无样式形态发布');
  }
  const code = readFileSync(clientBundlePath, 'utf8');
  const missing = [...table.values()]
    .map(entry => entry.fileId)
    .filter(fileId => !code.includes(`/* ${fileId} */`));
  if (missing.length > 0) {
    throw new Error(`以下样式没进 client.js（__DRE_CSS__ 注入失效，会以无样式形态发布）：${missing.join('、')}`);
  }
  if (!code.includes('data-dre-styles')) {
    throw new Error('client.js 里没有 data-dre-styles 标记——StyleHost 可能被 tree-shake 掉了');
  }
}

/**
 * 断言浏览器半产物的 React 边界没被破坏。
 *
 * react 必须经模块表由宿主提供（external）：产物里要有 `require("react")`，
 * 且不得出现 react-dom / react/jsx-runtime——前者不在模块表里会直接 require 失败；
 * 后者是切到 automatic JSX runtime 的信号。注意 jsx-runtime 是**子路径**
 * （`react/jsx-runtime`），不是 `react-jsx-runtime`；而且 esbuild 的
 * `external: ['react']` 不匹配子路径，真漂移时 jsx-runtime 会被**内联**而不是
 * 以 require 形式出现——所以还要断言 classic transform 的签名 `React.createElement`
 * 仍在，单靠 require 字面量查不出来。
 *
 * @param clientBundlePath - 浏览器半 bundle 路径（lib/client.js 或 lib/handoff-client.js）
 * @throws Error 边界被破坏
 */
function assertReactExternal(clientBundlePath: string): void {
  const code = readFileSync(clientBundlePath, 'utf8');
  if (!code.includes('require("react")')) {
    throw new Error(`${clientBundlePath} 里没有 require("react")——external 配置丢失，react 被内联进 bundle 会造成双实例`);
  }
  if (/require\("(?:react-dom|react\/jsx-(?:dev-)?runtime)/.test(code)) {
    throw new Error(`${clientBundlePath} 引用了 react-dom / react/jsx-runtime——这两个不在模块表里，运行时会 require 失败`);
  }
  if (!code.includes('.createElement(')) {
    throw new Error(`${clientBundlePath} 里没有 React.createElement 调用——JSX 可能已切到 automatic runtime，内联了第二份 jsx-runtime`);
  }
}

/**
 * 脚本入口：解析参数 → 构建 → 汇总。
 *
 * @returns 进程退出码
 */
async function main(): Promise<number> {
  const libDirectory = LIB_DIR;
  const { values } = parseArgs({
    options: {
      minify: { type: 'boolean', default: false },
    },
    strict: true,
  });

  println(bold('构建 dsh 插件（宿主半 + 浏览器半）'));
  const progress = new ProgressReporter();
  try {
    progress.start('esbuild 双入口打包');
    await buildPlugin({ minify: values.minify === true });
    const hostSize = statSync(join(libDirectory, 'index.js')).size;
    const clientSize = existsSync(join(libDirectory, 'client.js'))
      ? statSync(join(libDirectory, 'client.js')).size
      : 0;
    const handoffHostSize = existsSync(join(libDirectory, 'handoff-host.js'))
      ? statSync(join(libDirectory, 'handoff-host.js')).size
      : 0;
    const handoffClientSize = existsSync(join(libDirectory, 'handoff-client.js'))
      ? statSync(join(libDirectory, 'handoff-client.js')).size
      : 0;
    progress.done(`index.js ${(hostSize / 1000).toFixed(0)} KB，client.js ${(clientSize / 1000).toFixed(0)} KB，`
      + `handoff ${(handoffHostSize + handoffClientSize) / 1000 | 0} KB`);
  } catch (error) {
    progress.fail('失败');
    println(red(`构建失败：${toErrorMessage(error)}`));
    return 1;
  }
  println(green(`完成：产物在 ${cyan(LIB_DIR)}`));
  println(dim('lib/ 已 gitignore，只随 npm files 发布；开发流程仍 tsx 直跑源码'));
  return 0;
}

// 直接运行时执行 main；被 dev-plugin.ts import 时只导出 buildPlugin
if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = await main();
}
