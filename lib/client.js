window.__ModuleLoader__.load({ id: "dsh-remote-explorer", factory: (require) => { var module = { exports: {} }; var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/plugin-client/index.tsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var React26 = __toESM(require("react"), 1);

// src/plugin-client/locales.ts
var zh = {
  nav: "\u8FDC\u7A0B\u4F1A\u8BDD",
  sectionIntro: "\u7BA1\u7406 SSH \u4E0E WSL \u8FDC\u7A0B\u4F1A\u8BDD\uFF1A\u628A dsh \u88C5\u5230\u8FDC\u7A0B\u73AF\u5883\u4E0A\u8FD0\u884C\uFF0C\u672C\u673A\u53EA\u7559\u6D4F\u89C8\u5668\uFF1BLLM \u51ED\u636E\u4E0D\u79BB\u5F00\u672C\u673A\u3002",
  sshSectionIntro: "\u901A\u8FC7 SSH \u8FDE\u63A5\u8FDC\u7A0B\u4E3B\u673A\uFF0C\u628A dsh \u88C5\u5230\u8FDC\u7AEF\u8FD0\u884C\uFF1B\u4F1A\u8BDD\u7EF4\u6301\u5728\u672C dsh \u8FDB\u7A0B\u91CC\u2014\u2014\u9000\u51FA dsh \u4F1A\u6309\u914D\u7F6E\u65AD\u5F00\u6216\u4FDD\u7559\u8FDC\u7AEF\u3002",
  wslSectionIntro: "\u901A\u8FC7 WSL\uFF08Windows Subsystem for Linux\uFF09\u8FDE\u63A5\u672C\u5730 Linux \u53D1\u884C\u7248\uFF0C\u628A dsh \u88C5\u5230\u53D1\u884C\u7248\u5185\u8FD0\u884C\uFF1B\u65E0\u9700 SSH \u914D\u7F6E\u3002",
  menuSsh: "SSH \u4F1A\u8BDD",
  menuWsl: "WSL \u4F1A\u8BDD",
  host: "\u4E3B\u673A",
  hostPlaceholder: "ssh config \u522B\u540D\uFF0C\u6216 user@host[:port]",
  hostHelper: "\u652F\u6301 ssh config \u522B\u540D\uFF0C\u6216\u76F4\u63A5\u8F93\u5165 user@host[:port]",
  refreshHosts: "\u5237\u65B0\u4E3B\u673A\u5217\u8868",
  hostPickerNoMatch: "\u6CA1\u6709\u5339\u914D\u7684\u4E3B\u673A\uFF08\u4E5F\u53EF\u76F4\u586B user@host[:port]\uFF09",
  hostDisconnectExternal: "\u8BE5\u4E3B\u673A\u7684\u4F1A\u8BDD\u7531\u5176\u4ED6\u672C\u673A\u8FDB\u7A0B\u7EF4\u6301\uFF0C\u8BF7\u5728\u5BF9\u5E94\u8FDB\u7A0B\u6216 CLI \u4E2D\u65AD\u5F00",
  cwd: "\u8FDC\u7AEF\u76EE\u5F55",
  cwdPlaceholder: "/home/you/project",
  cwdHelper: "\u7559\u7A7A\u4F7F\u7528\u8FDC\u7AEF\u5BB6\u76EE\u5F55",
  advanced: "\u9AD8\u7EA7\u9009\u9879",
  localPort: "\u672C\u673A\u7AEF\u53E3\uFF080 = \u81EA\u52A8\u5206\u914D\uFF09",
  forceRestart: "\u5F3A\u5236\u91CD\u542F\u8FDC\u7AEF dsh",
  refreshMirrors: "\u91CD\u65B0\u6D4B\u901F\u955C\u50CF\u6E90",
  nodeVersion: "Node \u7248\u672C\uFF08\u7559\u7A7A = \u9ED8\u8BA4\uFF09",
  dshVersion: "dsh \u7248\u672C\uFF08\u7559\u7A7A = \u9ED8\u8BA4\uFF09",
  privateKey: "\u79C1\u94A5\u8DEF\u5F84\uFF08\u7559\u7A7A = \u7528 ssh config\uFF09",
  localResourceDownload: "\u672C\u5730\u8D44\u6E90\u4E0B\u8F7D\uFF08\u8FDC\u7AEF\u65E0\u7F51\u65F6\u7ECF\u672C\u673A\u7F51\u7EDC\u4EE3\u7406\u4E0B\u8F7D\uFF09",
  localResourceDownloadAuto: "auto\uFF08\u5148\u63A2\u6D4B\u8FDC\u7AEF\u7F51\u7EDC\uFF0C\u4E0D\u53EF\u8FBE\u624D\u8D70\u672C\u673A\u4EE3\u7406\uFF09",
  localResourceDownloadAlways: "always\uFF08\u59CB\u7EC8\u8D70\u672C\u673A\u4EE3\u7406\uFF09",
  localResourceDownloadOff: "off\uFF08\u8FDC\u7AEF\u76F4\u8FDE\u4E0B\u8F7D\uFF09",
  deploymentMode: "\u8FD0\u884C\u73AF\u5883\u90E8\u7F72\u65B9\u5F0F",
  deploymentModeAuto: "auto\uFF08\u81EA\u52A8\u5B89\u88C5 Node \u4E0E dsh\uFF09",
  deploymentModeExisting: "existing\uFF08\u73B0\u6709 Node + \u5185\u7F51 npm \u6E90\uFF09",
  deploymentModeOffline: "offline\uFF08\u4E25\u683C\u79BB\u7EBF\uFF0C\u4EC5\u590D\u7528\u9884\u88C5\u8FD0\u884C\u65F6\uFF09",
  existingNodePath: "\u8FDC\u7AEF Node \u8DEF\u5F84\uFF08\u7559\u7A7A = \u4ECE PATH \u63A2\u6D4B\uFF09",
  npmRegistry: "\u5185\u7F51 npm \u6E90\uFF08existing \u5FC5\u586B\uFF09",
  npmRegistryRequired: "\u300C\u73B0\u6709 Node + \u5185\u7F51 npm \u6E90\u300D\u6A21\u5F0F\u5FC5\u987B\u586B\u5199\u5185\u7F51 npm \u6E90\u5730\u5740",
  password: "SSH \u5BC6\u7801",
  passwordWarning: "\u5BC6\u7801\u4EC5\u5B58\u5BBF\u4E3B dsh \u8FDB\u7A0B\u5185\u5B58\uFF0C\u4E0D\u843D\u76D8\u3001\u4E0D\u8FDB\u65E5\u5FD7\uFF1B\u7559\u7A7A\u5219\u8981\u6C42\u4E3B\u673A\u5DF2\u914D\u7F6E IdentityFile",
  connect: "\u8FDE\u63A5",
  connecting: "\u8FDE\u63A5\u4E2D\u2026",
  connectCurrent: "\u5728\u5F53\u524D\u6807\u7B7E\u9875\u8FDE\u63A5",
  connectNew: "\u5728\u65B0\u6807\u7B7E\u9875\u8FDE\u63A5",
  enterCurrent: "\u8FDB\u5165\uFF08\u5F53\u524D\u6807\u7B7E\uFF09",
  openNew: "\u65B0\u6807\u7B7E\u6253\u5F00",
  countdown: "\u4F1A\u8BDD\u5DF2\u5C31\u7EEA\uFF0C\u5207\u5165\u8FDC\u7AEF\u7A97\u53E3\u5012\u8BA1\u65F6",
  cancelCountdown: "\u53D6\u6D88",
  connectWindow: "\u5728\u65B0\u7A97\u53E3\u8FDE\u63A5",
  openWindow: "\u65B0\u7A97\u53E3\u6253\u5F00",
  overlayLoading: "\u6B63\u5728\u6253\u5F00\u8FDC\u7A0B\u684C\u9762\u2026",
  overlayStopping: "\u6B63\u5728\u65AD\u5F00\u8FDC\u7A0B\u8FDE\u63A5\u2026",
  overlayStoppingRemote: "\u6B63\u5728\u505C\u6B62\u8FDC\u7AEF dsh\u2026",
  overlayLeaseFailed: "\u6253\u5F00\u8FDC\u7A0B\u684C\u9762\u5931\u8D25",
  overlayReturnHint: "\u6309 Esc \u8FD4\u56DE\u7BA1\u7406\u9875",
  overlayBootStalled: "\u8FDC\u7A0B\u754C\u9762\u672A\u80FD\u6B63\u5E38\u6E32\u67D3\uFF08\u53EF\u80FD\u662F\u7F51\u7EDC\u6296\u52A8\u5BFC\u81F4\u9996\u5C4F\u8D44\u6E90\u4E0B\u8F7D\u4E2D\u65AD\uFF09\u3002\u8BF7\u70B9\u51FB\u91CD\u8BD5\u3002",
  intentDisconnect: "\u8FDC\u7AEF\u7A97\u53E3\u8BF7\u6C42\u5173\u95ED\u6B64\u8FDC\u7A0B\u8FDE\u63A5\uFF08\u672C\u673A\u96A7\u9053\u4E0E\u4F1A\u8BDD\u767B\u8BB0\u5C06\u89E3\u9664\uFF0C\u8FDC\u7AEF dsh \u4FDD\u7559\uFF09",
  intentStop: "\u8FDC\u7AEF\u7A97\u53E3\u8BF7\u6C42\u505C\u6B62\u8FDC\u7AEF dsh \u5E76\u5173\u95ED\u6B64\u8FDC\u7A0B\u8FDE\u63A5",
  intentExecute: "\u6267\u884C",
  intentCancel: "\u53D6\u6D88",
  sessions: "\u4F1A\u8BDD",
  noSessions: "\u5F53\u524D\u6CA1\u6709\u4F1A\u8BDD",
  disconnect: "\u65AD\u5F00",
  stopRemote: "\u540C\u65F6\u505C\u6B62\u8FDC\u7AEF dsh",
  open: "\u6253\u5F00",
  external: "\u5916\u90E8\uFF08\u5176\u4ED6\u672C\u673A\u8FDB\u7A0B\u7EF4\u6301\uFF0C\u53EA\u8BFB\uFF1B\u7BA1\u7406\u8BF7\u7528\u5BF9\u5E94\u8FDB\u7A0B\u6216 CLI\uFF09",
  stateIdle: "\u672A\u5F00\u59CB",
  stateConnecting: "\u8FDE\u63A5\u4E2D",
  stateConnected: "\u5DF2\u8FDE\u63A5",
  stateHeartbeatMissed: "\u5FC3\u8DF3\u4E22\u5931",
  stateReconnecting: "\u91CD\u8FDE\u4E2D",
  stateReconnectFailed: "\u91CD\u8FDE\u5931\u8D25",
  stateReconnectExhausted: "\u91CD\u8FDE\u6B21\u6570\u7528\u5C3D",
  stateDisconnected: "\u5DF2\u65AD\u5F00",
  log: "\u8FDB\u5EA6\u65E5\u5FD7",
  logEmpty: "\u9009\u62E9\u4E00\u4E2A\u4F1A\u8BDD\u67E5\u770B\u65E5\u5FD7",
  logPending: "\u6682\u65E0\u65E5\u5FD7",
  logKindInfo: "\u4FE1\u606F",
  logKindState: "\u72B6\u6001",
  logKindWarn: "\u8B66\u544A",
  logKindError: "\u9519\u8BEF",
  connectError: "\u8FDE\u63A5\u5931\u8D25",
  loadError: "\u52A0\u8F7D\u5931\u8D25",
  retry: "\u91CD\u8BD5",
  missingKeys: "\u672C\u673A\u7F3A\u5C11\u7684 LLM key \u73AF\u5883\u53D8\u91CF",
  externalShort: "\u5916\u90E8",
  advancedJump: "\u8DF3\u677F\u673A",
  advancedEnv: "\u73AF\u5883\u53D8\u91CF",
  advancedProxy: "\u4EE3\u7406",
  dlgSave: "\u4FDD\u5B58",
  dlgSaving: "\u4FDD\u5B58\u4E2D\u2026",
  dlgCancel: "\u53D6\u6D88",
  dlgClose: "\u5173\u95ED",
  dlgLoading: "\u52A0\u8F7D\u4E2D\u2026",
  dlgLoadError: "\u52A0\u8F7D\u5931\u8D25\uFF1A",
  dlgSaveError: "\u4FDD\u5B58\u5931\u8D25\uFF1A",
  envDialogTitle: "\u73AF\u5883\u53D8\u91CF",
  envDialogHint: "\u5168\u5C40\u4FDD\u5B58\uFF08\u8BB0\u4F4F\u4E0A\u4E00\u6B21\u8F93\u5165\uFF0C\u6362\u4E3B\u673A\u6CBF\u7528\u540C\u4E00\u4EFD\uFF09\uFF0C\u4EC5\u5B58\u5BBF\u4E3B\u4FA7 ~/.dsh/remote-advanced.json\uFF1B\u8FDE\u63A5\u65F6\u6CE8\u5165\u8FDC\u7AEF dsh \u8FDB\u7A0B",
  envDialogDomainHint: "\u914D\u7F6E\u6309\u8FDE\u63A5\u5F62\u6001\uFF08SSH / WSL\uFF09\u5206\u5F00\u4FDD\u5B58\uFF0C\u4E92\u4E0D\u5F71\u54CD\uFF1B\u6B64\u5904\u7F16\u8F91\u7684\u662F\u5F53\u524D\u8868\u5355\u5BF9\u5E94\u5F62\u6001\u7684\u914D\u7F6E",
  envDialogApplyHint: "\u4FDD\u5B58\u540E\u4E0B\u4E00\u6B21\u8FDE\u63A5\u65F6\u751F\u6548\uFF1B\u5DF2\u8FD0\u884C\u7684\u4F1A\u8BDD\u9700\u65AD\u5F00\uFF08\u52FE\u9009\u300C\u540C\u65F6\u505C\u6B62\u8FDC\u7AEF dsh\u300D\uFF09\u540E\u91CD\u8FDE\u624D\u4F1A\u6CE8\u5165",
  envKey: "\u53D8\u91CF\u540D",
  envValue: "\u503C",
  envAddRow: "\u6DFB\u52A0\u4E00\u884C",
  envRemoveRow: "\u5220\u9664\u6B64\u884C",
  envSkipHint: "\u672A\u586B\u53D8\u91CF\u540D\u7684\u7A7A\u884C\u4FDD\u5B58\u65F6\u81EA\u52A8\u5FFD\u7565",
  envInvalidKey: "\u53D8\u91CF\u540D\u975E\u6CD5\uFF08\u4EC5\u5B57\u6BCD/\u6570\u5B57/\u4E0B\u5212\u7EBF\uFF0C\u9996\u5B57\u7B26\u4E0D\u80FD\u662F\u6570\u5B57\uFF09\uFF1A",
  envReservedKey: "\u4FDD\u7559\u952E\u4E0D\u53EF\u914D\u7F6E\uFF08\u7531\u5DE5\u5177\u81EA\u8EAB\u7BA1\u7406\uFF09\uFF1A",
  envDuplicateKey: "\u53D8\u91CF\u540D\u91CD\u590D\uFF1A",
  envInvalidValue: "\u503C\u542B\u63A7\u5236\u5B57\u7B26\uFF1A",
  proxyDialogTitle: "\u4EE3\u7406",
  proxyDialogHint: "\u8FDC\u7A0B dsh \u8D70 HTTP(S) \u7684\u51FA\u7AD9\u4EE3\u7406\uFF08\u5982\u5B89\u88C5 GitHub \u63D2\u4EF6\uFF09\uFF1B\u5168\u5C40\u4FDD\u5B58\uFF0C\u6362\u4E3B\u673A\u6CBF\u7528\u540C\u4E00\u4EFD\u3002\u7559\u7A7A\u4FDD\u5B58 = \u6E05\u9664",
  proxyDialogApplyHint: "\u8FDE\u63A5\u65F6\u5C55\u5F00\u4E3A http_proxy/https_proxy/no_proxy \u7B49\u516B\u4E2A\u73AF\u5883\u53D8\u91CF\u6CE8\u5165\u8FDC\u7AEF\uFF1B\u5DF2\u8FD0\u884C\u7684\u4F1A\u8BDD\u9700\u65AD\u5F00\u91CD\u8FDE\u624D\u4F1A\u6CE8\u5165",
  proxyPlaceholder: "http://127.0.0.1:18890\uFF08SSH \u53CD\u5411\u96A7\u9053\u7684\u8FDC\u7AEF\u7AEF\u53E3\uFF09",
  jumpDialogTitle: "\u8DF3\u677F\u673A",
  jumpDirectHint: "\u76F4\u8FDE\u4E3B\u673A\uFF08user@host[:port]\uFF09\u53EF\u914D\u7F6E\u8DF3\u677F\u673A\u94FE\uFF1A\u6BCF\u6761\u4E00\u4E2A ssh config \u522B\u540D\u6216 user@host[:port]\uFF0C\u6309\u5217\u8868\u987A\u5E8F\u9010\u7EA7\u8FDE\u63A5\u3002\u5168\u5C40\u4FDD\u5B58\uFF08\u8BB0\u4F4F\u4E0A\u4E00\u6B21\u8F93\u5165\uFF0C\u4EC5\u5BF9\u76F4\u8FDE\u4E3B\u673A\u751F\u6548\uFF09",
  jumpConfigHint: "\u8BE5\u4E3B\u673A\u5728 ssh config \u4E2D\u5DF2\u6709\u5B9A\u4E49\uFF0C\u8DF3\u677F\u673A\u7531 config \u7684 ProxyJump \u81EA\u52A8\u8BC6\u522B\uFF0C\u6B64\u5904\u53EA\u8BFB\u3002\u5982\u9700\u4FEE\u6539\u8BF7\u7F16\u8F91 ~/.ssh/config \u6587\u4EF6",
  jumpNoChain: "\u65E0\uFF08\u76F4\u8FDE\uFF09",
  jumpUnknownHost: "\u5148\u5728\u4E0A\u65B9\u9009\u62E9\u6216\u8F93\u5165\u4E3B\u673A",
  jumpTarget: "\u8DF3\u677F\u673A\uFF08\u522B\u540D\u6216 user@host[:port]\uFF09",
  jumpIdentity: "\u79C1\u94A5\u8DEF\u5F84\uFF08\u7559\u7A7A = \u7528 config / \u4EA4\u4E92\u8F93\u5165\uFF09",
  jumpPassword: "\u5BC6\u7801",
  jumpPasswordHint: "\u5BC6\u7801\u4E0D\u843D\u76D8\uFF1A\u4EC5\u968F\u8FDE\u63A5\u8BF7\u6C42\u5185\u5B58\u4F20\u9012\uFF0C\u6BCF\u6B21\u8FDE\u63A5\u9700\u91CD\u65B0\u8F93\u5165\uFF1B\u4F18\u5148\u7EA7\u4F4E\u4E8E\u79C1\u94A5\u8DEF\u5F84",
  jumpAddRow: "\u6DFB\u52A0\u4E00\u7EA7",
  jumpRemoveRow: "\u5220\u9664\u6B64\u7EA7",
  jumpChainSourceConfig: "\uFF08config \u8BC6\u522B\uFF09",
  jumpChainSourcePanel: "\uFF08\u9762\u677F\u914D\u7F6E\uFF09",
  wslDistro: "\u53D1\u884C\u7248",
  wslDistroPlaceholder: "\u9009\u62E9 WSL \u53D1\u884C\u7248",
  wslUser: "\u7528\u6237\u540D",
  wslUserPlaceholder: "ubuntu",
  wslUserHelper: "\u7559\u7A7A\u4F7F\u7528\u53D1\u884C\u7248\u9ED8\u8BA4\u7528\u6237",
  wslNoDistros: "\u672A\u68C0\u6D4B\u5230 WSL \u53D1\u884C\u7248",
  wslVersion: "\u7248\u672C",
  wslState: "\u72B6\u6001",
  wslStateRunning: "\u8FD0\u884C\u4E2D",
  wslStateStopped: "\u5DF2\u505C\u6B62",
  wslDefault: "\u9ED8\u8BA4",
  refreshDistros: "\u5237\u65B0\u53D1\u884C\u7248\u5217\u8868",
  wslNotInstalledTitle: "WSL \u672A\u5B89\u88C5\u6216\u65E0\u53EF\u7528\u53D1\u884C\u7248",
  wslNotInstalledHint: "\u8BF7\u5148\u5B89\u88C5 WSL \u5E76\u6DFB\u52A0 Linux \u53D1\u884C\u7248\u3002\u5728 PowerShell\uFF08\u7BA1\u7406\u5458\uFF09\u4E2D\u8FD0\u884C\uFF1Awsl --install -d Ubuntu\uFF0C\u7136\u540E\u91CD\u542F\u5E94\u7528\u518D\u8BD5\u3002"
};
var en = {
  nav: "Remote Sessions",
  sectionIntro: "Manage SSH and WSL remote sessions: installs dsh on a remote environment and serves its UI to this browser; LLM credentials never leave this machine.",
  sshSectionIntro: "Connect to a remote host via SSH and run dsh there; sessions live in this dsh process \u2014 quitting dsh disconnects or keeps the remote per config.",
  wslSectionIntro: "Connect to a local WSL (Windows Subsystem for Linux) distribution and run dsh inside it; no SSH configuration needed.",
  menuSsh: "SSH Sessions",
  menuWsl: "WSL Sessions",
  host: "Host",
  hostPlaceholder: "ssh config alias, or user@host[:port]",
  hostHelper: "Accepts an ssh config alias or user@host[:port]",
  refreshHosts: "Refresh host list",
  hostPickerNoMatch: "No matching host (you can also type user@host[:port])",
  hostDisconnectExternal: "The sessions of this host are maintained by other local processes; disconnect from that process or the CLI",
  cwd: "Remote directory",
  cwdPlaceholder: "/home/you/project",
  cwdHelper: "Empty uses the remote home directory",
  advanced: "Advanced",
  localPort: "Local port (0 = auto)",
  forceRestart: "Force-restart remote dsh",
  refreshMirrors: "Re-run mirror speed test",
  nodeVersion: "Node version (empty = default)",
  dshVersion: "dsh version (empty = default)",
  privateKey: "Private key path (empty = ssh config)",
  localResourceDownload: "Local resource download (route downloads through this machine when the remote has no network)",
  localResourceDownloadAuto: "auto (probe the remote first; proxy only when unreachable)",
  localResourceDownloadAlways: "always (always use this machine as proxy)",
  localResourceDownloadOff: "off (download from the remote directly)",
  deploymentMode: "Runtime deployment",
  deploymentModeAuto: "auto (install Node and dsh automatically)",
  deploymentModeExisting: "existing (existing Node + intranet npm registry)",
  deploymentModeOffline: "offline (strict offline, reuse preinstalled runtime only)",
  existingNodePath: "Remote Node path (empty = probe from PATH)",
  npmRegistry: "Intranet npm registry (required for existing)",
  npmRegistryRequired: "The existing Node + intranet npm registry mode requires an intranet npm registry URL",
  password: "SSH password",
  passwordWarning: "The password stays in the host dsh process memory only \u2014 never written to disk or logged; leave empty to require an IdentityFile on the host",
  connect: "Connect",
  connecting: "Connecting\u2026",
  connectCurrent: "Connect in current tab",
  connectNew: "Connect in new tab",
  enterCurrent: "Enter (current tab)",
  openNew: "Open in new tab",
  countdown: "Session ready \u2014 entering remote window in",
  cancelCountdown: "Cancel",
  connectWindow: "Connect in new window",
  openWindow: "Open in new window",
  overlayLoading: "Opening remote desktop\u2026",
  overlayStopping: "Disconnecting remote session\u2026",
  overlayStoppingRemote: "Stopping remote dsh\u2026",
  overlayLeaseFailed: "Failed to open remote desktop",
  overlayReturnHint: "Press Esc to return to the manager",
  overlayBootStalled: "The remote UI failed to render (first-screen resources may have been interrupted by network instability). Please retry.",
  intentDisconnect: "The remote window asked to close this remote connection (local tunnel and session registration go away; remote dsh stays)",
  intentStop: "The remote window asked to stop the remote dsh and close this remote connection",
  intentExecute: "Execute",
  intentCancel: "Cancel",
  sessions: "Sessions",
  noSessions: "No sessions",
  disconnect: "Disconnect",
  stopRemote: "Also stop remote dsh",
  open: "Open",
  external: "External (kept by another local process, read-only; manage it there or via the CLI)",
  stateIdle: "Idle",
  stateConnecting: "Connecting",
  stateConnected: "Connected",
  stateHeartbeatMissed: "Heartbeat missed",
  stateReconnecting: "Reconnecting",
  stateReconnectFailed: "Reconnect failed",
  stateReconnectExhausted: "Reconnect exhausted",
  stateDisconnected: "Disconnected",
  log: "Progress log",
  logEmpty: "Select a session to view its log",
  logPending: "No log entries yet",
  logKindInfo: "info",
  logKindState: "state",
  logKindWarn: "warning",
  logKindError: "error",
  connectError: "Connect failed",
  loadError: "Load failed",
  retry: "Retry",
  missingKeys: "LLM key env vars missing on this machine",
  externalShort: "External",
  advancedJump: "Jump hosts",
  advancedEnv: "Environment variables",
  advancedProxy: "Proxy",
  dlgSave: "Save",
  dlgSaving: "Saving\u2026",
  dlgCancel: "Cancel",
  dlgClose: "Close",
  dlgLoading: "Loading\u2026",
  dlgLoadError: "Load failed: ",
  dlgSaveError: "Save failed: ",
  envDialogTitle: "Environment variables",
  envDialogHint: "Saved globally (remembers your last input, shared across hosts) in the host-side ~/.dsh/remote-advanced.json only; injected into the remote dsh process when connecting",
  envDialogDomainHint: "Settings are stored per transport form (SSH / WSL) and never affect each other; this dialog edits the configuration of the form it was opened from",
  envDialogApplyHint: 'Takes effect on the next connection; running sessions must be disconnected (with "Also stop remote dsh" checked) and reconnected to pick it up',
  envKey: "Variable name",
  envValue: "Value",
  envAddRow: "Add a row",
  envRemoveRow: "Remove this row",
  envSkipHint: "Rows without a variable name are skipped on save",
  envInvalidKey: "Invalid variable name (letters/digits/underscore only, must not start with a digit): ",
  envReservedKey: "Reserved key (managed by the tool itself): ",
  envDuplicateKey: "Duplicate variable name: ",
  envInvalidValue: "Value contains control characters: ",
  proxyDialogTitle: "Proxy",
  proxyDialogHint: "Outbound HTTP(S) proxy for the remote dsh (e.g. installing GitHub plugins); saved globally, shared across hosts. Save empty to clear",
  proxyDialogApplyHint: "Expanded into eight proxy env vars (http_proxy/https_proxy/no_proxy \u2026) at connect time; running sessions must be reconnected to pick it up",
  proxyPlaceholder: "http://127.0.0.1:18890 (remote end of the SSH reverse tunnel)",
  jumpDialogTitle: "Jump hosts",
  jumpDirectHint: "Direct hosts (user@host[:port]) can configure a jump chain: one ssh config alias or user@host[:port] per row, connected in list order. Saved globally (remembers your last input; applies to direct hosts only)",
  jumpConfigHint: "This host is defined in ssh config \u2014 its jump hosts come from the config ProxyJump and are read-only here. Edit ~/.ssh/config to change them",
  jumpNoChain: "None (direct)",
  jumpUnknownHost: "Select or type a host above first",
  jumpTarget: "Jump host (alias or user@host[:port])",
  jumpIdentity: "Private key path (empty = config / interactive)",
  jumpPassword: "Password",
  jumpPasswordHint: "Passwords are never written to disk: they travel in memory with the connect request and must be re-entered each time; lower priority than the private key",
  jumpAddRow: "Add a hop",
  jumpRemoveRow: "Remove this hop",
  jumpChainSourceConfig: " (from config)",
  jumpChainSourcePanel: " (panel-configured)",
  wslDistro: "Distribution",
  wslDistroPlaceholder: "Select a WSL distribution",
  wslUser: "Username",
  wslUserPlaceholder: "ubuntu",
  wslUserHelper: "Empty uses the distribution default user",
  wslNoDistros: "No WSL distributions found",
  wslVersion: "Version",
  wslState: "State",
  wslStateRunning: "Running",
  wslStateStopped: "Stopped",
  wslDefault: "Default",
  refreshDistros: "Refresh distributions",
  wslNotInstalledTitle: "WSL not installed or no distributions available",
  wslNotInstalledHint: "Please install WSL and add a Linux distribution. Run in PowerShell (Admin): wsl --install -d Ubuntu, then restart the app."
};

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/base.module.css
var base_default = { "scope": "dre-scope_f074bd" };

// src/plugin-client/style-pipeline-probe.tsx
var React7 = __toESM(require("react"), 1);

// src/plugin-client/ui/button.tsx
var React = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/button.module.css
var button_default = { "button": "dre-button_6f39e7", "md": "dre-md_6f39e7", "sm": "dre-sm_6f39e7", "primary": "dre-primary_6f39e7", "ghost": "dre-ghost_6f39e7", "outline": "dre-outline_6f39e7", "danger": "dre-danger_6f39e7", "icon": "dre-icon_6f39e7", "iconButton": "dre-iconButton_6f39e7" };

// src/plugin-client/ui/cx.ts
function cx(...parts) {
  return parts.filter((part) => typeof part === "string" && part !== "").join(" ");
}

// src/plugin-client/ui/button.tsx
function Button(props) {
  const { variant = "ghost", size = "md", icon, className, children, type = "button", ...rest } = props;
  const iconOnly = children === void 0 || children === null;
  return /* @__PURE__ */ React.createElement(
    "button",
    {
      type,
      className: cx(button_default.button, button_default[variant], button_default[size], iconOnly && button_default.iconButton, className),
      ...rest
    },
    icon !== void 0 && icon !== null && /* @__PURE__ */ React.createElement("span", { className: button_default.icon }, icon),
    children
  );
}

// src/plugin-client/ui/input.tsx
var React2 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/input.module.css
var input_default = { "wrap": "dre-wrap_907da7", "input": "dre-input_907da7", "icon": "dre-icon_907da7", "mono": "dre-mono_907da7" };

// src/plugin-client/ui/input.tsx
function Input(props) {
  const { icon, mono = false, className, style, inputStyle: inputStyle2, ...rest } = props;
  return /* @__PURE__ */ React2.createElement("span", { className: cx(input_default.wrap, mono && input_default.mono, className), style }, icon !== void 0 && icon !== null && /* @__PURE__ */ React2.createElement("span", { className: input_default.icon }, icon), /* @__PURE__ */ React2.createElement("input", { className: input_default.input, style: inputStyle2, ...rest }));
}

// src/plugin-client/ui/state-dot.tsx
var React3 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/state-dot.module.css
var state_dot_default = { "dot": "dre-dot_90edaa", "spinner": "dre-spinner_90edaa", "spinnerTrack": "dre-spinnerTrack_90edaa", "spinnerArc": "dre-spinnerArc_90edaa", "spinnerRotor": "dre-spinnerRotor_90edaa", "spinnerClip": "dre-spinnerClip_90edaa" };

// src/plugin-client/ui/state-dot.tsx
function OngoingLoader(props) {
  const { edge, className } = props;
  const style = {
    width: edge,
    height: edge,
    "--dre-state-dot-stroke": `${edge / 12}px`,
    "--dre-state-dot-inset": `${edge / 16}px`
  };
  return /* @__PURE__ */ React3.createElement("span", { className: cx(state_dot_default.spinner, className), "data-state": "ongoing", style, "aria-hidden": "true" }, /* @__PURE__ */ React3.createElement("span", { className: state_dot_default.spinnerTrack }), /* @__PURE__ */ React3.createElement("span", { className: state_dot_default.spinnerRotor }, /* @__PURE__ */ React3.createElement("span", { className: state_dot_default.spinnerClip, "data-side": "left" }, /* @__PURE__ */ React3.createElement("span", { className: state_dot_default.spinnerArc })), /* @__PURE__ */ React3.createElement("span", { className: state_dot_default.spinnerClip, "data-side": "right" }, /* @__PURE__ */ React3.createElement("span", { className: state_dot_default.spinnerArc }))));
}
function StateDot(props) {
  const { state, size, className } = props;
  const edge = size ?? (state === "ongoing" ? 16 : 10);
  if (state === "ongoing") return /* @__PURE__ */ React3.createElement(OngoingLoader, { edge, className });
  return /* @__PURE__ */ React3.createElement(
    "span",
    {
      className: cx(state_dot_default.dot, className),
      "data-state": state,
      style: { width: edge, height: edge },
      "aria-hidden": "true"
    }
  );
}

// src/plugin-client/ui/switch.tsx
var React4 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/switch.module.css
var switch_default = { "switch": "dre-switch_8a6ce2", "thumb": "dre-thumb_8a6ce2" };

// src/plugin-client/ui/switch.tsx
function Switch(props) {
  const { checked, onChange, label, disabled = false, title, className, describedBy } = props;
  return /* @__PURE__ */ React4.createElement(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": checked,
      "aria-label": label,
      "aria-describedby": describedBy,
      title,
      disabled,
      className: cx(switch_default.switch, className),
      onClick: () => {
        onChange(!checked);
      }
    },
    /* @__PURE__ */ React4.createElement("span", { className: switch_default.thumb })
  );
}

// src/plugin-client/session-list.tsx
var React6 = __toESM(require("react"), 1);

// src/plugin-client/remote-window.tsx
var React5 = __toESM(require("react"), 1);

// src/plugin-client/desktop-bridge.ts
function isDesktopShell() {
  return typeof window.dshDesktop === "object" && typeof window.dshDesktop.browser?.acquire === "function";
}
function desktopBrowser() {
  return window.dshDesktop?.browser;
}

// src/plugin-client/link-policy.ts
function isHttpUrl(url) {
  return url.protocol === "http:" || url.protocol === "https:";
}
function parseHttpOrigins(url, sessionUrl) {
  let target;
  let session;
  try {
    target = new URL(url);
    session = new URL(sessionUrl);
  } catch {
    return void 0;
  }
  if (!isHttpUrl(target) || !isHttpUrl(session)) return void 0;
  return { target, session };
}
function shouldOpenExternally(url, sessionUrl) {
  const parsed = parseHttpOrigins(url, sessionUrl);
  if (parsed === void 0) return false;
  return parsed.target.origin !== parsed.session.origin;
}
function isSameSessionOrigin(url, sessionUrl) {
  const parsed = parseHttpOrigins(url, sessionUrl);
  if (parsed === void 0) return false;
  return parsed.target.origin === parsed.session.origin;
}

// src/plugin-client/overlay-inset.ts
var CSS_VAR_CHROME_TOP = "--dsh-frame-chrome-top";
var CSS_VAR_TOP_CLEARANCE = "--dsh-frame-top-clearance";
var VAR_CHAIN = "var(--dsh-frame-chrome-top, var(--dsh-frame-top-clearance, 0px))";
var MACOS_FALLBACK = "52px";
var WINDOWS_FALLBACK = "40px";
var ZERO_FALLBACK = "0px";
function adaptOverlayRoot(root) {
  return {
    getComputedStyleValue(name2) {
      return window.getComputedStyle(root).getPropertyValue(name2);
    },
    hasDataAttribute(name2) {
      return root.hasAttribute(name2);
    },
    get platform() {
      return root.dataset.platform;
    }
  };
}
function overlayTopInset(root) {
  const chromeTop = root.getComputedStyleValue(CSS_VAR_CHROME_TOP).trim();
  const topClearance = root.getComputedStyleValue(CSS_VAR_TOP_CLEARANCE).trim();
  if (chromeTop !== "" || topClearance !== "") {
    return VAR_CHAIN;
  }
  if (root.hasDataAttribute("data-fullscreen")) {
    return ZERO_FALLBACK;
  }
  if (root.hasDataAttribute("data-windows-titlebar")) {
    return WINDOWS_FALLBACK;
  }
  if (root.platform === "darwin") {
    return MACOS_FALLBACK;
  }
  return ZERO_FALLBACK;
}

// src/util/logger.ts
function formatTimestamp() {
  return (/* @__PURE__ */ new Date()).toISOString();
}
function formatMessage(level, module2, message, data) {
  const ts = formatTimestamp();
  const base = `[${ts}] [${level}] [${module2}] ${message}`;
  if (data === void 0) return base;
  try {
    return `${base} ${JSON.stringify(data)}`;
  } catch {
    return `${base} [\u6570\u636E\u5E8F\u5217\u5316\u5931\u8D25]`;
  }
}
function createLogger(module2) {
  return {
    debug(message, data) {
      const text = formatMessage("DEBUG", module2, message, data);
      console.debug(text);
    },
    info(message, data) {
      const text = formatMessage("INFO", module2, message, data);
      console.info(text);
    },
    warn(message, data) {
      const text = formatMessage("WARN", module2, message, data);
      console.warn(text);
    },
    error(message, data) {
      const text = formatMessage("ERROR", module2, message, data);
      console.error(text);
    }
  };
}

// src/plugin-client/api.ts
var BASE = "/api/dsh-remote-explorer";
var ApiError = class extends Error {
  /**
   * @param code - 宿主错误类别（bad_usage/invalid_cwd/already_active/not_found/…）
   * @param message - 中文消息
   * @param status - HTTP 状态码
   */
  constructor(code, message, status) {
    super(message);
    __publicField(this, "code", code);
    __publicField(this, "status", status);
    this.name = "ApiError";
  }
};
function messageOf(error) {
  if (error instanceof ApiError) return error.message;
  if (error instanceof Error) return error.message;
  return String(error);
}
async function request(path, init) {
  const response = await fetch(`${BASE}${path}`, init);
  if (!response.ok) {
    let code = "http_error";
    let message = `HTTP ${response.status}`;
    try {
      const body = await response.json();
      if (typeof body.code === "string") code = body.code;
      if (typeof body.message === "string") message = body.message;
    } catch {
    }
    throw new ApiError(code, message, response.status);
  }
  return await response.json();
}
async function fetchHosts(refresh = false) {
  const result = await request(`/hosts${refresh ? "?refresh=1" : ""}`);
  return result.hosts;
}
async function fetchSessions() {
  const result = await request("/sessions");
  return result.sessions;
}
async function fetchSessionLog(sessionId, since) {
  const params = new URLSearchParams({ id: sessionId, since: String(since) });
  return request(`/session?${params.toString()}`);
}
async function postConnect(body) {
  const result = await request("/connect", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body)
  });
  return result.session;
}
async function postDisconnect(target, stopRemote) {
  await request("/disconnect", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ target, stopRemote })
  });
}
async function fetchAdvanced(transportType) {
  return request(`/advanced?transportType=${transportType}`);
}
async function postAdvanced(transportType, payload) {
  await request("/advanced", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ transportType, ...payload })
  });
}
async function fetchWslDistros(refresh = false) {
  const result = await request(
    `/wsl-distros${refresh ? "?refresh=1" : ""}`
  );
  return result.distros;
}
async function fetchDshVersions() {
  return request("/dsh-versions");
}
async function fetchNodeVersions() {
  return request("/node-versions");
}

