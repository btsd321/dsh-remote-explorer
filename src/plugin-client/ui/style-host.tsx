/**
 * @file 样式宿主
 * @description 把构建期汇总的 CSS（`__DRE_CSS__`，见 scripts/css-modules.ts）
 *              安装为一个 `<style>`，并在最后一个消费者卸载时移除。
 *
 * 为什么不用宿主的 meta.stylesheets：那是 dsh **0.2.3-alpha.1** 才有的机制
 *              （0.2.2-rc.x 的 ui-renderer 没有 DocumentStyles）。旧宿主会静默丢弃
 *              整个 meta，表现为「类名都对、DOM 结构都对，但一条样式都没装」——
 *              线上实测就是「只有文本和边框线」。
 *
 * 为什么是单例 + head 注入，而不是每个挂载点渲染一个 React `<style>`：
 *              页面根与交接意图横幅可能同时在挂，各自渲染会插入两份完全相同的
 *              样式表（React 不去重）；而 `<style>` 的内容只在首帧需要，用
 *              refcount 管理生命周期比让每个挂载点各持一份更明确。
 *              仅操作 `document.head`，不碰 `document.body`；卸载时同步移除，
 *              与 dsh「注册即 effect、卸载要清理」的约定一致。
 */

import * as React from 'react';

/** 构建期注入的汇总 CSS（scripts/build-plugin.ts 的 define） */
declare const __DRE_CSS__: string;

/** 当前挂载的消费者数量 */
let consumers = 0;

/** 共享的 style 元素（首个消费者创建，最后一个移除） */
let installed: HTMLStyleElement | undefined;

/**
 * 安装/卸载共享样式表。
 *
 * @returns 始终 null——本组件不产出 DOM 节点，只挂生命周期
 */
export function StyleHost(): null {
  React.useEffect(() => {
    consumers += 1;
    if (installed === undefined) {
      const element = document.createElement('style');
      element.setAttribute('data-dre-styles', '');
      // textContent 而非 innerHTML：CSS 里的 `</style>`、反引号都按文本处理
      element.textContent = __DRE_CSS__;
      document.head.appendChild(element);
      installed = element;
    }
    return () => {
      consumers -= 1;
      if (consumers === 0 && installed !== undefined) {
        installed.remove();
        installed = undefined;
      }
    };
  }, []);
  return null;
}
