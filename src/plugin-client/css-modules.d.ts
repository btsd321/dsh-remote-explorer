/**
 * @file CSS Modules 类型声明
 * @description 让 tsc 认识 `import css from './x.module.css'`：构建期由
 *              scripts/css-modules.ts 把每个 module.css 编译成
 *              `export default { 原始类名: 哈希类名 }`，这里的类型与之对齐。
 *              与 zhu1090093659/dsh-web 的 dsh-ssh 同一份声明。
 */

declare module '*.module.css' {
  /** 原始类名 → 带 dre- 前缀的哈希类名。值类型含 undefined：拼错类名时 cx 与 JSX 能报出来 */
  const classes: Record<string, string | undefined>;
  export default classes;
}