// src/plugin-client/remote-window.tsx
var log = createLogger("remote-window");
var OVERLAY_INTENT_ORIGIN = "https://dsh-remote-handoff.overlay";
var ERR_ABORTED = -3;
var BOOT_WATCHDOG_MS = 3e4;
var BOOT_POLL_MS = 1500;
var currentTarget = null;
var listeners = /* @__PURE__ */ new Set();
function publish() {
  for (const listener of [...listeners]) listener();
}
function subscribe(listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
function getTarget() {
  return currentTarget;
}
function openRemoteWindow(next) {
  log.info("\u6253\u5F00\u8FDC\u7A0B\u7A97\u53E3", { sessionId: next.sessionId, hostAlias: next.hostAlias });
  currentTarget = next;
  publish();
}
function closeRemoteWindow() {
  if (currentTarget !== null) {
    currentTarget = null;
    publish();
  }
}
function messageOf2(error) {
  return error instanceof Error ? error.message : String(error);
}
function RemoteWindowOverlay(props) {
  const { t } = props;
  const target = React5.useSyncExternalStore(subscribe, getTarget);
  React5.useEffect(() => {
    if (target === null) return;
    log.info("\u8FDC\u7A0B\u7A97\u53E3\u6D6E\u5C42\u542F\u52A8", { sessionId: target.sessionId });
    const bridge = desktopBrowser();
    let disposed = false;
    let lease;
    let offOpenRequested;
    let bootTimer;
    const topInset = overlayTopInset(adaptOverlayRoot(document.documentElement));
    const container = document.createElement("div");
    container.style.cssText = "position:fixed;left:0;right:0;bottom:0;top:0;z-index:2147483647;background:var(--dsw-alias-bg-base,#101014);";
    const captionBar = document.createElement("div");
    captionBar.style.cssText = `position:absolute;left:0;right:0;top:0;height:${topInset};background:var(--dsw-specific-sidebar-fill,var(--dsw-alias-bg-base,#101014));z-index:2;-webkit-app-region:drag;`;
    const status = document.createElement("div");
    status.style.cssText = `position:absolute;left:0;right:0;bottom:0;top:${topInset};z-index:1;display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;color:#e5e5e5;font-size:13px;font-family:inherit;text-align:center;padding:24px;white-space:pre-wrap;background:var(--dsw-alias-bg-base,#101014);`;
    status.textContent = t("overlayLoading");
    container.appendChild(captionBar);
    container.appendChild(status);
    document.body.appendChild(container);
    const showStatus = (message, retry) => {
      status.textContent = message;
      if (retry !== void 0) {
        const button = document.createElement("button");
        button.textContent = t("retry");
        button.style.cssText = "padding:6px 18px;border-radius:6px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:inherit;font-size:13px;font-family:inherit;cursor:pointer;white-space:nowrap;";
        button.addEventListener("click", () => {
          button.disabled = true;
          button.style.opacity = "0.5";
          button.style.cursor = "default";
          status.textContent = t("overlayLoading");
          retry();
        });
        status.appendChild(button);
      }
      status.style.display = "flex";
    };
    const showWebview = () => {
      status.style.display = "none";
    };
    const runStop = (sessionId, stop) => {
      showStatus(stop ? t("overlayStoppingRemote") : t("overlayStopping"));
      void postDisconnect(sessionId, stop).then(() => {
        closeRemoteWindow();
      }).catch((error) => {
        if (!disposed) showStatus(`${messageOf2(error)}
${t("overlayReturnHint")}`);
      });
    };
    const handleIntentUrl = (url) => {
      if (!url.startsWith(OVERLAY_INTENT_ORIGIN)) return false;
      const match = /#handoff-(disconnect|stop)=([^&]+)/.exec(url);
      if (match !== null) {
        runStop(decodeURIComponent(match[2] ?? ""), match[1] === "stop");
        return true;
      }
      closeRemoteWindow();
      return true;
    };
    const EXTERNAL_DEDUPE_MS = 3e3;
    let lastExternal;
    const openExternal = (url) => {
      const now = Date.now();
      if (lastExternal !== void 0 && lastExternal.url === url && now - lastExternal.at <= EXTERNAL_DEDUPE_MS) {
        log.debug("\u540C\u4E00\u5916\u94FE\u5728\u53BB\u91CD\u7A97\u53E3\u5185\u91CD\u590D\u8BF7\u6C42\uFF0C\u8DF3\u8FC7", { url });
        return;
      }
      lastExternal = { url, at: now };
      window.open(url, "_blank", "noopener,noreferrer");
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") closeRemoteWindow();
    };
    window.addEventListener("keydown", onKeyDown);
    if (bridge === void 0) {
      log.warn("bridge \u4E0D\u53EF\u7528\uFF0C\u663E\u793A\u9519\u8BEF\u72B6\u6001");
      showStatus(`${t("overlayLeaseFailed")}
${t("overlayReturnHint")}`);
    } else {
      log.info("\u5F00\u59CB acquire lease...");
      void bridge.acquire(`dsh-remote-explorer:${target.sessionId}`).then((result) => {
        log.info("lease \u83B7\u53D6\u6210\u529F", { lease: result.lease, partition: result.partition });
        if (disposed) {
          void bridge.release(result.lease).catch(() => {
          });
          return;
        }
        lease = result.lease;
        const element = document.createElement("webview");
        element.setAttribute("name", result.lease);
        element.setAttribute("partition", result.partition);
        element.setAttribute("allowpopups", "");
        element.setAttribute("src", `about:blank#${result.lease}`);
        element.style.cssText = `position:absolute;left:0;right:0;bottom:0;top:${topInset};border:none;`;
        offOpenRequested = bridge.onOpenRequested(result.lease, (url) => {
          if (handleIntentUrl(url)) return;
          if (shouldOpenExternally(url, target.url)) {
            openExternal(url);
            return;
          }
          if (isSameSessionOrigin(url, target.url)) {
            log.info("\u540C\u7AD9 window.open \u5728\u6D6E\u5C42\u5185\u5BFC\u822A", { url });
            void element.loadURL(url).catch(() => {
            });
            return;
          }
          log.debug("onOpenRequested \u5FFD\u7565\u975E http(s) \u94FE\u63A5", { url });
        });
        let lastSessionUrl = target.url;
        let interceptingExternal = false;
        const MAX_EXTERNAL_RECOVERIES = 3;
        const EXTERNAL_RECOVERY_WINDOW_MS = 6e4;
        let externalRecoveries = 0;
        let externalRecoverySince = 0;
        const stopNavigation = () => {
          try {
            element.stop();
          } catch {
          }
        };
        let bootGeneration = 0;
        const clearBootTimer = () => {
          bootGeneration += 1;
          if (bootTimer !== void 0) {
            clearTimeout(bootTimer);
            bootTimer = void 0;
          }
        };
        const startBootWatchdog = () => {
          bootGeneration += 1;
          const generation = bootGeneration;
          const startedAt = Date.now();
          const check = async () => {
            if (disposed || generation !== bootGeneration) return;
            let children = -1;
            try {
              const value = await element.executeJavaScript(
                // 主挂载点 #root，并兼容改名后的 #app：两者任一有子元素即算已渲染。
                // 不用 body 兜底——body 里的 <script> 也是子元素，白屏时会误判成
                // 渲染完成，看门狗就形同虚设。
                // 只读探测不需要用户手势：别白送 guest 剪贴板写/全屏等手势能力。
                '(document.getElementById("root")?.childElementCount ?? 0) || (document.getElementById("app")?.childElementCount ?? 0)',
                false
              );
              children = typeof value === "number" ? value : -1;
            } catch {
              if (!disposed && generation === bootGeneration) showWebview();
              return;
            }
            if (disposed || generation !== bootGeneration) return;
            if (children > 0) {
              bootTimer = void 0;
              showWebview();
              return;
            }
            if (Date.now() - startedAt >= BOOT_WATCHDOG_MS) {
              log.warn("\u8FDC\u7A0B\u754C\u9762\u957F\u65F6\u95F4\u7A7A\u767D\uFF0C\u7591\u4F3C\u9996\u5C4F\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25", { url: target.url });
              showStatus(`${t("overlayBootStalled")}
${t("overlayReturnHint")}`, loadRemote);
              return;
            }
            bootTimer = setTimeout(() => {
              void check();
            }, BOOT_POLL_MS);
          };
          void check();
        };
        let loadFailureShown = false;
        const reportLoadFailure = (detail) => {
          if (disposed || loadFailureShown) return;
          loadFailureShown = true;
          clearBootTimer();
          showStatus(`${t("loadError")}\uFF1A${detail}
${t("overlayReturnHint")}`, loadRemote);
        };
        const loadRemote = () => {
          clearBootTimer();
          loadFailureShown = false;
          log.info("webview \u52A0\u8F7D\u8FDC\u7AEF\u9875\u9762", target.url);
          void element.loadURL(target.url).then(() => {
            if (disposed) return;
            log.info("\u4E3B\u6587\u6863\u5DF2\u52A0\u8F7D\uFF0C\u7B49\u5F85\u9996\u5C4F\u6E32\u67D3");
            startBootWatchdog();
          }).catch((error) => {
            const text = messageOf2(error);
            if (text.includes("ERR_ABORTED")) return;
            log.error("loadURL \u5931\u8D25", text);
            reportLoadFailure(text);
          });
        };
        element.addEventListener("dom-ready", () => {
          if (element.dataset.loaded === "1") return;
          element.dataset.loaded = "1";
          loadRemote();
        });
        element.addEventListener("did-fail-load", (event) => {
          const failure = event;
          if (failure.isMainFrame === false) return;
          if (failure.errorCode === ERR_ABORTED) return;
          log.warn("webview did-fail-load", { code: failure.errorCode, desc: failure.errorDescription });
          reportLoadFailure(failure.errorDescription ?? String(failure.errorCode));
        });
        element.addEventListener("will-navigate", (event) => {
          const url = event.url ?? element.getURL();
          if (handleIntentUrl(url)) {
            stopNavigation();
            return;
          }
          if (!shouldOpenExternally(url, target.url)) return;
          interceptingExternal = true;
          stopNavigation();
          openExternal(url);
        });
        element.addEventListener("did-navigate", (event) => {
          const url = event.url ?? element.getURL();
          if (url.startsWith(OVERLAY_INTENT_ORIGIN)) {
            interceptingExternal = false;
            return;
          }
          if (isSameSessionOrigin(url, target.url)) {
            interceptingExternal = false;
            lastSessionUrl = url;
            return;
          }
          if (!shouldOpenExternally(url, target.url)) {
            interceptingExternal = false;
            return;
          }
          if (!interceptingExternal) openExternal(url);
          interceptingExternal = false;
          const now = Date.now();
          if (now - externalRecoverySince > EXTERNAL_RECOVERY_WINDOW_MS) {
            externalRecoverySince = now;
            externalRecoveries = 0;
          }
          externalRecoveries += 1;
          if (externalRecoveries > MAX_EXTERNAL_RECOVERIES) {
            log.warn("\u8DE8\u7AD9\u5BFC\u822A\u53CD\u590D\u63D0\u4EA4\uFF0C\u505C\u6B62\u81EA\u52A8\u56DE\u9000", { url, recoveries: externalRecoveries });
            reportLoadFailure(url);
            return;
          }
          void element.loadURL(lastSessionUrl).catch(() => {
          });
        });
        element.addEventListener("did-navigate-in-page", (event) => {
          const nav = event;
          if (nav.isMainFrame === false) return;
          const url = nav.url ?? element.getURL();
          if (isSameSessionOrigin(url, target.url)) lastSessionUrl = url;
        });
        element.addEventListener("did-stop-loading", () => {
          interceptingExternal = false;
        });
        container.appendChild(element);
      }).catch((error) => {
        log.error("acquire \u5931\u8D25", messageOf2(error));
        if (!disposed) showStatus(`${t("overlayLeaseFailed")}\uFF1A${messageOf2(error)}
${t("overlayReturnHint")}`);
      });
    }
    return () => {
      disposed = true;
      window.removeEventListener("keydown", onKeyDown);
      offOpenRequested?.();
      if (bootTimer !== void 0) {
        clearTimeout(bootTimer);
        bootTimer = void 0;
      }
      if (lease !== void 0 && bridge !== void 0) {
        void bridge.release(lease).catch(() => {
        });
      }
      container.remove();
    };
  }, [target, t]);
  return null;
}

// src/util/session-display.ts
var STATE_LABEL_KEYS = {
  idle: "stateIdle",
  connecting: "stateConnecting",
  connected: "stateConnected",
  "heartbeat-missed": "stateHeartbeatMissed",
  reconnecting: "stateReconnecting",
  "reconnect-failed": "stateReconnectFailed",
  "reconnect-exhausted": "stateReconnectExhausted",
  disconnected: "stateDisconnected"
};
var STATE_DOT_SEMANTICS = {
  connected: "done",
  connecting: "ongoing",
  reconnecting: "ongoing",
  idle: "idle",
  disconnected: "idle",
  "heartbeat-missed": "warning",
  "reconnect-failed": "warning",
  "reconnect-exhausted": "error"
};

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/session.module.css
var session_default = { "list": "dre-list_81b9bd", "item": "dre-item_81b9bd", "row": "dre-row_81b9bd", "identity": "dre-identity_81b9bd", "host": "dre-host_81b9bd", "meta": "dre-meta_81b9bd", "path": "dre-path_81b9bd", "metaSeparator": "dre-metaSeparator_81b9bd", "port": "dre-port_81b9bd", "badge": "dre-badge_81b9bd", "actions": "dre-actions_81b9bd", "link": "dre-link_81b9bd", "notice": "dre-notice_81b9bd", "empty": "dre-empty_81b9bd", "loadError": "dre-loadError_81b9bd" };

// src/plugin-client/session-list.tsx
function stateTagOf(session) {
  const tag = session.connecting ? "connecting" : session.state.tag;
  return tag in STATE_DOT_SEMANTICS ? tag : "idle";
}
function SessionRow(props) {
  const { session, selectedId, t, isDesktop, onSelect, onDisconnect } = props;
  const { sessionId } = session;
  const tag = stateTagOf(session);
  const dot = STATE_DOT_SEMANTICS[tag];
  const stateLabel = t(STATE_LABEL_KEYS[tag]);
  const selected = sessionId === selectedId;
  const external = session.external === true;
  const missingKeys = session.missingKeyEnvs ?? [];
  const cwd = session.remoteCwd === "" ? "~" : session.remoteCwd;
  const url = session.url;
  const ready = url !== void 0 && url !== "";
  return /* @__PURE__ */ React6.createElement("li", { className: session_default.item, "data-selected": selected || void 0, "data-external": external || void 0 }, /* @__PURE__ */ React6.createElement(
    "button",
    {
      type: "button",
      className: session_default.row,
      "aria-pressed": selected,
      "aria-label": `${session.hostAlias}\uFF0C${stateLabel}`,
      onClick: () => {
        onSelect(sessionId);
      }
    },
    /* @__PURE__ */ React6.createElement(StateDot, { state: dot }),
    /* @__PURE__ */ React6.createElement("span", { className: session_default.identity }, /* @__PURE__ */ React6.createElement("span", { className: session_default.host }, session.hostAlias), /* @__PURE__ */ React6.createElement("span", { className: session_default.meta }, /* @__PURE__ */ React6.createElement("span", { className: session_default.path }, cwd), session.localPort !== void 0 && /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement("span", { className: session_default.metaSeparator, "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ React6.createElement("span", { className: session_default.port }, "127.0.0.1:", session.localPort)))),
    /* @__PURE__ */ React6.createElement("span", { className: session_default.badge, "data-state": dot }, stateLabel)
  ), /* @__PURE__ */ React6.createElement("span", { className: session_default.actions }, external ? /* @__PURE__ */ React6.createElement("span", { className: session_default.badge, title: t("external") }, t("externalShort")) : null, ready && url !== void 0 && (isDesktop ? (
    // 桌面端单入口：开整窗浮动桌面（跨 origin 导航会被桌面壳甩给系统浏览器）
    /* @__PURE__ */ React6.createElement(
      Button,
      {
        size: "sm",
        variant: "outline",
        onClick: () => {
          openRemoteWindow({ sessionId, url, hostAlias: session.hostAlias });
        }
      },
      t("openWindow")
    )
  ) : (
    // 浏览器端双入口：同标签切入 / 新标签（链接语义用 a，保留 Cmd/Ctrl+click）
    /* @__PURE__ */ React6.createElement(React6.Fragment, null, /* @__PURE__ */ React6.createElement(
      Button,
      {
        size: "sm",
        variant: "outline",
        onClick: () => {
          window.location.href = url;
        }
      },
      t("enterCurrent")
    ), /* @__PURE__ */ React6.createElement("a", { href: url, target: "_blank", rel: "noreferrer", className: session_default.link }, t("openNew"), " \u2197"))
  )), !external && /* @__PURE__ */ React6.createElement(Button, { size: "sm", variant: "danger", onClick: () => {
    onDisconnect(sessionId);
  } }, t("disconnect"))), session.connectError !== void 0 && /* @__PURE__ */ React6.createElement("span", { className: session_default.notice, role: "alert" }, session.connectError), missingKeys.length > 0 && /* @__PURE__ */ React6.createElement("span", { className: session_default.notice, "data-kind": "warn" }, t("missingKeys"), ": ", missingKeys.join(", ")));
}
function SessionList(props) {
  const { sessions, loadError, t } = props;
  return /* @__PURE__ */ React6.createElement(React6.Fragment, null, loadError !== "" && /* @__PURE__ */ React6.createElement("p", { className: session_default.loadError, role: "alert" }, t("loadError"), "\uFF1A", loadError), sessions.length === 0 ? /* @__PURE__ */ React6.createElement("div", { className: session_default.empty }, t("noSessions")) : /* @__PURE__ */ React6.createElement("ul", { className: session_default.list, "aria-label": t("sessions") }, sessions.map((session) => /* @__PURE__ */ React6.createElement(SessionRow, { key: session.sessionId, ...props, session }))));
}

// src/plugin-client/style-pipeline-probe.tsx
var PROBE_SESSIONS = [
  { sessionId: "p1", hostAlias: "dev-server", remoteCwd: "/home/me/proj", transportType: "ssh", connecting: false, state: { tag: "connected", missedHeartbeats: 0, reconnectAttempts: 0 }, localPort: 41234, startedAt: "2026-12-08T14:02:11Z", url: "http://127.0.0.1:41234/" },
  { sessionId: "p2", hostAlias: "build-box", remoteCwd: "~/ci", transportType: "ssh", connecting: true, state: { tag: "idle", missedHeartbeats: 0, reconnectAttempts: 0 }, startedAt: "2026-12-08T14:03:00Z" },
  { sessionId: "p3", hostAlias: "db-primary", remoteCwd: "/srv/app", transportType: "ssh", connecting: false, state: { tag: "heartbeat-missed", missedHeartbeats: 2, reconnectAttempts: 0 }, startedAt: "2026-12-08T13:00:00Z", url: "http://127.0.0.1:41235/" },
  { sessionId: "p4", hostAlias: "old-host", remoteCwd: "", transportType: "ssh", connecting: false, state: { tag: "reconnect-exhausted", missedHeartbeats: 5, reconnectAttempts: 3 }, startedAt: "2026-12-08T12:00:00Z", connectError: "ssh: connect to host 10.0.0.9 port 22: timed out", external: true }
];
function StylePipelineProbe() {
  const [on, setOn] = React7.useState(true);
  const [selected, setSelected] = React7.useState("p1");
  if (true) return null;
  return /* @__PURE__ */ React7.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 24, marginTop: 24 }, "data-dre-style-probe": "" }, /* @__PURE__ */ React7.createElement("div", { style: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, opacity: 0.9 } }, /* @__PURE__ */ React7.createElement(Button, { variant: "primary" }, "\u8FDE\u63A5"), /* @__PURE__ */ React7.createElement(Button, { variant: "outline" }, "\u9AD8\u7EA7\u9009\u9879"), /* @__PURE__ */ React7.createElement(Button, { variant: "ghost", size: "sm" }, "\u5237\u65B0"), /* @__PURE__ */ React7.createElement(Button, { variant: "danger", size: "sm" }, "\u65AD\u5F00"), /* @__PURE__ */ React7.createElement(Input, { mono: true, placeholder: "user@host[:port]", "aria-label": "host" }), /* @__PURE__ */ React7.createElement(StateDot, { state: "done" }), /* @__PURE__ */ React7.createElement(StateDot, { state: "warning" }), /* @__PURE__ */ React7.createElement(StateDot, { state: "ongoing" }), /* @__PURE__ */ React7.createElement(Switch, { checked: on, onChange: setOn, label: "probe" })), /* @__PURE__ */ React7.createElement("div", { style: { maxWidth: 720 } }, /* @__PURE__ */ React7.createElement(
    SessionList,
    {
      t: (key) => zh[key],
      sessions: PROBE_SESSIONS,
      selectedId: selected,
      onSelect: setSelected,
      onDisconnect: () => {
      },
      loadError: "",
      isDesktop: false
    }
  )), /* @__PURE__ */ React7.createElement("div", { style: { maxWidth: 720 } }, /* @__PURE__ */ React7.createElement(
    SessionList,
    {
      t: (key) => zh[key],
      sessions: [],
      selectedId: null,
      onSelect: () => {
      },
      onDisconnect: () => {
      },
      loadError: "\u793A\u4F8B\uFF1A\u65E0\u6CD5\u8BFB\u53D6\u4F1A\u8BDD\u5217\u8868",
      isDesktop: false
    }
  )));
}

// src/plugin-client/icon.tsx
var React8 = __toESM(require("react"), 1);
function RemoteSessionsIcon({ size }) {
  return /* @__PURE__ */ React8.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true"
    },
    /* @__PURE__ */ React8.createElement("rect", { x: "2.5", y: "2.5", width: "11", height: "4.5", rx: "1" }),
    /* @__PURE__ */ React8.createElement("circle", { cx: "5", cy: "4.75", r: "0.4", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ React8.createElement("path", { d: "M8 4.75h3.5" }),
    /* @__PURE__ */ React8.createElement("rect", { x: "2.5", y: "9", width: "11", height: "4.5", rx: "1" }),
    /* @__PURE__ */ React8.createElement("circle", { cx: "5", cy: "11.25", r: "0.4", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ React8.createElement("path", { d: "M8 11.25h3.5" })
  );
}

// src/plugin-client/intent-banner.tsx
var React9 = __toESM(require("react"), 1);
function parseIntent() {
  const match = /^#handoff-(disconnect|stop)=([^&]+)$/.exec(window.location.hash);
  if (match === null) return null;
  return { id: decodeURIComponent(match[2] ?? ""), stop: match[1] === "stop" };
}
function clearIntentHash() {
  window.history.replaceState(null, "", window.location.pathname + window.location.search);
}
function IntentBanner(props) {
  const { t } = props;
  const [intent, setIntent] = React9.useState(() => parseIntent());
  const [error, setError] = React9.useState("");
  React9.useEffect(() => {
    const onHash = () => {
      setIntent(parseIntent());
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      window.removeEventListener("hashchange", onHash);
    };
  }, []);
  if (intent === null) return null;
  const dismiss = () => {
    setIntent(null);
    clearIntentHash();
  };
  const run = async () => {
    const { id, stop } = intent;
    dismiss();
    try {
      await postDisconnect(id, stop);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    }
  };
  const buttonStyle2 = {
    background: "transparent",
    color: "inherit",
    border: "1px solid rgba(127,127,127,0.5)",
    borderRadius: 6,
    padding: "4px 10px",
    cursor: "pointer",
    fontSize: 12
  };
  return /* @__PURE__ */ React9.createElement(
    "div",
    {
      style: {
        position: "fixed",
        top: 12,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1300,
        display: "flex",
        gap: 8,
        alignItems: "center",
        maxWidth: 560,
        padding: "8px 12px",
        fontSize: 13,
        background: "rgba(30,30,30,0.92)",
        color: "#e5e5e5",
        border: "1px solid rgba(245,158,11,0.6)",
        borderRadius: 8,
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)"
      }
    },
    /* @__PURE__ */ React9.createElement("span", { style: { flex: 1 } }, intent.stop ? t("intentStop") : t("intentDisconnect"), error !== "" ? /* @__PURE__ */ React9.createElement("span", { style: { color: "#ef4444" } }, "\uFF08", error, "\uFF09") : null),
    /* @__PURE__ */ React9.createElement(
      "button",
      {
        type: "button",
        style: { ...buttonStyle2, fontWeight: 600 },
        onClick: () => {
          void run();
        }
      },
      t("intentExecute")
    ),
    /* @__PURE__ */ React9.createElement("button", { type: "button", style: buttonStyle2, onClick: dismiss }, t("intentCancel"))
  );
}

// src/plugin-client/ssh-panel.tsx
var React24 = __toESM(require("react"), 1);

// src/plugin-client/ssh-connect-form.tsx
var React21 = __toESM(require("react"), 1);

// src/plugin-client/host-picker.tsx
var React11 = __toESM(require("react"), 1);

// src/plugin-client/use-combobox.ts
var React10 = __toESM(require("react"), 1);
var DROPDOWN_MAX_HEIGHT = 240;
function useCombobox(options) {
  const { id, value, items, onPick } = options;
  const [open, setOpen] = React10.useState(false);
  const [highlighted, setHighlighted] = React10.useState(0);
  const rootRef = React10.useRef(null);
  const listId = `${id}-listbox`;
  const filter = value.trim().toLowerCase();
  const visible = React10.useMemo(
    () => filter === "" ? [...items] : items.filter((item) => item.match.includes(filter)),
    [items, filter]
  );
  React10.useEffect(() => {
    if (!open) return void 0;
    const onDocMouseDown = (event) => {
      if (rootRef.current !== null && !rootRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onDocMouseDown);
    return () => {
      document.removeEventListener("mousedown", onDocMouseDown);
    };
  }, [open]);
  const safeIndex = visible.length === 0 ? 0 : highlighted % visible.length;
  React10.useEffect(() => {
    if (open) setHighlighted(0);
  }, [open]);
  React10.useEffect(() => {
    if (!open) return;
    rootRef.current?.querySelector(`#${CSS.escape(`${listId}-${safeIndex}`)}`)?.scrollIntoView({ block: "nearest" });
  }, [open, safeIndex, listId]);
  const onKeyDown = (event) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setHighlighted((index) => visible.length === 0 ? 0 : (index + (event.key === "ArrowDown" ? 1 : -1) + visible.length) % visible.length);
      return;
    }
    if (event.key === "Enter" && open) {
      const picked = visible[safeIndex];
      if (picked !== void 0) {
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
    activeDescendant: open && visible.length > 0 ? `${listId}-${safeIndex}` : void 0,
    onKeyDown,
    onFocus: (event) => {
      event.target.select();
      setOpen(true);
    },
    onClick: () => {
      setOpen(true);
    },
    rootRef
  };
}

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/picker.module.css
var picker_default = { "root": "dre-root_e9bf84", "input": "dre-input_e9bf84", "mono": "dre-mono_e9bf84", "listbox": "dre-listbox_e9bf84", "option": "dre-option_e9bf84", "alias": "dre-alias_e9bf84", "target": "dre-target_e9bf84", "connected": "dre-connected_e9bf84", "noMatch": "dre-noMatch_e9bf84" };

// src/plugin-client/host-picker.tsx
function matchText(host) {
  const target = `${host.user === "" ? "" : `${host.user}@`}${host.hostName}:${host.port}`;
  return `${host.alias}
${target}`.toLowerCase();
}
function HostPicker(props) {
  const { id, describedBy, value, onChange, hosts, connectedHosts, t } = props;
  const items = hosts.map((host) => ({ key: host.alias, match: matchText(host), host }));
  const combo = useCombobox({ id, value, items, onPick: (item) => {
    onChange(item.key);
  } });
  const { open, visible, highlighted, listId, activeDescendant } = combo;
  return /* @__PURE__ */ React11.createElement("div", { ref: combo.rootRef, className: picker_default.root }, /* @__PURE__ */ React11.createElement(
    "input",
    {
      id,
      type: "text",
      role: "combobox",
      "aria-expanded": open,
      "aria-controls": listId,
      "aria-activedescendant": activeDescendant,
      "aria-describedby": describedBy === "" ? void 0 : describedBy,
      "aria-autocomplete": "list",
      className: `${picker_default.input} ${picker_default.mono}`,
      value,
      placeholder: t("hostPlaceholder"),
      autoComplete: "off",
      spellCheck: false,
      onChange: (event) => onChange(event.target.value),
      onFocus: combo.onFocus,
      onClick: combo.onClick,
      onKeyDown: combo.onKeyDown
    }
  ), open ? /* @__PURE__ */ React11.createElement("ul", { id: listId, role: "listbox", className: picker_default.listbox, style: { maxHeight: DROPDOWN_MAX_HEIGHT } }, visible.length === 0 ? /* @__PURE__ */ React11.createElement("li", { role: "presentation", className: picker_default.noMatch }, t("hostPickerNoMatch")) : visible.map((item, index) => {
    const { host } = item;
    const connected = connectedHosts.has(host.alias);
    const target = `${host.user === "" ? "" : `${host.user}@`}${host.hostName}:${host.port}`;
    const optionId = `${listId}-${index}`;
    return /* @__PURE__ */ React11.createElement(
      "li",
      {
        key: host.alias,
        id: optionId,
        role: "option",
        "aria-selected": host.alias === value,
        "data-highlighted": index === highlighted || void 0,
        className: picker_default.option,
        onClick: () => {
          onChange(host.alias);
          combo.setOpen(false);
        },
        onMouseEnter: () => {
          combo.setHighlighted(index);
        }
      },
      /* @__PURE__ */ React11.createElement("span", { className: picker_default.alias }, host.alias),
      /* @__PURE__ */ React11.createElement("span", { className: picker_default.target }, target),
      connected ? /* @__PURE__ */ React11.createElement("span", { className: picker_default.connected }, /* @__PURE__ */ React11.createElement(StateDot, { state: "done", size: 8 }), t("stateConnected")) : null
    );
  })) : null);
}

// src/plugin-client/version-picker.tsx
var React12 = __toESM(require("react"), 1);
function VersionPicker(props) {
  const { id, value, onChange, versions, placeholder } = props;
  const items = versions.map((version) => ({ key: version, match: version.toLowerCase() }));
  const combo = useCombobox({ id, value, items, onPick: (item) => {
    onChange(item.key);
  } });
  const { open, visible, highlighted, listId, activeDescendant } = combo;
  return /* @__PURE__ */ React12.createElement("div", { ref: combo.rootRef, className: picker_default.root }, /* @__PURE__ */ React12.createElement(
    "input",
    {
      id,
      type: "text",
      role: "combobox",
      "aria-expanded": open,
      "aria-controls": listId,
      "aria-activedescendant": activeDescendant,
      "aria-autocomplete": "list",
      className: `${picker_default.input} ${picker_default.mono}`,
      value,
      placeholder,
      autoComplete: "off",
      spellCheck: false,
      onChange: (event) => onChange(event.target.value),
      onFocus: combo.onFocus,
      onClick: combo.onClick,
      onKeyDown: combo.onKeyDown
    }
  ), open ? /* @__PURE__ */ React12.createElement("ul", { id: listId, role: "listbox", className: picker_default.listbox, style: { maxHeight: DROPDOWN_MAX_HEIGHT } }, visible.length === 0 ? /* @__PURE__ */ React12.createElement("li", { role: "presentation", className: picker_default.noMatch }, value) : visible.map((item, index) => /* @__PURE__ */ React12.createElement(
    "li",
    {
      key: item.key,
      id: `${listId}-${index}`,
      role: "option",
      "aria-selected": item.key === value,
      "data-highlighted": index === highlighted || void 0,
      className: picker_default.option,
      onClick: () => {
        onChange(item.key);
        combo.setOpen(false);
      },
      onMouseEnter: () => {
        combo.setHighlighted(index);
      }
    },
    /* @__PURE__ */ React12.createElement("span", { className: picker_default.alias }, item.key)
  ))) : null);
}

// src/plugin-client/use-dsh-versions.ts
var React13 = __toESM(require("react"), 1);
function useDshVersions() {
  const [versions, setVersions] = React13.useState([]);
  React13.useEffect(() => {
    void (async () => {
      try {
        const result = await fetchDshVersions();
        setVersions(result.versions);
      } catch {
      }
    })();
  }, []);
  return versions;
}

// src/plugin-client/use-node-versions.ts
var React14 = __toESM(require("react"), 1);
function useNodeVersions() {
  const [versions, setVersions] = React14.useState([]);
  React14.useEffect(() => {
    void (async () => {
      try {
        const result = await fetchNodeVersions();
        setVersions(result.versions);
      } catch {
      }
    })();
  }, []);
  return versions;
}

// src/plugin-client/dialogs/env-dialog.tsx
var React16 = __toESM(require("react"), 1);

// src/plugin-client/styles.ts
var inputStyle = {
  background: "transparent",
  color: "inherit",
  border: "1px solid rgba(127,127,127,0.4)",
  borderRadius: 6,
  padding: "4px 8px",
  minWidth: 0
};
var buttonStyle = {
  background: "transparent",
  color: "inherit",
  border: "1px solid rgba(127,127,127,0.5)",
  borderRadius: 6,
  padding: "4px 12px",
  cursor: "pointer"
};

// src/plugin-client/dialogs/dialog-shell.tsx
var React15 = __toESM(require("react"), 1);
var rowButtonStyle = {
  background: "transparent",
  color: "inherit",
  border: "1px solid rgba(127,127,127,0.5)",
  borderRadius: 6,
  padding: "2px 8px",
  cursor: "pointer",
  fontSize: 12
};
function DialogShell(props) {
  const { title, ariaLabel, onClose, children, footer, width } = props;
  React15.useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);
  return /* @__PURE__ */ React15.createElement("div", { style: {
    position: "fixed",
    inset: 0,
    zIndex: 2147483647,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(0,0,0,0.45)",
    padding: 24,
    boxSizing: "border-box"
  } }, /* @__PURE__ */ React15.createElement(
    "div",
    {
      role: "dialog",
      "aria-modal": "true",
      "aria-label": ariaLabel ?? title,
      style: {
        width: width ?? "min(560px, 100%)",
        maxHeight: "80vh",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 10,
        background: "var(--dsw-alias-bg-base, #1e1e22)",
        color: "inherit",
        border: "1px solid rgba(127,127,127,0.4)",
        borderRadius: 8,
        padding: "14px 16px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        fontSize: 13
      }
    },
    /* @__PURE__ */ React15.createElement("h3", { style: { margin: 0, fontSize: 15, fontWeight: 600 } }, title),
    children,
    footer !== void 0 ? /* @__PURE__ */ React15.createElement("div", { style: { display: "flex", gap: 8, justifyContent: "flex-end" } }, footer) : null
  ));
}
function dialogLoadState(phase, loadError, onRetry, t) {
  if (phase === "loading") return /* @__PURE__ */ React15.createElement("div", { style: { opacity: 0.6 } }, t("dlgLoading"));
  if (phase === "error") {
    return /* @__PURE__ */ React15.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-start" } }, /* @__PURE__ */ React15.createElement("div", { style: { color: "#ef4444", fontSize: 12 } }, t("dlgLoadError"), loadError), /* @__PURE__ */ React15.createElement("button", { type: "button", style: buttonStyle, onClick: onRetry }, t("retry")));
  }
  return null;
}

// src/plugin-client/dialogs/env-dialog.tsx
var KEY_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
var RESERVED_KEYS = ["DSH_HOME", "DSH_AGENTS_HOME", "PATH"];
var CONTROL_CHAR_PATTERN = /[\u0000-\u001f\u007f]/;
var MONO_FONT_FAMILY = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
function EnvDialog(props) {
  const { transportType, onClose, t } = props;
  const [rows, setRows] = React16.useState([]);
  const [loadPhase, setLoadPhase] = React16.useState("loading");
  const [loadError, setLoadError] = React16.useState("");
  const [saveError, setSaveError] = React16.useState("");
  const [busy, setBusy] = React16.useState(false);
  const [reloadTick, setReloadTick] = React16.useState(0);
  React16.useEffect(() => {
    let stopped = false;
    setLoadPhase("loading");
    setLoadError("");
    void fetchAdvanced(transportType).then((advanced) => {
      if (stopped) return;
      const entries = Object.entries(advanced.env);
      setRows(entries.length > 0 ? entries.map(([name2, value]) => ({ name: name2, value })) : [{ name: "", value: "" }]);
      setLoadPhase("ready");
    }).catch((error) => {
      if (stopped) return;
      setLoadError(messageOf(error));
      setLoadPhase("error");
    });
    return () => {
      stopped = true;
    };
  }, [transportType, reloadTick]);
  const onSave = async () => {
    if (busy || loadPhase !== "ready") return;
    setSaveError("");
    const filled = rows.filter((row) => row.name.trim() !== "");
    const env = {};
    for (const row of filled) {
      const name2 = row.name.trim();
      if (!KEY_NAME_PATTERN.test(name2)) {
        setSaveError(`${t("envInvalidKey")}${name2}`);
        return;
      }
      if (RESERVED_KEYS.includes(name2)) {
        setSaveError(`${t("envReservedKey")}${name2}`);
        return;
      }
      if (Object.hasOwn(env, name2)) {
        setSaveError(`${t("envDuplicateKey")}${name2}`);
        return;
      }
      if (CONTROL_CHAR_PATTERN.test(row.value)) {
        setSaveError(`${t("envInvalidValue")}${name2}`);
        return;
      }
      env[name2] = row.value;
    }
    setBusy(true);
    try {
      await postAdvanced(transportType, { env });
      onClose();
    } catch (error) {
      setSaveError(messageOf(error));
    } finally {
      setBusy(false);
    }
  };
  const updateRow = (index, patch) => {
    setRows((prev) => prev.map((row, i) => i === index ? { ...row, ...patch } : row));
  };
  const removeRow = (index) => {
    setRows((prev) => prev.filter((_, i) => i !== index));
  };
  const addRow = () => {
    setRows((prev) => [...prev, { name: "", value: "" }]);
  };
  return /* @__PURE__ */ React16.createElement(
    DialogShell,
    {
      title: t("envDialogTitle"),
      onClose,
      footer: /* @__PURE__ */ React16.createElement(React16.Fragment, null, /* @__PURE__ */ React16.createElement("button", { type: "button", style: buttonStyle, disabled: busy, onClick: onClose }, t("dlgCancel")), /* @__PURE__ */ React16.createElement(
        "button",
        {
          type: "button",
          style: { ...buttonStyle, fontWeight: 600 },
          disabled: busy || loadPhase !== "ready",
          onClick: () => {
            void onSave();
          }
        },
        busy ? t("dlgSaving") : t("dlgSave")
      ))
    },
    /* @__PURE__ */ React16.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("envDialogHint")),
    /* @__PURE__ */ React16.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("envDialogDomainHint")),
    dialogLoadState(loadPhase, loadError, () => {
      setReloadTick((value) => value + 1);
    }, t),
    loadPhase === "ready" ? /* @__PURE__ */ React16.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, rows.map((row, index) => /* @__PURE__ */ React16.createElement("div", { key: index, style: { display: "flex", gap: 6, alignItems: "center" } }, /* @__PURE__ */ React16.createElement(
      "input",
      {
        value: row.name,
        placeholder: t("envKey"),
        spellCheck: false,
        style: { ...inputStyle, flex: "0 0 38%", fontFamily: MONO_FONT_FAMILY },
        onChange: (event) => updateRow(index, { name: event.target.value })
      }
    ), /* @__PURE__ */ React16.createElement(
      "input",
      {
        value: row.value,
        placeholder: t("envValue"),
        spellCheck: false,
        style: { ...inputStyle, flex: 1, fontFamily: MONO_FONT_FAMILY },
        onChange: (event) => updateRow(index, { value: event.target.value })
      }
    ), /* @__PURE__ */ React16.createElement(
      "button",
      {
        type: "button",
        style: rowButtonStyle,
        title: t("envRemoveRow"),
        onClick: () => removeRow(index)
      },
      "\u2715"
    ))), /* @__PURE__ */ React16.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React16.createElement("button", { type: "button", style: rowButtonStyle, onClick: addRow }, "+ ", t("envAddRow")), /* @__PURE__ */ React16.createElement("span", { style: { fontSize: 11, opacity: 0.6 } }, t("envSkipHint")))) : null,
    /* @__PURE__ */ React16.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("envDialogApplyHint")),
    saveError !== "" ? /* @__PURE__ */ React16.createElement("div", { style: { color: "#ef4444", fontSize: 12 } }, t("dlgSaveError"), saveError) : null
  );
}

