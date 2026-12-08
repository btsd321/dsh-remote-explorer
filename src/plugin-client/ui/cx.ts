/**
 * @file className 拼接工具
 * @description 第一方 ui-primitives 用 clsx；本插件不引入依赖，这里实现同等
 *              语义的最小子集（字符串 / false / undefined 过滤）。只在浏览器半使用。
 */

/**
 * 拼接 className：过滤掉 falsy 与空串，其余用空格连接。
 *
 * @param parts - 若干类名片段
 * @returns 拼好的 className
 */
export function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter((part): part is string => typeof part === 'string' && part !== '').join(' ');
}