// src/plugin-client/dialogs/proxy-dialog.tsx
var React17 = __toESM(require("react"), 1);
function ProxyDialog(props) {
  const { onClose, t } = props;
  const [proxy, setProxy] = React17.useState("");
  const [loadPhase, setLoadPhase] = React17.useState("loading");
  const [loadError, setLoadError] = React17.useState("");
  const [saveError, setSaveError] = React17.useState("");
  const [busy, setBusy] = React17.useState(false);
  const [reloadTick, setReloadTick] = React17.useState(0);
  React17.useEffect(() => {
    let stopped = false;
    setLoadPhase("loading");
    setLoadError("");
    void fetchAdvanced("ssh").then((advanced) => {
      if (stopped) return;
      setProxy(advanced.proxy ?? "");
      setLoadPhase("ready");
    }).catch((error) => {
      if (stopped) return;
      setLoadError(messageOf(error));
      setLoadPhase("error");
    });
    return () => {
      stopped = true;
    };
  }, [reloadTick]);
  const onSave = async () => {
    if (busy || loadPhase !== "ready") return;
    setSaveError("");
    setBusy(true);
    try {
      await postAdvanced("ssh", { proxy: proxy.trim() });
      onClose();
    } catch (error) {
      setSaveError(messageOf(error));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ React17.createElement(
    DialogShell,
    {
      title: t("proxyDialogTitle"),
      onClose,
      footer: /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement("button", { type: "button", style: buttonStyle, disabled: busy, onClick: onClose }, t("dlgCancel")), /* @__PURE__ */ React17.createElement(
        "button",
        {
          type: "button",
          style: { ...buttonStyle, fontWeight: 600 },
          disabled: busy || loadPhase !== "ready",
          onClick: () => {
            void onSave();
          }
        },
        busy ? t("dlgSaving") : t("dlgSave")
      ))
    },
    /* @__PURE__ */ React17.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("proxyDialogHint")),
    dialogLoadState(loadPhase, loadError, () => {
      setReloadTick((value) => value + 1);
    }, t),
    loadPhase === "ready" ? /* @__PURE__ */ React17.createElement(
      "input",
      {
        value: proxy,
        placeholder: t("proxyPlaceholder"),
        spellCheck: false,
        style: inputStyle,
        onChange: (event) => setProxy(event.target.value)
      }
    ) : null,
    /* @__PURE__ */ React17.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("proxyDialogApplyHint")),
    saveError !== "" ? /* @__PURE__ */ React17.createElement("div", { style: { color: "#ef4444", fontSize: 12 } }, t("dlgSaveError"), saveError) : null
  );
}

// src/plugin-client/dialogs/jump-host-dialog.tsx
var React18 = __toESM(require("react"), 1);
var MONO_FONT_FAMILY2 = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
var AD_HOC_HOST_RE = /^([^@\s]+)@([^@\s]+?)(?::(\d+))?$/;
function JumpHostDialog(props) {
  const { hostValue, hosts, onClose, onSaved, t } = props;
  const trimmed = hostValue.trim();
  const configHost = trimmed !== "" ? hosts.find((item) => item.alias.toLowerCase() === trimmed.toLowerCase()) : void 0;
  const isAdHoc = configHost === void 0 && trimmed !== "" && AD_HOC_HOST_RE.test(trimmed);
  const mode = configHost !== void 0 ? "config" : isAdHoc ? "adHoc" : "unknown";
  const [rows, setRows] = React18.useState([]);
  const [loadPhase, setLoadPhase] = React18.useState("loading");
  const [loadError, setLoadError] = React18.useState("");
  const [saveError, setSaveError] = React18.useState("");
  const [busy, setBusy] = React18.useState(false);
  const [reloadTick, setReloadTick] = React18.useState(0);
  React18.useEffect(() => {
    if (mode !== "adHoc") return;
    let stopped = false;
    setLoadPhase("loading");
    setLoadError("");
    void fetchAdvanced("ssh").then((advanced) => {
      if (stopped) return;
      const stored = advanced.jumpHosts ?? [];
      setRows(stored.length > 0 ? stored.map((entry) => ({
        target: entry.target,
        identityFile: entry.identityFile ?? "",
        password: ""
      })) : [{ target: "", identityFile: "", password: "" }]);
      setLoadPhase("ready");
    }).catch((error) => {
      if (stopped) return;
      setLoadError(messageOf(error));
      setLoadPhase("error");
    });
    return () => {
      stopped = true;
    };
  }, [mode, reloadTick]);
  const updateRow = (index, patch) => {
    setRows((prev) => prev.map((row, i) => i === index ? { ...row, ...patch } : row));
  };
  const removeRow = (index) => {
    setRows((prev) => prev.filter((_, i) => i !== index));
  };
  const addRow = () => {
    setRows((prev) => [...prev, { target: "", identityFile: "", password: "" }]);
  };
  const onSave = async () => {
    if (busy || loadPhase !== "ready") return;
    setSaveError("");
    const filled = rows.filter((row) => row.target.trim() !== "");
    for (const row of filled) {
      if (/\s/.test(row.target.trim())) {
        setSaveError(`${t("jumpTarget")}\uFF1A${row.target.trim()}`);
        return;
      }
    }
    const stored = filled.map((row) => ({
      target: row.target.trim(),
      ...row.identityFile.trim() !== "" ? { identityFile: row.identityFile.trim() } : {}
    }));
    setBusy(true);
    try {
      await postAdvanced("ssh", { jumpHosts: stored });
      onSaved(filled.map((row) => ({
        target: row.target.trim(),
        ...row.identityFile.trim() !== "" ? { identityFile: row.identityFile.trim() } : {},
        ...row.password !== "" ? { password: row.password } : {}
      })));
      onClose();
    } catch (error) {
      setSaveError(messageOf(error));
    } finally {
      setBusy(false);
    }
  };
  if (mode === "config") {
    const chain = configHost?.jumpChain;
    return /* @__PURE__ */ React18.createElement(
      DialogShell,
      {
        title: `${t("jumpDialogTitle")}\uFF1A${configHost?.alias ?? ""}`,
        onClose,
        footer: /* @__PURE__ */ React18.createElement("button", { type: "button", style: buttonStyle, onClick: onClose }, t("dlgClose"))
      },
      /* @__PURE__ */ React18.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("jumpConfigHint")),
      configHost?.hasProxyJump !== true ? /* @__PURE__ */ React18.createElement("div", { style: { opacity: 0.7 } }, t("jumpNoChain")) : chain !== void 0 && chain.length > 0 ? /* @__PURE__ */ React18.createElement("ol", { style: { margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 4 } }, chain.map((hop, index) => /* @__PURE__ */ React18.createElement("li", { key: index, style: { fontFamily: MONO_FONT_FAMILY2, fontSize: 12 } }, hop.username !== "" ? `${hop.username}@` : "", hop.host, ":", hop.port))) : (
        // 有 ProxyJump 但链解析失败（坏引用）：显示原文供排查
        /* @__PURE__ */ React18.createElement("div", { style: { fontFamily: MONO_FONT_FAMILY2, fontSize: 12, opacity: 0.8 } }, configHost?.proxyJump)
      )
    );
  }
  if (mode === "unknown") {
    return /* @__PURE__ */ React18.createElement(
      DialogShell,
      {
        title: t("jumpDialogTitle"),
        onClose,
        footer: /* @__PURE__ */ React18.createElement("button", { type: "button", style: buttonStyle, onClick: onClose }, t("dlgClose"))
      },
      /* @__PURE__ */ React18.createElement("div", { style: { opacity: 0.7 } }, t("jumpUnknownHost"))
    );
  }
  return /* @__PURE__ */ React18.createElement(
    DialogShell,
    {
      title: `${t("jumpDialogTitle")}\uFF1A${trimmed}`,
      onClose,
      footer: /* @__PURE__ */ React18.createElement(React18.Fragment, null, /* @__PURE__ */ React18.createElement("button", { type: "button", style: buttonStyle, disabled: busy, onClick: onClose }, t("dlgCancel")), /* @__PURE__ */ React18.createElement(
        "button",
        {
          type: "button",
          style: { ...buttonStyle, fontWeight: 600 },
          disabled: busy || loadPhase !== "ready",
          onClick: () => {
            void onSave();
          }
        },
        busy ? t("dlgSaving") : t("dlgSave")
      ))
    },
    /* @__PURE__ */ React18.createElement("div", { style: { fontSize: 12, opacity: 0.7, lineHeight: 1.5 } }, t("jumpDirectHint")),
    dialogLoadState(loadPhase, loadError, () => {
      setReloadTick((value) => value + 1);
    }, t),
    loadPhase === "ready" ? /* @__PURE__ */ React18.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 6 } }, rows.map((row, index) => /* @__PURE__ */ React18.createElement("div", { key: index, style: { display: "flex", flexDirection: "column", gap: 3 } }, /* @__PURE__ */ React18.createElement("div", { style: { display: "flex", gap: 6, alignItems: "center" } }, /* @__PURE__ */ React18.createElement(
      "input",
      {
        value: row.target,
        placeholder: t("jumpTarget"),
        spellCheck: false,
        style: { ...inputStyle, flex: 1, fontFamily: MONO_FONT_FAMILY2 },
        onChange: (event) => updateRow(index, { target: event.target.value })
      }
    ), /* @__PURE__ */ React18.createElement(
      "button",
      {
        type: "button",
        style: rowButtonStyle,
        title: t("jumpRemoveRow"),
        onClick: () => removeRow(index)
      },
      "\u2715"
    )), /* @__PURE__ */ React18.createElement("div", { style: { display: "flex", gap: 6 } }, /* @__PURE__ */ React18.createElement(
      "input",
      {
        value: row.identityFile,
        placeholder: t("jumpIdentity"),
        spellCheck: false,
        style: { ...inputStyle, flex: 1, fontSize: 12 },
        onChange: (event) => updateRow(index, { identityFile: event.target.value })
      }
    ), /* @__PURE__ */ React18.createElement(
      "input",
      {
        type: "password",
        value: row.password,
        placeholder: t("jumpPassword"),
        autoComplete: "off",
        style: { ...inputStyle, flex: "0 0 32%", fontSize: 12 },
        onChange: (event) => updateRow(index, { password: event.target.value })
      }
    )))), /* @__PURE__ */ React18.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React18.createElement("button", { type: "button", style: rowButtonStyle, onClick: addRow }, "+ ", t("jumpAddRow"))), /* @__PURE__ */ React18.createElement("div", { style: { fontSize: 11, opacity: 0.6 } }, t("jumpPasswordHint"))) : null,
    saveError !== "" ? /* @__PURE__ */ React18.createElement("div", { style: { color: "#ef4444", fontSize: 12 } }, t("dlgSaveError"), saveError) : null
  );
}

// src/plugin-client/runtime-options.ts
function formRuntimeOverrides(mode, nodePath, existingRegistry, autoRegistry) {
  if (mode === "offline") return {};
  const registry = (mode === "existing" ? existingRegistry : autoRegistry).trim();
  return {
    ...mode === "existing" && nodePath.trim() !== "" ? { nodePath: nodePath.trim() } : {},
    ...registry !== "" ? { npmRegistry: registry } : {}
  };
}

// src/plugin-client/constants.ts
var SESSIONS_POLL_MS = 2e3;
var LOG_POLL_MS = 1500;
var HANDOFF_COUNTDOWN_SECONDS = 3;
var DESKTOP = isDesktopShell();

// src/plugin-client/ui/icons.tsx
var React19 = __toESM(require("react"), 1);
var SIZE = 16;
function renderSvg(props, children) {
  const size = props.size ?? SIZE;
  return /* @__PURE__ */ React19.createElement(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 16 16",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.5",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      focusable: "false"
    },
    children
  );
}
function IconRefresh(props = {}) {
  return renderSvg(props, /* @__PURE__ */ React19.createElement(React19.Fragment, null, /* @__PURE__ */ React19.createElement("path", { d: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9" }), /* @__PURE__ */ React19.createElement("path", { d: "M13.5 2.5v3h-3" })));
}

// src/plugin-client/field.tsx
var React20 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/form.module.css
var form_default = { "form": "dre-form_4f60da", "fields": "dre-fields_4f60da", "field": "dre-field_4f60da", "label": "dre-label_4f60da", "helper": "dre-helper_4f60da", "fieldError": "dre-fieldError_4f60da", "inlineRow": "dre-inlineRow_4f60da", "select": "dre-select_4f60da", "check": "dre-check_4f60da", "disclosure": "dre-disclosure_4f60da", "summary": "dre-summary_4f60da", "chevron": "dre-chevron_4f60da", "disclosureBody": "dre-disclosureBody_4f60da", "dialogEntries": "dre-dialogEntries_4f60da", "footer": "dre-footer_4f60da", "formError": "dre-formError_4f60da" };

// src/plugin-client/field.tsx
function Field(props) {
  const { label, children, helper, error, className } = props;
  const id = React20.useId();
  const hasError = error !== void 0 && error !== "";
  const describedBy = hasError ? `${id}-error` : helper !== void 0 ? `${id}-helper` : "";
  return /* @__PURE__ */ React20.createElement("div", { className: cx(form_default.field, className), "data-invalid": hasError || void 0 }, /* @__PURE__ */ React20.createElement("label", { className: form_default.label, htmlFor: id }, label), children({ id, describedBy }), hasError && error !== void 0 ? /* @__PURE__ */ React20.createElement("p", { id: `${id}-error`, className: form_default.fieldError, role: "alert" }, error) : helper !== void 0 ? /* @__PURE__ */ React20.createElement("p", { id: `${id}-helper`, className: form_default.helper }, helper) : null);
}

// src/plugin-client/ssh-connect-form.tsx
var LAST_CWD_KEY_PREFIX = "dsh-remote-explorer:lastCwd:";
var DSH_VERSION_KEY = "dsh-remote-explorer:dshVersion:ssh";
var NODE_VERSION_KEY = "dsh-remote-explorer:nodeVersion:ssh";
var AD_HOC_HOST_RE2 = /^([^@\s]+)@([^@\s]+?)(?::(\d+))?$/;
function SshConnectForm(props) {
  const { t, hosts, connectedHostAliases, onConnected, onDisconnectHost, onRefreshHosts } = props;
  const [host, setHost] = React21.useState("");
  const [cwd, setCwd] = React21.useState("");
  const [password, setPassword] = React21.useState("");
  const [privateKey, setPrivateKey] = React21.useState("");
  const [localPort, setLocalPort] = React21.useState("");
  const [nodeVersion, setNodeVersion] = React21.useState(() => {
    try {
      return localStorage.getItem(NODE_VERSION_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [dshVersion, setDshVersion] = React21.useState(() => {
    try {
      return localStorage.getItem(DSH_VERSION_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [forceRestart, setForceRestart] = React21.useState(false);
  const [refreshMirrors, setRefreshMirrors] = React21.useState(false);
  const [localResourceDownload, setLocalResourceDownload] = React21.useState("auto");
  const [deploymentMode, setDeploymentMode] = React21.useState(void 0);
  const [nodePath, setNodePath] = React21.useState("");
  const [npmRegistry, setNpmRegistry] = React21.useState("");
  const [autoNpmRegistry, setAutoNpmRegistry] = React21.useState("");
  const [busy, setBusy] = React21.useState(false);
  const [formError, setFormError] = React21.useState("");
  const detailsRef = React21.useRef(null);
  const [openDialog, setOpenDialog] = React21.useState(null);
  const closeDialog = React21.useCallback(() => {
    setOpenDialog(null);
  }, []);
  const [jumpEntries, setJumpEntries] = React21.useState(void 0);
  const dshVersions = useDshVersions();
  const nodeVersions = useNodeVersions();
  React21.useEffect(() => {
    let cancelled = false;
    void fetchAdvanced("ssh").then((payload) => {
      if (cancelled) return;
      if (payload.localResourceDownload !== void 0) {
        setLocalResourceDownload(payload.localResourceDownload);
      }
      if (payload.deploymentMode !== void 0) setDeploymentMode(payload.deploymentMode);
      if (payload.nodePath !== void 0) setNodePath(payload.nodePath);
      if (payload.npmRegistry !== void 0) setNpmRegistry(payload.npmRegistry);
    }).catch(() => {
    });
    return () => {
      cancelled = true;
    };
  }, []);
  const onLocalResourceDownloadChange = (mode) => {
    setLocalResourceDownload(mode);
    void postAdvanced("ssh", { localResourceDownload: mode }).catch((error) => {
      setFormError(`${t("dlgSaveError")}${messageOf(error)}`);
    });
  };
  const onDeploymentModeChange = (mode) => {
    setDeploymentMode(mode);
    void postAdvanced("ssh", { deploymentMode: mode }).catch((error) => {
      setFormError(`${t("dlgSaveError")}${messageOf(error)}`);
    });
  };
  const hostIsAdHoc = (value) => {
    const trimmed = value.trim();
    if (trimmed === "") return false;
    if (AD_HOC_HOST_RE2.test(trimmed) === false) return false;
    return !hosts.some((item) => item.alias.toLowerCase() === trimmed.toLowerCase());
  };
  const onHostChange = (value) => {
    setHost(value);
    try {
      setCwd(localStorage.getItem(`${LAST_CWD_KEY_PREFIX}${value}`) ?? "");
    } catch {
    }
  };
  const onConnect = async (mode) => {
    if (host.trim() === "" || busy) return;
    if (deploymentMode === "existing" && npmRegistry.trim() === "") {
      setFormError(t("npmRegistryRequired"));
      if (detailsRef.current !== null) detailsRef.current.open = true;
      return;
    }
    setBusy(true);
    setFormError("");
    try {
      const port = Number.parseInt(localPort, 10);
      try {
        await postAdvanced("ssh", {
          ...deploymentMode !== void 0 ? { deploymentMode } : {},
          // auto 模式不覆盖此前保存的 existing 配置，方便来回切换
          ...deploymentMode === "existing" ? { nodePath: nodePath.trim(), npmRegistry: npmRegistry.trim() } : {}
        });
      } catch {
      }
      const session = await postConnect({
        hostAlias: host.trim(),
        ...cwd.trim() !== "" ? { cwd: cwd.trim() } : {},
        ...password !== "" ? { password } : {},
        ...privateKey.trim() !== "" ? { privateKey: privateKey.trim() } : {},
        ...Number.isFinite(port) && port > 0 ? { localPort: port } : {},
        ...nodeVersion.trim() !== "" ? { nodeVersion: nodeVersion.trim() } : {},
        ...dshVersion.trim() !== "" ? { dshVersion: dshVersion.trim() } : {},
        // 总是带上当前选择：写回 /advanced 失败时这里仍能保证「用户看到什么就
        // 用什么」（请求值优先于宿主存储值）
        localResourceDownload,
        ...deploymentMode !== void 0 ? { deploymentMode } : {},
        ...formRuntimeOverrides(deploymentMode, nodePath, npmRegistry, autoNpmRegistry),
        forceRestart,
        refreshMirrors,
        // 跳板机条目：仅直连目标携带（分流规则见文件头）；面板未配置过弹窗
        // 时不带（宿主回落全局存储的持久化子集）
        ...hostIsAdHoc(host) && jumpEntries !== void 0 && jumpEntries.length > 0 ? { jumpHosts: jumpEntries } : {},
        // 管理页 origin：浏览器端给真实 origin（handoff「返回」同标签导航回
        // 管理页）；桌面端给假意图 origin——webview 策略拒绝导航回应用
        // origin，改用这个 origin 让 handoff 三个动作变成可被整窗浮层拦截
        // 的意图信号（见 remote-window.tsx 文件头）
        managerUrl: DESKTOP ? OVERLAY_INTENT_ORIGIN : window.location.origin
      });
      try {
        localStorage.setItem(`${LAST_CWD_KEY_PREFIX}${host.trim()}`, cwd.trim());
        localStorage.setItem(DSH_VERSION_KEY, dshVersion.trim());
        localStorage.setItem(NODE_VERSION_KEY, nodeVersion.trim());
      } catch {
      }
      onConnected(session, mode);
    } catch (error) {
      setFormError(messageOf(error));
    } finally {
      setPassword("");
      setJumpEntries((prev) => prev === void 0 ? void 0 : stripJumpPasswords(prev));
      setBusy(false);
    }
  };
  const registryError = deploymentMode === "existing" && npmRegistry.trim() === "" ? t("npmRegistryRequired") : void 0;
  return /* @__PURE__ */ React21.createElement("section", { className: form_default.form }, /* @__PURE__ */ React21.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React21.createElement(Field, { label: t("host"), helper: t("hostHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React21.createElement("span", { className: form_default.inlineRow }, /* @__PURE__ */ React21.createElement(
    HostPicker,
    {
      id,
      describedBy,
      value: host,
      onChange: onHostChange,
      hosts,
      connectedHosts: connectedHostAliases,
      t
    }
  ), /* @__PURE__ */ React21.createElement(
    Button,
    {
      variant: "ghost",
      size: "sm",
      "aria-label": t("refreshHosts"),
      icon: /* @__PURE__ */ React21.createElement(IconRefresh, null),
      title: t("refreshHosts"),
      onClick: onRefreshHosts
    }
  ))), /* @__PURE__ */ React21.createElement(Field, { label: t("cwd"), helper: t("cwdHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: cwd,
      placeholder: t("cwdPlaceholder"),
      onChange: (event) => setCwd(event.target.value)
    }
  )), /* @__PURE__ */ React21.createElement(Field, { label: t("password"), helper: t("passwordWarning") }, ({ id, describedBy }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      type: "password",
      autoComplete: "off",
      value: password,
      onChange: (event) => setPassword(event.target.value)
    }
  ))), /* @__PURE__ */ React21.createElement("details", { ref: detailsRef, className: form_default.disclosure }, /* @__PURE__ */ React21.createElement("summary", { className: form_default.summary }, /* @__PURE__ */ React21.createElement("span", { className: form_default.chevron, "aria-hidden": "true" }), t("advanced")), /* @__PURE__ */ React21.createElement("div", { className: form_default.disclosureBody }, /* @__PURE__ */ React21.createElement("div", { className: form_default.dialogEntries }, /* @__PURE__ */ React21.createElement(Button, { variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("jump");
  } }, t("advancedJump")), /* @__PURE__ */ React21.createElement(Button, { variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("env");
  } }, t("advancedEnv")), /* @__PURE__ */ React21.createElement(Button, { variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("proxy");
  } }, t("advancedProxy"))), /* @__PURE__ */ React21.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React21.createElement(Field, { label: t("privateKey") }, ({ id }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      mono: true,
      value: privateKey,
      placeholder: "~/.ssh/id_ed25519",
      onChange: (event) => setPrivateKey(event.target.value)
    }
  )), /* @__PURE__ */ React21.createElement(Field, { label: t("localPort") }, ({ id }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      inputMode: "numeric",
      value: localPort,
      placeholder: "0",
      onChange: (event) => setLocalPort(event.target.value)
    }
  )), /* @__PURE__ */ React21.createElement(Field, { label: t("nodeVersion") }, ({ id }) => /* @__PURE__ */ React21.createElement(
    VersionPicker,
    {
      id,
      value: nodeVersion,
      onChange: setNodeVersion,
      versions: nodeVersions,
      placeholder: nodeVersions[0] ?? "v24"
    }
  )), /* @__PURE__ */ React21.createElement(Field, { label: t("dshVersion") }, ({ id }) => /* @__PURE__ */ React21.createElement(VersionPicker, { id, value: dshVersion, onChange: setDshVersion, versions: dshVersions })), /* @__PURE__ */ React21.createElement(Field, { label: t("deploymentMode") }, ({ id }) => /* @__PURE__ */ React21.createElement(
    "select",
    {
      id,
      className: form_default.select,
      value: deploymentMode ?? "auto",
      onChange: (event) => {
        onDeploymentModeChange(event.target.value);
      }
    },
    /* @__PURE__ */ React21.createElement("option", { value: "auto" }, t("deploymentModeAuto")),
    /* @__PURE__ */ React21.createElement("option", { value: "existing" }, t("deploymentModeExisting")),
    /* @__PURE__ */ React21.createElement("option", { value: "offline" }, t("deploymentModeOffline"))
  )), deploymentMode === "existing" ? /* @__PURE__ */ React21.createElement(Field, { label: t("existingNodePath") }, ({ id }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      mono: true,
      value: nodePath,
      placeholder: "/opt/node/bin/node",
      onChange: (event) => setNodePath(event.target.value)
    }
  )) : null, deploymentMode !== "offline" ? /* @__PURE__ */ React21.createElement(Field, { label: t("npmRegistry"), error: registryError }, ({ id, describedBy }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: deploymentMode === "existing" ? npmRegistry : autoNpmRegistry,
      placeholder: "https://nexus.example.com/repository/npm/",
      onChange: (event) => deploymentMode === "existing" ? setNpmRegistry(event.target.value) : setAutoNpmRegistry(event.target.value)
    }
  )) : null, /* @__PURE__ */ React21.createElement(Field, { label: t("localResourceDownload") }, ({ id }) => /* @__PURE__ */ React21.createElement(
    "select",
    {
      id,
      className: form_default.select,
      value: localResourceDownload,
      onChange: (event) => {
        onLocalResourceDownloadChange(event.target.value);
      }
    },
    /* @__PURE__ */ React21.createElement("option", { value: "auto" }, t("localResourceDownloadAuto")),
    /* @__PURE__ */ React21.createElement("option", { value: "always" }, t("localResourceDownloadAlways")),
    /* @__PURE__ */ React21.createElement("option", { value: "off" }, t("localResourceDownloadOff"))
  )), /* @__PURE__ */ React21.createElement("label", { className: form_default.check }, /* @__PURE__ */ React21.createElement(
    "input",
    {
      type: "checkbox",
      checked: forceRestart,
      onChange: (event) => setForceRestart(event.target.checked)
    }
  ), t("forceRestart")), /* @__PURE__ */ React21.createElement("label", { className: form_default.check }, /* @__PURE__ */ React21.createElement(
    "input",
    {
      type: "checkbox",
      checked: refreshMirrors,
      onChange: (event) => setRefreshMirrors(event.target.checked)
    }
  ), t("refreshMirrors"))))), /* @__PURE__ */ React21.createElement("div", { className: form_default.footer }, host.trim() !== "" && connectedHostAliases.has(host.trim()) ? (
    // 选中已连接主机：按钮组整体切换为「断开」（含连接中与外部视图的
    // 主机都算已连接；断开逻辑在面板层——需要会话表数据）
    /* @__PURE__ */ React21.createElement(Button, { variant: "danger", disabled: busy, onClick: () => {
      void onDisconnectHost(host.trim());
    } }, busy ? t("connecting") : t("disconnect"))
  ) : DESKTOP ? (
    // 桌面端单入口：就绪后开整窗浮动桌面（桌面壳无跨 origin 导航能力）
    /* @__PURE__ */ React21.createElement(
      Button,
      {
        variant: "primary",
        disabled: busy || host.trim() === "",
        onClick: () => {
          void onConnect("window");
        }
      },
      busy ? t("connecting") : t("connectWindow")
    )
  ) : (
    // 浏览器端双入口（VS Code 语义）：当前标签 = 就绪后同标签切入；新标签 = 本页留守管理
    /* @__PURE__ */ React21.createElement(React21.Fragment, null, /* @__PURE__ */ React21.createElement(
      Button,
      {
        variant: "primary",
        disabled: busy || host.trim() === "",
        onClick: () => {
          void onConnect("current");
        }
      },
      busy ? t("connecting") : t("connectCurrent")
    ), /* @__PURE__ */ React21.createElement(
      Button,
      {
        variant: "outline",
        disabled: busy || host.trim() === "",
        onClick: () => {
          void onConnect("new");
        }
      },
      t("connectNew")
    ))
  ), formError !== "" ? /* @__PURE__ */ React21.createElement("p", { className: form_default.formError, role: "alert" }, t("connectError"), "\uFF1A", formError) : null), openDialog === "jump" ? /* @__PURE__ */ React21.createElement(
    JumpHostDialog,
    {
      hostValue: host,
      hosts,
      onClose: closeDialog,
      onSaved: (entries) => {
        setJumpEntries(entries);
      },
      t
    }
  ) : null, openDialog === "env" ? /* @__PURE__ */ React21.createElement(EnvDialog, { transportType: "ssh", onClose: closeDialog, t }) : null, openDialog === "proxy" ? /* @__PURE__ */ React21.createElement(ProxyDialog, { onClose: closeDialog, t }) : null);
}
function stripJumpPasswords(entries) {
  return entries.map((entry) => ({
    target: entry.target,
    ...entry.identityFile !== void 0 ? { identityFile: entry.identityFile } : {}
  }));
}

// src/plugin-client/log-view.tsx
var React22 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/log.module.css
var log_default = { "log": "dre-log_b18c3b", "empty": "dre-empty_b18c3b", "time": "dre-time_b18c3b", "kind": "dre-kind_b18c3b", "line": "dre-line_b18c3b" };

// src/plugin-client/log-view.tsx
var STICK_THRESHOLD_PX = 40;
var KIND_LABEL_KEYS = {
  info: "logKindInfo",
  state: "logKindState",
  warn: "logKindWarn",
  error: "logKindError"
};
function formatClock(iso) {
  const at = new Date(iso);
  if (Number.isNaN(at.getTime())) return "--:--:--";
  const pad2 = (value) => String(value).padStart(2, "0");
  return `${pad2(at.getHours())}:${pad2(at.getMinutes())}:${pad2(at.getSeconds())}`;
}
function LogView(props) {
  const { log: log2, selectedId, t } = props;
  const boxRef = React22.useRef(null);
  const stickRef = React22.useRef(true);
  React22.useEffect(() => {
    const box = boxRef.current;
    if (box === null) return void 0;
    const onScroll = () => {
      stickRef.current = box.scrollHeight - box.scrollTop - box.clientHeight < STICK_THRESHOLD_PX;
    };
    box.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      box.removeEventListener("scroll", onScroll);
    };
  }, []);
  React22.useEffect(() => {
    stickRef.current = true;
  }, [selectedId]);
  React22.useEffect(() => {
    const box = boxRef.current;
    if (box === null || !stickRef.current) return;
    box.scrollTop = box.scrollHeight;
  }, [log2]);
  return /* @__PURE__ */ React22.createElement(
    "div",
    {
      ref: boxRef,
      className: log_default.log,
      role: "log",
      "aria-live": "polite",
      "aria-relevant": "additions",
      "aria-label": t("log"),
      tabIndex: 0
    },
    selectedId === null ? /* @__PURE__ */ React22.createElement("span", { className: log_default.empty }, t("logEmpty")) : log2.length === 0 ? /* @__PURE__ */ React22.createElement("span", { className: log_default.empty }, t("logPending")) : log2.map((entry) => /* @__PURE__ */ React22.createElement("div", { key: entry.seq, className: log_default.line, "data-kind": entry.kind }, /* @__PURE__ */ React22.createElement("span", { className: log_default.time }, formatClock(entry.ts)), " ", /* @__PURE__ */ React22.createElement("span", { className: log_default.kind }, "[", t(KIND_LABEL_KEYS[entry.kind]), "]"), " ", entry.text))
  );
}

// src/plugin-client/use-session-polling.ts
var React23 = __toESM(require("react"), 1);
function useSessionPolling(options) {
  const { onSessionReady, onSessionError } = options;
  const [sessions, setSessions] = React23.useState([]);
  const [loadError, setLoadError] = React23.useState("");
  const [selectedId, setSelectedId] = React23.useState(null);
  const [log2, setLog] = React23.useState([]);
  const lastSeq = React23.useRef(0);
  const pendingNav = React23.useRef(null);
  const [countdown, setCountdown] = React23.useState(null);
  const onSessionReadyRef = React23.useRef(onSessionReady);
  onSessionReadyRef.current = onSessionReady;
  const onSessionErrorRef = React23.useRef(onSessionError);
  onSessionErrorRef.current = onSessionError;
  React23.useEffect(() => {
    let stopped = false;
    const tick = async () => {
      try {
        const next = await fetchSessions();
        if (stopped) return;
        setSessions(next);
        setLoadError("");
        const pending = pendingNav.current;
        if (pending !== null) {
          const ready = next.find((item) => item.sessionId === pending.sessionId && !item.connecting && item.url !== void 0);
          if (ready?.url !== void 0) {
            onSessionReadyRef.current?.(ready);
            pendingNav.current = null;
          } else if (next.some((item) => item.sessionId === pending.sessionId && item.connectError !== void 0)) {
            onSessionErrorRef.current?.(pending.sessionId);
            pendingNav.current = null;
          }
        }
      } catch (error) {
        if (!stopped) setLoadError(messageOf(error));
      }
    };
    void tick();
    const timer = setInterval(() => {
      void tick();
    }, SESSIONS_POLL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, []);
  React23.useEffect(() => {
    if (countdown === null) return;
    if (countdown.seconds <= 0) {
      window.location.href = countdown.url;
      return;
    }
    const timer = setTimeout(() => {
      setCountdown((previous) => previous === null ? null : { ...previous, seconds: previous.seconds - 1 });
    }, 1e3);
    return () => {
      clearTimeout(timer);
    };
  }, [countdown]);
  React23.useEffect(() => {
    if (selectedId === null) {
      setLog([]);
      lastSeq.current = 0;
      return;
    }
    let stopped = false;
    lastSeq.current = 0;
    setLog([]);
    const tick = async () => {
      try {
        const result = await fetchSessionLog(selectedId, lastSeq.current);
        if (stopped) return;
        if (result.log.length > 0) {
          lastSeq.current = result.log[result.log.length - 1]?.seq ?? lastSeq.current;
          setLog((previous) => [...previous, ...result.log]);
        }
      } catch {
      }
    };
    void tick();
    const timer = setInterval(() => {
      void tick();
    }, LOG_POLL_MS);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [selectedId]);
  return {
    sessions,
    loadError,
    setLoadError,
    selectedId,
    setSelectedId,
    log: log2,
    pendingNav,
    countdown,
    setCountdown
  };
}

// src/plugin-client/ssh-panel.tsx
function SshSessionPanel(props) {
  const { t } = props;
  const [hosts, setHosts] = React24.useState([]);
  const [stopRemote, setStopRemote] = React24.useState(true);
  const {
    sessions,
    loadError,
    setLoadError,
    selectedId,
    setSelectedId,
    log: log2,
    pendingNav,
    countdown,
    setCountdown
  } = useSessionPolling({
    onSessionReady: (ready) => {
      if (ready.url === void 0) return;
      if (pendingNav.current?.mode === "window") {
        openRemoteWindow({
          sessionId: ready.sessionId,
          url: ready.url,
          hostAlias: ready.hostAlias
        });
      } else if (pendingNav.current?.mode === "current") {
        setCountdown({ url: ready.url, seconds: HANDOFF_COUNTDOWN_SECONDS });
      }
    }
    // 失败不空等：错误已在表单区呈现
  });
  const loadHosts = React24.useCallback(async (refresh) => {
    try {
      setHosts(await fetchHosts(refresh));
    } catch (error) {
      setLoadError(messageOf(error));
    }
  }, [setLoadError]);
  React24.useEffect(() => {
    void loadHosts(false);
  }, [loadHosts]);
  const onConnected = (session, mode) => {
    pendingNav.current = { sessionId: session.sessionId, mode };
    setSelectedId(session.sessionId);
  };
  const onDisconnect = async (target) => {
    setLoadError("");
    try {
      await postDisconnect(target, stopRemote);
    } catch (error) {
      setLoadError(messageOf(error));
    }
  };
  const isActiveSession = (item) => {
    return item.connecting || item.state.tag !== "disconnected" && item.state.tag !== "reconnect-exhausted";
  };
  const connectedHostAliases = React24.useMemo(() => {
    const set = /* @__PURE__ */ new Set();
    for (const item of sessions) {
      if (isActiveSession(item)) set.add(item.hostAlias);
    }
    return set;
  }, [sessions]);
  const onDisconnectHost = async (hostAlias) => {
    const targets = sessions.filter((item) => item.hostAlias === hostAlias && item.external !== true && isActiveSession(item));
    if (targets.length === 0) {
      setLoadError(t("hostDisconnectExternal"));
      return;
    }
    const errors = [];
    try {
      for (const item of targets) {
        try {
          await postDisconnect(item.sessionId, stopRemote);
        } catch (error) {
          errors.push(messageOf(error));
        }
      }
    } finally {
      if (errors.length > 0) setLoadError(errors.join("\uFF1B"));
    }
  };
  return /* @__PURE__ */ React24.createElement("div", { style: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: "16px 20px",
    height: "100%",
    overflowY: "auto",
    boxSizing: "border-box"
  } }, /* @__PURE__ */ React24.createElement("h2", { style: { margin: 0, fontSize: 18, fontWeight: 600 } }, t("nav")), /* @__PURE__ */ React24.createElement("p", { style: { margin: 0, opacity: 0.75, fontSize: 13 } }, t("sshSectionIntro")), countdown !== null ? /* @__PURE__ */ React24.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", fontSize: 13 } }, /* @__PURE__ */ React24.createElement("span", null, t("countdown"), " ", countdown.seconds, "s"), /* @__PURE__ */ React24.createElement(
    Button,
    {
      variant: "outline",
      size: "sm",
      onClick: () => {
        pendingNav.current = null;
        setCountdown(null);
      }
    },
    t("cancelCountdown")
  )) : null, /* @__PURE__ */ React24.createElement(
    SshConnectForm,
    {
      t,
      hosts,
      connectedHostAliases,
      onConnected,
      onDisconnectHost: (hostAlias) => {
        void onDisconnectHost(hostAlias);
      },
      onRefreshHosts: () => {
        void loadHosts(true);
      }
    }
  ), /* @__PURE__ */ React24.createElement("section", null, /* @__PURE__ */ React24.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 6 } }, /* @__PURE__ */ React24.createElement("strong", { style: { fontSize: 14 } }, t("sessions")), /* @__PURE__ */ React24.createElement("label", { style: { display: "flex", alignItems: "center", gap: 4, fontSize: 12, opacity: 0.75 } }, /* @__PURE__ */ React24.createElement(
    "input",
    {
      type: "checkbox",
      checked: stopRemote,
      onChange: (event) => setStopRemote(event.target.checked)
    }
  ), t("stopRemote"))), /* @__PURE__ */ React24.createElement(
    SessionList,
    {
      t,
      sessions,
      selectedId,
      onSelect: setSelectedId,
      onDisconnect: (target) => {
        void onDisconnect(target);
      },
      loadError,
      isDesktop: DESKTOP
    }
  )), /* @__PURE__ */ React24.createElement("section", null, /* @__PURE__ */ React24.createElement("strong", { style: { fontSize: 14 } }, t("log")), /* @__PURE__ */ React24.createElement(LogView, { t, log: log2, selectedId })));
}

// src/plugin-client/wsl-panel.tsx
var React25 = __toESM(require("react"), 1);
var logger = createLogger("wsl-panel");
var LAST_CWD_KEY_PREFIX2 = "dsh-remote-explorer:wsl:lastCwd:";
var DSH_VERSION_KEY2 = "dsh-remote-explorer:dshVersion:wsl";
var NODE_VERSION_KEY2 = "dsh-remote-explorer:nodeVersion:wsl";
function WslSessionPanel(props) {
  const { t } = props;
  const [distroName, setDistroName] = React25.useState("");
  const [cwd, setCwd] = React25.useState("");
  const [wslUser, setWslUser] = React25.useState("");
  const [localPort, setLocalPort] = React25.useState("");
  const [nodeVersion, setNodeVersion] = React25.useState(() => {
    try {
      return localStorage.getItem(NODE_VERSION_KEY2) ?? "";
    } catch {
      return "";
    }
  });
  const [dshVersion, setDshVersion] = React25.useState(() => {
    try {
      return localStorage.getItem(DSH_VERSION_KEY2) ?? "";
    } catch {
      return "";
    }
  });
  const [forceRestart, setForceRestart] = React25.useState(false);
  const [busy, setBusy] = React25.useState(false);
  const [formError, setFormError] = React25.useState("");
  const [distros, setDistros] = React25.useState([]);
  const dshVersions = useDshVersions();
  const nodeVersions = useNodeVersions();
  const [stopRemote, setStopRemote] = React25.useState(true);
  const [openDialog, setOpenDialog] = React25.useState(null);
  const closeDialog = React25.useCallback(() => {
    setOpenDialog(null);
  }, []);
  const {
    sessions,
    loadError,
    setLoadError,
    selectedId,
    setSelectedId,
    log: log2,
    pendingNav,
    countdown,
    setCountdown
  } = useSessionPolling({
    onSessionReady: (ready) => {
      if (ready.url === void 0) return;
      logger.info("\u4F1A\u8BDD\u5C31\u7EEA\uFF0C\u89E6\u53D1\u7A97\u53E3\u4EA4\u63A5", { mode: pendingNav.current?.mode, url: ready.url, sessionId: ready.sessionId });
      if (pendingNav.current?.mode === "window") {
        openRemoteWindow({
          sessionId: ready.sessionId,
          url: ready.url,
          hostAlias: ready.hostAlias
        });
      } else if (pendingNav.current?.mode === "current") {
        setCountdown({ url: ready.url, seconds: HANDOFF_COUNTDOWN_SECONDS });
      }
    },
    onSessionError: (sessionId) => {
      logger.info("\u4F1A\u8BDD\u8FDE\u63A5\u5931\u8D25", { sessionId });
    }
  });
  const loadDistros = React25.useCallback(async (refresh) => {
    try {
      setDistros(await fetchWslDistros(refresh));
    } catch (error) {
      setLoadError(messageOf(error));
    }
  }, [setLoadError]);
  React25.useEffect(() => {
    void loadDistros(false);
  }, [loadDistros]);
  const onDistroChange = (value) => {
    setDistroName(value);
    try {
      setCwd(localStorage.getItem(`${LAST_CWD_KEY_PREFIX2}${value}`) ?? "");
    } catch {
    }
  };
  const onConnect = async (mode) => {
    if (distroName.trim() === "" || busy) return;
    setBusy(true);
    setFormError("");
    try {
      const port = Number.parseInt(localPort, 10);
      logger.info("postConnect \u8BF7\u6C42", { distroName: distroName.trim(), mode, desktop: DESKTOP });
      const session = await postConnect({
        // WSL 模式下 hostAlias 带 wsl: 前缀，与 CLI 和 WslTransport.hostAlias 保持一致
        hostAlias: `wsl:${distroName.trim()}`,
        transportType: "wsl",
        distroName: distroName.trim(),
        ...wslUser.trim() !== "" ? { wslUser: wslUser.trim() } : {},
        ...cwd.trim() !== "" ? { cwd: cwd.trim() } : {},
        ...Number.isFinite(port) && port > 0 ? { localPort: port } : {},
        ...nodeVersion.trim() !== "" ? { nodeVersion: nodeVersion.trim() } : {},
        ...dshVersion.trim() !== "" ? { dshVersion: dshVersion.trim() } : {},
        forceRestart,
        managerUrl: DESKTOP ? OVERLAY_INTENT_ORIGIN : window.location.origin
      });
      logger.info("postConnect \u8FD4\u56DE", { sessionId: session.sessionId, connecting: session.connecting, url: session.url });
      pendingNav.current = { sessionId: session.sessionId, mode };
      try {
        localStorage.setItem(`${LAST_CWD_KEY_PREFIX2}${distroName.trim()}`, cwd.trim());
        localStorage.setItem(DSH_VERSION_KEY2, dshVersion.trim());
        localStorage.setItem(NODE_VERSION_KEY2, nodeVersion.trim());
      } catch {
      }
      setSelectedId(session.sessionId);
    } catch (error) {
      setFormError(messageOf(error));
    } finally {
      setBusy(false);
    }
  };
  const onDisconnect = async (target) => {
    setLoadError("");
    try {
      await postDisconnect(target, stopRemote);
    } catch (error) {
      setLoadError(messageOf(error));
    }
  };
  const formatState = (state) => {
    const lower = state.toLowerCase();
    if (lower === "running") return t("wslStateRunning");
    if (lower === "stopped") return t("wslStateStopped");
    return state;
  };
  return /* @__PURE__ */ React25.createElement("div", { style: {
    display: "flex",
    flexDirection: "column",
    gap: 16,
    padding: "16px 20px",
    height: "100%",
    overflowY: "auto",
    boxSizing: "border-box"
  } }, /* @__PURE__ */ React25.createElement("h2", { style: { margin: 0, fontSize: 18, fontWeight: 600 } }, t("nav")), /* @__PURE__ */ React25.createElement("p", { style: { margin: 0, opacity: 0.75, fontSize: 13 } }, t("wslSectionIntro")), countdown !== null ? /* @__PURE__ */ React25.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center", fontSize: 13 } }, /* @__PURE__ */ React25.createElement("span", null, t("countdown"), " ", countdown.seconds, "s"), /* @__PURE__ */ React25.createElement(
    Button,
    {
      variant: "outline",
      size: "sm",
      onClick: () => {
        pendingNav.current = null;
        setCountdown(null);
      }
    },
    t("cancelCountdown")
  )) : null, /* @__PURE__ */ React25.createElement("section", { className: form_default.form }, /* @__PURE__ */ React25.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React25.createElement(Field, { label: t("wslDistro"), helper: distros.length === 0 && loadError === "" ? t("wslNoDistros") : void 0 }, ({ id, describedBy }) => /* @__PURE__ */ React25.createElement("span", { className: form_default.inlineRow }, /* @__PURE__ */ React25.createElement(
    "input",
    {
      id,
      type: "text",
      "aria-describedby": describedBy,
      list: `${id}-datalist`,
      className: `${picker_default.input} ${picker_default.mono}`,
      value: distroName,
      placeholder: t("wslDistroPlaceholder"),
      autoComplete: "off",
      spellCheck: false,
      onChange: (event) => onDistroChange(event.target.value)
    }
  ), /* @__PURE__ */ React25.createElement("datalist", { id: `${id}-datalist` }, distros.map((distro) => /* @__PURE__ */ React25.createElement("option", { key: distro.name, value: distro.name }, `${distro.name} (${t("wslVersion")} ${distro.version}, ${formatState(distro.state)}${distro.isDefault ? `, ${t("wslDefault")}` : ""})`))), /* @__PURE__ */ React25.createElement(
    Button,
    {
      variant: "ghost",
      size: "sm",
      "aria-label": t("refreshDistros"),
      icon: /* @__PURE__ */ React25.createElement(IconRefresh, null),
      title: t("refreshDistros"),
      onClick: () => {
        void loadDistros(true);
      }
    }
  ))), /* @__PURE__ */ React25.createElement(Field, { label: t("cwd"), helper: t("cwdHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React25.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: cwd,
      placeholder: t("cwdPlaceholder"),
      onChange: (event) => setCwd(event.target.value)
    }
  )), /* @__PURE__ */ React25.createElement(Field, { label: t("wslUser"), helper: t("wslUserHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React25.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: wslUser,
      placeholder: t("wslUserPlaceholder"),
      onChange: (event) => setWslUser(event.target.value)
    }
  ))), /* @__PURE__ */ React25.createElement("details", { className: form_default.disclosure }, /* @__PURE__ */ React25.createElement("summary", { className: form_default.summary }, /* @__PURE__ */ React25.createElement("span", { className: form_default.chevron, "aria-hidden": "true" }), t("advanced")), /* @__PURE__ */ React25.createElement("div", { className: form_default.disclosureBody }, /* @__PURE__ */ React25.createElement("div", { className: form_default.dialogEntries }, /* @__PURE__ */ React25.createElement(Button, { variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("env");
  } }, t("advancedEnv"))), /* @__PURE__ */ React25.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React25.createElement(Field, { label: t("localPort") }, ({ id }) => /* @__PURE__ */ React25.createElement(
    Input,
    {
      id,
      inputMode: "numeric",
      value: localPort,
      placeholder: "0",
      onChange: (event) => setLocalPort(event.target.value)
    }
  )), /* @__PURE__ */ React25.createElement(Field, { label: t("nodeVersion") }, ({ id }) => /* @__PURE__ */ React25.createElement(
    VersionPicker,
    {
      id,
      value: nodeVersion,
      onChange: setNodeVersion,
      versions: nodeVersions,
      placeholder: nodeVersions[0] ?? "v24"
    }
  )), /* @__PURE__ */ React25.createElement(Field, { label: t("dshVersion") }, ({ id }) => /* @__PURE__ */ React25.createElement(VersionPicker, { id, value: dshVersion, onChange: setDshVersion, versions: dshVersions })), /* @__PURE__ */ React25.createElement("label", { className: form_default.check }, /* @__PURE__ */ React25.createElement(
    "input",
    {
      type: "checkbox",
      checked: forceRestart,
      onChange: (event) => setForceRestart(event.target.checked)
    }
  ), t("forceRestart"))))), /* @__PURE__ */ React25.createElement("div", { className: form_default.footer }, DESKTOP ? /* @__PURE__ */ React25.createElement(
    Button,
    {
      variant: "primary",
      disabled: busy || distroName.trim() === "",
      onClick: () => {
        void onConnect("window");
      }
    },
    busy ? t("connecting") : t("connectWindow")
  ) : /* @__PURE__ */ React25.createElement(React25.Fragment, null, /* @__PURE__ */ React25.createElement(
    Button,
    {
      variant: "primary",
      disabled: busy || distroName.trim() === "",
      onClick: () => {
        void onConnect("current");
      }
    },
    busy ? t("connecting") : t("connectCurrent")
  ), /* @__PURE__ */ React25.createElement(
    Button,
    {
      variant: "outline",
      disabled: busy || distroName.trim() === "",
      onClick: () => {
        void onConnect("new");
      }
    },
    t("connectNew")
  )), formError !== "" ? /* @__PURE__ */ React25.createElement("p", { className: form_default.formError, role: "alert" }, t("connectError"), "\uFF1A", formError) : null), openDialog === "env" ? /* @__PURE__ */ React25.createElement(EnvDialog, { transportType: "wsl", onClose: closeDialog, t }) : null), /* @__PURE__ */ React25.createElement("section", null, /* @__PURE__ */ React25.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, marginBottom: 6 } }, /* @__PURE__ */ React25.createElement("strong", { style: { fontSize: 14 } }, t("sessions")), /* @__PURE__ */ React25.createElement("label", { style: { display: "flex", alignItems: "center", gap: 4, fontSize: 12, opacity: 0.75 } }, /* @__PURE__ */ React25.createElement(
    "input",
    {
      type: "checkbox",
      checked: stopRemote,
      onChange: (event) => setStopRemote(event.target.checked)
    }
  ), t("stopRemote"))), /* @__PURE__ */ React25.createElement(
    SessionList,
    {
      t,
      sessions,
      selectedId,
      onSelect: setSelectedId,
      onDisconnect: (target) => {
        void onDisconnect(target);
      },
      loadError,
      isDesktop: DESKTOP
    }
  )), /* @__PURE__ */ React25.createElement("section", null, /* @__PURE__ */ React25.createElement("strong", { style: { fontSize: 14 } }, t("log")), /* @__PURE__ */ React25.createElement(LogView, { t, log: log2, selectedId })));
}

// src/plugin-client/index.tsx
var LOCALE_NS = "dshRemoteExplorer";
var PANEL_ID = "remote-sessions";
var PANEL_ORDER = 20;
var name = "dsh-remote-explorer";
var inject = ["slots", "locale"];
function isWindowsPlatform() {
  try {
    return /win/i.test(navigator.platform ?? "");
  } catch {
    return false;
  }
}
function RemoteSessionRouter(props) {
  const { t } = props;
  const [activeView, setActiveView] = React26.useState("menu");
  const [wslAvailable, setWslAvailable] = React26.useState(null);
  const [wslChecking, setWslChecking] = React26.useState(false);
  const buttonStyle2 = {
    background: "transparent",
    color: "inherit",
    border: "1px solid rgba(127,127,127,0.5)",
    borderRadius: 6,
    padding: "4px 12px",
    cursor: "pointer",
    fontSize: 13
  };
  const cardStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 6,
    padding: "12px 16px",
    border: "1px solid rgba(127,127,127,0.4)",
    borderRadius: 8,
    cursor: "pointer",
    background: "transparent",
    color: "inherit",
    textAlign: "left",
    width: "100%",
    transition: "background 0.15s"
  };
  const onWslCardClick = async () => {
    setWslChecking(true);
    try {
      const distros = await fetchWslDistros(true);
      if (distros.length > 0) {
        setWslAvailable(true);
        setActiveView("wsl");
      } else {
        setWslAvailable(false);
      }
    } catch {
      setWslAvailable(false);
    } finally {
      setWslChecking(false);
    }
  };
  if (activeView === "menu") {
    const showWsl = isWindowsPlatform();
    return /* @__PURE__ */ React26.createElement("div", { className: base_default.scope, style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      padding: "16px 20px",
      height: "100%",
      boxSizing: "border-box"
    } }, /* @__PURE__ */ React26.createElement("h2", { style: { margin: 0, fontSize: 18, fontWeight: 600 } }, t("nav")), /* @__PURE__ */ React26.createElement("p", { style: { margin: 0, opacity: 0.75, fontSize: 13 } }, t("sectionIntro")), /* @__PURE__ */ React26.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 8, maxWidth: 400 } }, /* @__PURE__ */ React26.createElement(
      "button",
      {
        type: "button",
        style: cardStyle,
        onMouseEnter: (e) => {
          e.currentTarget.style.background = "rgba(127,127,127,0.1)";
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.background = "transparent";
        },
        onClick: () => {
          setActiveView("ssh");
        }
      },
      /* @__PURE__ */ React26.createElement("span", { style: { fontWeight: 600, fontSize: 14 } }, t("menuSsh")),
      /* @__PURE__ */ React26.createElement("span", { style: { fontSize: 12, opacity: 0.7 } }, t("sshSectionIntro"))
    ), showWsl && /* @__PURE__ */ React26.createElement(
      "button",
      {
        type: "button",
        style: cardStyle,
        onMouseEnter: (e) => {
          e.currentTarget.style.background = "rgba(127,127,127,0.1)";
        },
        onMouseLeave: (e) => {
          e.currentTarget.style.background = "transparent";
        },
        onClick: () => {
          void onWslCardClick();
        },
        disabled: wslChecking
      },
      /* @__PURE__ */ React26.createElement("span", { style: { fontWeight: 600, fontSize: 14 } }, wslChecking ? `${t("menuWsl")}\u2026` : t("menuWsl")),
      /* @__PURE__ */ React26.createElement("span", { style: { fontSize: 12, opacity: 0.7 } }, t("wslSectionIntro"))
    )), wslAvailable === false && /* @__PURE__ */ React26.createElement("div", { style: {
      marginTop: 8,
      padding: "12px 16px",
      maxWidth: 400,
      border: "1px solid rgba(239,68,68,0.4)",
      borderRadius: 8,
      fontSize: 13,
      lineHeight: 1.6
    } }, /* @__PURE__ */ React26.createElement("strong", { style: { color: "#ef4444" } }, t("wslNotInstalledTitle")), /* @__PURE__ */ React26.createElement("p", { style: { margin: "6px 0 0", opacity: 0.85 } }, t("wslNotInstalledHint")), /* @__PURE__ */ React26.createElement(
      "button",
      {
        type: "button",
        style: { ...buttonStyle2, marginTop: 8, fontSize: 12 },
        onClick: () => {
          setWslAvailable(null);
        }
      },
      t("retry")
    )), /* @__PURE__ */ React26.createElement(StylePipelineProbe, null));
  }
  return /* @__PURE__ */ React26.createElement("div", { className: base_default.scope, style: { display: "flex", flexDirection: "column", height: "100%" } }, /* @__PURE__ */ React26.createElement("div", { style: { padding: "8px 20px 0", flexShrink: 0 } }, /* @__PURE__ */ React26.createElement(
    "button",
    {
      type: "button",
      style: buttonStyle2,
      onClick: () => {
        setActiveView("menu");
      }
    },
    "\u2190 ",
    t("nav")
  )), /* @__PURE__ */ React26.createElement("div", { style: { flex: 1, minHeight: 0 } }, activeView === "ssh" ? /* @__PURE__ */ React26.createElement(SshSessionPanel, { t }) : /* @__PURE__ */ React26.createElement(WslSessionPanel, { t })));
}
function apply(ctx) {
  ctx.effect(
    () => ctx.locale.register(LOCALE_NS, { zh, en }),
    "dsh-remote-explorer: locales"
  );
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID,
    locale: LOCALE_NS
  }, RemoteSessionRouter));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: PANEL_ORDER,
    label: () => ctx.locale.bind(LOCALE_NS)("nav"),
    locale: LOCALE_NS
  }, RemoteSessionsIcon));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay",
    id: "dsh-remote-explorer-intent",
    locale: LOCALE_NS
  }, IntentBanner));
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay",
    id: "dsh-remote-explorer-remote-window",
    locale: LOCALE_NS
  }, RemoteWindowOverlay));
}
return module.exports; }, meta: () => ({ stylesheets: { "styles/base.module.css": { text: () => "    \n                \n                                                     \n                                                      \n                                                    \n                                   \n   \r\n\r\n                            \r\n:where(.dre-scope_f074bd) :focus-visible {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n\r\n                                              \r\n:where(.dre-scope_f074bd) select {\r\n  background-color: var(--dsw-alias-bg-layer-1);\r\n  color: var(--dsw-alias-label-primary);\r\n}\r\n\r\n                 \r\n:where(.dre-scope_f074bd) button,\r\n:where(.dre-scope_f074bd) [role='button'] {\r\n  touch-action: manipulation;\r\n  -webkit-tap-highlight-color: transparent;\r\n}\r\n" }, "styles/form.module.css": { text: () => "                                           \n                                             \n                                 \n\n.dre-form_4f60da {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.dre-fields_4f60da {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 12px 16px;\n  max-width: 720px;\n}\n\n.dre-field_4f60da {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n\n.dre-field_4f60da[data-invalid] .dre-label_4f60da {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n                                                         \n.dre-label_4f60da {\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dre-helper_4f60da {\n  margin: 0;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-fieldError_4f60da {\n  margin: 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n                           \n.dre-inlineRow_4f60da {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.dre-inlineRow_4f60da > :first-child {\n  flex: 1;\n  min-width: 0;\n}\n\n                                                     \n.dre-select_4f60da {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  height: 32px;\n  padding: 0 28px 0 8px;\n  font: inherit;\n  font-size: 14px;\n  color: var(--dsw-alias-label-primary);\n  background-color: var(--dsw-alias-bg-layer-1);\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  cursor: pointer;\n}\n\n.dre-select_4f60da:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n                              \n.dre-check_4f60da {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: var(--dsh-content-font-size, 14px);\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  user-select: none;\n}\n\n.dre-check_4f60da input {\n  margin: 0;\n  accent-color: var(--dsw-alias-state-business-primary);\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n}\n\n.dre-check_4f60da input:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n                                                                              \n.dre-disclosure_4f60da {\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  padding-top: 12px;\n}\n\n.dre-summary_4f60da {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 4px 6px;\n  margin-left: -6px;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  border-radius: var(--dsw-radius-sm);\n  list-style: none;\n}\n\n.dre-summary_4f60da::-webkit-details-marker {\n  display: none;\n}\n\n.dre-summary_4f60da:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-summary_4f60da:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.dre-chevron_4f60da {\n  width: 7px;\n  height: 7px;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: rotate(-45deg);\n  transition: transform 120ms ease;\n  flex: none;\n  margin-bottom: 2px;\n}\n\n.dre-disclosure_4f60da[open] .dre-chevron_4f60da {\n  transform: rotate(45deg);\n  margin-bottom: 0;\n}\n\n.dre-disclosureBody_4f60da {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-top: 12px;\n}\n\n                 \n.dre-dialogEntries_4f60da {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n                          \n.dre-footer_4f60da {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px 12px;\n}\n\n.dre-formError_4f60da {\n  flex-basis: 100%;\n  margin: 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n}\n" }, "styles/log.module.css": { text: () => "                                                        \r\n\r\n.dre-log_b18c3b {\r\n  margin: 6px 0 0;\r\n  padding: 8px 10px;\r\n  min-height: 120px;\r\n  max-height: 280px;\r\n  overflow-y: auto;\r\n  overscroll-behavior: contain;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--dsw-alias-label-primary);\r\n  background: var(--dsw-alias-bg-layer-2);\r\n  border: 1px solid var(--dsw-alias-border-l1);\r\n  border-radius: 10px;\r\n}\r\n\r\n                    \r\n.dre-log_b18c3b:focus-visible {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n\r\n.dre-empty_b18c3b {\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n\r\n.dre-time_b18c3b {\r\n  color: var(--dsw-alias-label-tertiary);\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n\r\n.dre-kind_b18c3b {\r\n  color: var(--dsw-alias-label-secondary);\r\n}\r\n\r\n.dre-line_b18c3b[data-kind='error'] {\r\n  color: var(--dsw-alias-state-error-primary);\r\n}\r\n\r\n.dre-line_b18c3b[data-kind='warn'] {\r\n  color: var(--dsw-alias-state-warn-primary);\r\n}\r\n" }, "styles/picker.module.css": { text: () => "                                        \n                                                                    \n                                                 \n\n.dre-root_e9bf84 {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n}\n\n.dre-input_e9bf84 {\n  width: 100%;\n  box-sizing: border-box;\n  height: 32px;\n  padding: 0 8px;\n  font: inherit;\n  font-size: 14px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  transition: border-color 120ms ease;\n}\n\n.dre-input_e9bf84.dre-mono_e9bf84 {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n}\n\n.dre-input_e9bf84:focus {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n                                                                  \n                                                                   \n.dre-root_e9bf84 .dre-input_e9bf84:focus {\n  outline: none;\n}\n\n.dre-root_e9bf84:focus-within {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n  border-radius: var(--dsw-radius-md);\n}\n\n.dre-listbox_e9bf84 {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  max-height: 240px;\n  overflow-y: auto;\n  padding: 4px 0;\n  margin: 0;\n  list-style: none;\n  background: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1));\n  color: var(--dsw-alias-label-primary);\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md);\n  box-shadow: var(--dsw-elevation-prominent, 0 4px 12px rgba(0, 0, 0, 0.3));\n  font-size: 13px;\n}\n\n.dre-option_e9bf84 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 10px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.dre-option_e9bf84:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-option_e9bf84[aria-selected='true'] {\n  background: var(--dsw-alias-bg-multi-select);\n}\n\n                                                       \n.dre-option_e9bf84[data-highlighted] {\n  background: var(--dsw-alias-interactive-bg-hover);\n  box-shadow: inset 2px 0 0 var(--dsw-alias-state-business-primary);\n}\n\n.dre-alias_e9bf84 {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-weight: 600;\n}\n\n.dre-target_e9bf84 {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-connected_e9bf84 {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  font-size: 11px;\n  color: var(--dsw-alias-state-success-primary);\n}\n\n.dre-noMatch_e9bf84 {\n  padding: 6px 10px;\n  color: var(--dsw-alias-label-tertiary);\n}\n" }, "styles/session.module.css": { text: () => "                                                        \n                                                    \r\n\r\n.dre-list_81b9bd {\r\n  list-style: none;\r\n  margin: 0;\r\n  padding: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n\r\n.dre-item_81b9bd {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px 12px;\r\n  min-height: 44px;\r\n  padding: 4px 6px 4px 12px;\r\n  box-sizing: border-box;\r\n  color: var(--dsw-alias-label-primary);\r\n  background: var(--dsw-alias-bg-layer-2);\r\n  border: 1px solid var(--dsw-alias-border-l2);\r\n  border-radius: 10px;\r\n  transition: border-color 120ms ease, background-color 120ms ease;\r\n}\r\n\r\n.dre-item_81b9bd:hover {\r\n  background: var(--dsw-alias-interactive-bg-hover);\r\n}\r\n\r\n.dre-item_81b9bd[data-selected] {\r\n  border-color: var(--dsw-alias-state-business-primary);\r\n}\r\n\r\n                                          \r\n.dre-item_81b9bd[data-external] .dre-row_81b9bd {\r\n  cursor: default;\r\n}\r\n\r\n                                           \r\n.dre-item_81b9bd [data-state='ongoing'] {\r\n  color: var(--dsw-alias-label-secondary);\r\n}\r\n\r\n                                                  \r\n.dre-row_81b9bd {\r\n  flex: 1;\r\n  min-width: 0;\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  align-self: stretch;\r\n  padding: 4px 0;\r\n  font: inherit;\r\n  color: inherit;\r\n  background: transparent;\r\n  border: none;\r\n  text-align: left;\r\n  cursor: pointer;\r\n}\r\n\r\n.dre-row_81b9bd:focus-visible {\r\n  outline: none;\r\n}\r\n\r\n.dre-item_81b9bd:focus-within {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n\r\n                   \r\n.dre-identity_81b9bd {\r\n  flex: 1;\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 2px;\r\n}\r\n\r\n.dre-host_81b9bd {\r\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r\n  font-size: var(--dsh-content-font-size, 14px);\r\n  font-weight: 600;\r\n  color: var(--dsw-alias-label-primary);\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.dre-meta_81b9bd {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r\n  font-size: var(--dsh-content-font-size-secondary, 13px);\r\n  color: var(--dsw-alias-label-secondary);\r\n}\r\n\r\n                                         \r\n.dre-path_81b9bd {\r\n  min-width: 0;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n\r\n.dre-metaSeparator_81b9bd {\r\n  flex: none;\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n\r\n.dre-port_81b9bd {\r\n  flex: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n                                               \r\n.dre-badge_81b9bd {\r\n  flex: none;\r\n  padding: 1px 8px;\r\n  font-size: 11px;\r\n  line-height: 1.6;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--dsw-alias-border-l2);\r\n  color: var(--dsw-alias-label-secondary);\r\n  white-space: nowrap;\r\n}\r\n\r\n.dre-badge_81b9bd[data-state='done'] {\r\n  color: var(--dsw-alias-state-success-primary);\r\n  border-color: var(--dsw-alias-state-success-primary);\r\n}\r\n\r\n.dre-badge_81b9bd[data-state='warning'] {\r\n  color: var(--dsw-alias-state-warn-primary);\r\n  border-color: var(--dsw-alias-state-warn-primary);\r\n}\r\n\r\n.dre-badge_81b9bd[data-state='ongoing'] {\r\n  color: var(--dsw-alias-state-business-primary);\r\n  border-color: var(--dsw-alias-state-business-primary);\r\n}\r\n\r\n.dre-badge_81b9bd[data-state='error'] {\r\n  color: var(--dsw-alias-state-error-primary);\r\n  border-color: var(--dsw-alias-state-error-primary);\r\n}\r\n\r\n                            \r\n.dre-actions_81b9bd {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: none;\r\n}\r\n\r\n                                                    \r\n.dre-link_81b9bd {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  height: 28px;\r\n  padding: 0 10px;\r\n  font-size: 12px;\r\n  color: var(--dsw-alias-state-business-primary);\r\n  text-decoration: none;\r\n  border-radius: var(--dsw-radius-sm);\r\n}\r\n\r\n.dre-link_81b9bd:hover {\r\n  text-decoration: underline;\r\n  background: var(--dsw-alias-interactive-bg-hover);\r\n}\r\n\r\n.dre-link_81b9bd:focus-visible {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n\r\n                             \r\n.dre-notice_81b9bd {\r\n  flex-basis: 100%;\r\n  font-size: var(--dsh-content-font-size-secondary, 13px);\r\n  color: var(--dsw-alias-state-error-primary);\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.dre-notice_81b9bd[data-kind='warn'] {\r\n  color: var(--dsw-alias-state-warn-primary);\r\n}\r\n\r\n                   \r\n.dre-empty_81b9bd {\r\n  padding: 28px 12px;\r\n  text-align: center;\r\n  font-size: var(--dsh-content-font-size-secondary, 13px);\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n\r\n.dre-loadError_81b9bd {\r\n  margin: 0 0 8px;\r\n  font-size: var(--dsh-content-font-size-secondary, 13px);\r\n  color: var(--dsw-alias-state-error-primary);\r\n}\r\n" }, "ui/button.module.css": { text: () => "                                                                                     \n                                                 \r\n\r\n.dre-button_6f39e7 {\r\n  box-sizing: border-box;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 4px;\r\n  border: none;\r\n  border-radius: var(--dsw-radius-md);\r\n  cursor: pointer;\r\n  font-size: 14px;\r\n  line-height: 22px;\r\n  color: var(--dsw-alias-label-primary);\r\n  background: transparent;\r\n  padding: 0 14px;\r\n  touch-action: manipulation;\r\n  transition: transform 120ms var(--ease-out);\r\n}\r\n\r\n.dre-button_6f39e7:disabled {\r\n  cursor: not-allowed;\r\n  opacity: 0.4;\r\n}\r\n\r\n.dre-md_6f39e7 {\r\n  height: 36px;\r\n}\r\n\r\n                           \r\n.dre-sm_6f39e7 {\r\n  height: 28px;\r\n  font-size: 12px;\r\n  line-height: 18px;\r\n  padding: 0 10px;\r\n  border-radius: var(--dsw-radius-sm);\r\n}\r\n\r\n                                                     \n                        \r\n.dre-primary_6f39e7 {\r\n  background: var(--dsw-alias-button-info-fill);\r\n  color: var(--dsw-alias-label-primary-foreground);\r\n}\r\n\r\n.dre-primary_6f39e7:hover:not(:disabled) {\r\n  background: var(--dsw-alias-button-info-hover);\r\n}\r\n\r\n.dre-ghost_6f39e7:hover:not(:disabled) {\r\n  background: var(--dsw-alias-interactive-bg-hover);\r\n}\r\n\r\n.dre-ghost_6f39e7:active:not(:disabled) {\r\n  background: var(--dsw-alias-interactive-bg-active);\r\n}\r\n\r\n                                 \r\n.dre-outline_6f39e7 {\r\n  border: 0.5px solid transparent;\r\n  background: transparent;\r\n  box-shadow: inset 0 0 0 var(--dsw-hairline-width, 0.5px) var(--dsw-button-outline-color, var(--dsw-alias-border-l3));\r\n}\r\n\r\n.dre-outline_6f39e7:hover:not(:disabled) {\r\n  background: var(--dsw-alias-interactive-bg-hover);\r\n}\r\n\r\n                               \r\n.dre-danger_6f39e7 {\r\n  color: var(--dsw-alias-state-error-primary);\r\n}\r\n\r\n.dre-danger_6f39e7:hover:not(:disabled) {\r\n  background: var(--dsw-alias-interactive-bg-hover-danger);\r\n}\r\n\r\n                          \r\n.dre-button_6f39e7:active:not(:disabled) {\r\n  transform: scale(0.97);\r\n}\r\n\r\n.dre-button_6f39e7:focus-visible {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n\r\n.dre-icon_6f39e7 {\r\n  display: inline-flex;\r\n  width: 16px;\r\n  height: 16px;\r\n  align-items: center;\r\n  justify-content: center;\r\n}\r\n\r\n                                   \r\n.dre-iconButton_6f39e7 {\r\n  width: 28px;\r\n  height: 28px;\r\n  padding: 0;\r\n}\r\n\r\n                                        \r\n.dre-iconButton_6f39e7:not(.dre-primary_6f39e7):not(.dre-danger_6f39e7) {\r\n  color: var(--dsw-alias-label-secondary);\r\n}\r\n\r\n.dre-iconButton_6f39e7:not(.dre-primary_6f39e7):not(.dre-danger_6f39e7):hover:not(:disabled) {\r\n  color: var(--dsw-alias-label-primary);\r\n}\r\n" }, "ui/input.module.css": { text: () => "                                                                                    \n                                                          \r\n\r\n.dre-wrap_907da7 {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  height: 32px;\r\n  padding: 0 8px;\r\n  border: 0.5px solid var(--dsw-alias-border-l4);\r\n  border-radius: var(--dsw-radius-md);\r\n  background: var(--dsw-alias-bg-layer-1);\r\n  box-sizing: border-box;\r\n  transition: border-color 120ms ease;\r\n}\r\n\r\n.dre-wrap_907da7:focus-within {\r\n  border-color: var(--dsw-alias-state-business-primary);\r\n}\r\n\r\n                                                           \r\n.dre-wrap_907da7:has(> .dre-input_907da7:disabled) {\r\n  opacity: 0.55;\r\n}\r\n\r\n.dre-icon_907da7 {\r\n  display: inline-flex;\r\n  width: 16px;\r\n  height: 16px;\r\n  align-items: center;\r\n  justify-content: center;\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n\r\n.dre-input_907da7 {\r\n  flex: 1;\r\n  min-width: 0;\r\n  border: none;\r\n  background: transparent;\r\n  font-size: 14px;\r\n  line-height: 22px;\r\n  color: var(--dsw-alias-label-primary);\r\n  font-family: inherit;\r\n  padding: 0;\r\n}\r\n\r\n.dre-input_907da7::placeholder {\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n\r\n                              \r\n@media (pointer: coarse) {\r\n  .dre-input_907da7 {\r\n    font-size: 16px;\r\n  }\r\n}\r\n\r\n                                    \r\n.dre-mono_907da7 .dre-input_907da7 {\r\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\r\n  font-size: 13px;\r\n}\r\n\r\n@media (pointer: coarse) {\r\n  .dre-mono_907da7 .dre-input_907da7 {\r\n    font-size: 16px;\r\n  }\r\n}\r\n\r\n                                              \r\n.dre-input_907da7:focus-visible {\r\n  outline: none;\r\n}\r\n\r\n.dre-wrap_907da7:has(> .dre-input_907da7:focus-visible) {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n" }, "ui/state-dot.module.css": { text: () => "                                                                                       \n                                                 \n                                                       \n                                        \r\n\r\n                                             \r\n.dre-dot_90edaa {\r\n  position: relative;\r\n  display: inline-block;\r\n  flex: none;\r\n}\r\n\r\n.dre-dot_90edaa::after {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 20%;\r\n  border-radius: 50%;\r\n  background: currentColor;\r\n}\r\n\r\n.dre-dot_90edaa[data-state='done'] {\r\n  color: var(--dsw-alias-state-success-primary);\r\n}\r\n\r\n.dre-dot_90edaa[data-state='warning'] {\r\n  color: var(--dsw-alias-state-warn-primary);\r\n}\r\n\r\n.dre-dot_90edaa[data-state='error'] {\r\n  color: var(--dsw-alias-state-error-primary);\r\n}\r\n\r\n                        \r\n.dre-dot_90edaa[data-state='idle'] {\r\n  color: var(--dsw-alias-state-idle-primary);\r\n}\r\n\r\n                                                                 \r\n.dre-spinner_90edaa {\r\n  position: relative;\r\n  display: inline-block;\r\n  flex: none;\r\n  color: var(--dsw-alias-label-tertiary);\r\n}\r\n\r\n                                             \r\n.dre-spinnerTrack_90edaa,\r\n.dre-spinnerArc_90edaa {\r\n  position: absolute;\r\n  box-sizing: border-box;\r\n  border: var(--dre-state-dot-stroke) solid currentColor;\r\n  border-radius: 50%;\r\n}\r\n\r\n.dre-spinnerTrack_90edaa {\r\n  inset: var(--dre-state-dot-inset);\r\n  opacity: 0.25;\r\n}\r\n\r\n.dre-spinnerRotor_90edaa {\r\n  position: absolute;\r\n  inset: 0;\r\n  animation: dre-kf-dre-state-dot-rotate_90edaa 1.5s linear infinite;\r\n  will-change: transform;\r\n}\r\n\r\n                                  \r\n.dre-spinnerClip_90edaa {\r\n  position: absolute;\r\n  top: 0;\r\n  width: 50%;\r\n  height: 100%;\r\n  overflow: hidden;\r\n}\r\n\r\n.dre-spinnerClip_90edaa[data-side='left'] { left: 0; }\r\n.dre-spinnerClip_90edaa[data-side='right'] { right: 0; }\r\n\r\n.dre-spinnerArc_90edaa {\r\n  top: var(--dre-state-dot-inset);\r\n  width: calc(200% - 2 * var(--dre-state-dot-inset));\r\n  height: calc(100% - 2 * var(--dre-state-dot-inset));\r\n                                   \r\n  forced-color-adjust: none;\r\n  will-change: transform;\r\n}\r\n\r\n.dre-spinnerClip_90edaa[data-side='left'] .dre-spinnerArc_90edaa {\r\n  left: var(--dre-state-dot-inset);\r\n  border-color: currentColor transparent transparent currentColor;\r\n  transform: rotate(81deg);\r\n  animation: dre-kf-dre-state-dot-breathe-left_90edaa 1.5s ease-in-out infinite;\r\n}\r\n\r\n.dre-spinnerClip_90edaa[data-side='right'] .dre-spinnerArc_90edaa {\r\n  right: var(--dre-state-dot-inset);\r\n  border-color: currentColor currentColor transparent transparent;\r\n  transform: rotate(-81deg);\r\n  animation: dre-kf-dre-state-dot-breathe-right_90edaa 1.5s ease-in-out infinite;\r\n}\r\n\r\n@keyframes dre-kf-dre-state-dot-rotate_90edaa {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n                                                       \r\n@keyframes dre-kf-dre-state-dot-breathe-left_90edaa {\r\n  0%, 100% { transform: rotate(99deg); }\r\n  50% { transform: rotate(62.5deg); }\r\n}\r\n\r\n@keyframes dre-kf-dre-state-dot-breathe-right_90edaa {\r\n  0%, 100% { transform: rotate(-99deg); }\r\n  50% { transform: rotate(-62.5deg); }\r\n}\r\n\r\n@media (forced-colors: active) {\r\n  .dre-spinnerClip_90edaa[data-side='left'] .dre-spinnerArc_90edaa {\r\n    border-color: CanvasText transparent transparent CanvasText;\r\n  }\r\n\r\n  .dre-spinnerClip_90edaa[data-side='right'] .dre-spinnerArc_90edaa {\r\n    border-color: CanvasText CanvasText transparent transparent;\r\n  }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .dre-spinnerRotor_90edaa,\r\n  .dre-spinnerClip_90edaa[data-side='left'] .dre-spinnerArc_90edaa,\r\n  .dre-spinnerClip_90edaa[data-side='right'] .dre-spinnerArc_90edaa {\r\n    animation: none;\r\n    will-change: auto;\r\n  }\r\n}\r\n" }, "ui/switch.module.css": { text: () => "                                                                                     \n                                                                \r\n\r\n.dre-switch_8a6ce2 {\r\n  box-sizing: border-box;\r\n  position: relative;\r\n  flex: 0 0 auto;\r\n  width: 36px;\r\n  height: 20px;\r\n  padding: 2px;\r\n  border: 0;\r\n  border-radius: 999px;\r\n  background: var(--dsw-alias-border-l3);\r\n  cursor: pointer;\r\n  transition: background 120ms ease;\r\n}\r\n\r\n.dre-switch_8a6ce2[aria-checked='true'] {\r\n  background: var(--dsw-alias-brand-primary);\r\n}\r\n\r\n.dre-switch_8a6ce2:disabled {\r\n  cursor: default;\r\n  opacity: 0.5;\r\n}\r\n\r\n.dre-switch_8a6ce2:focus-visible {\r\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\r\n  outline-offset: 2px;\r\n}\r\n\r\n.dre-thumb_8a6ce2 {\r\n  display: block;\r\n  width: 16px;\r\n  height: 16px;\r\n  border-radius: 50%;\r\n  background: var(--dsw-alias-label-primary-foreground);\r\n  transition: transform 120ms ease;\r\n}\r\n\r\n.dre-switch_8a6ce2[aria-checked='false'] .dre-thumb_8a6ce2 {\r\n  background: var(--dsw-alias-switch-thumb);\r\n}\r\n\r\n.dre-switch_8a6ce2[aria-checked='true'] .dre-thumb_8a6ce2 {\r\n  transform: translateX(16px);\r\n}\r\n" } } }) });
