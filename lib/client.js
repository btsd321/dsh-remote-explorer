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
  menuSsh: "SSH",
  menuWsl: "WSL",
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
  localResourceDownloadAuto: "\u81EA\u52A8\uFF08\u8FDC\u7AEF\u4E0D\u53EF\u8FBE\u65F6\u8D70\u672C\u673A\uFF09",
  localResourceDownloadAlways: "\u59CB\u7EC8\u8D70\u672C\u673A",
  localResourceDownloadOff: "\u8FDC\u7AEF\u76F4\u8FDE",
  deploymentMode: "\u8FD0\u884C\u73AF\u5883\u90E8\u7F72\u65B9\u5F0F",
  deploymentModeAuto: "\u81EA\u52A8\u5B89\u88C5",
  deploymentModeExisting: "\u73B0\u6709 Node + \u5185\u7F51\u6E90",
  deploymentModeOffline: "\u4E25\u683C\u79BB\u7EBF",
  existingNodePath: "\u8FDC\u7AEF Node \u8DEF\u5F84\uFF08\u7559\u7A7A = \u4ECE PATH \u63A2\u6D4B\uFF09",
  npmRegistry: "\u5185\u7F51 npm \u6E90\uFF08existing \u5FC5\u586B\uFF09",
  npmRegistryRequired: "\u300C\u73B0\u6709 Node + \u5185\u7F51 npm \u6E90\u300D\u6A21\u5F0F\u5FC5\u987B\u586B\u5199\u5185\u7F51 npm \u6E90\u5730\u5740",
  password: "SSH \u5BC6\u7801",
  passwordWarning: "\u4EC5\u5B58\u4E8E\u5185\u5B58\uFF0C\u4E0D\u4F1A\u5199\u5165\u78C1\u76D8\u3002\u7559\u7A7A\u5219\u4F7F\u7528\u4E3B\u673A\u7684 IdentityFile\u3002",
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
  wslChecking: "\u6B63\u5728\u68C0\u6D4B WSL\u2026",
  wslNotInstalledTitle: "WSL \u672A\u5B89\u88C5\u6216\u65E0\u53EF\u7528\u53D1\u884C\u7248",
  wslNotInstalledHint: "\u8BF7\u5148\u5B89\u88C5 WSL \u5E76\u6DFB\u52A0 Linux \u53D1\u884C\u7248\u3002\u5728 PowerShell\uFF08\u7BA1\u7406\u5458\uFF09\u4E2D\u8FD0\u884C\uFF1Awsl --install -d Ubuntu\uFF0C\u7136\u540E\u91CD\u542F\u5E94\u7528\u518D\u8BD5\u3002"
};
var en = {
  nav: "Remote Sessions",
  sectionIntro: "Manage SSH and WSL remote sessions: installs dsh on a remote environment and serves its UI to this browser; LLM credentials never leave this machine.",
  sshSectionIntro: "Connect to a remote host via SSH and run dsh there; sessions live in this dsh process \u2014 quitting dsh disconnects or keeps the remote per config.",
  wslSectionIntro: "Connect to a local WSL (Windows Subsystem for Linux) distribution and run dsh inside it; no SSH configuration needed.",
  menuSsh: "SSH",
  menuWsl: "WSL",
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
  localResourceDownloadAuto: "Auto (proxy only if remote unreachable)",
  localResourceDownloadAlways: "Always via this machine",
  localResourceDownloadOff: "Direct from remote",
  deploymentMode: "Runtime deployment",
  deploymentModeAuto: "Auto install",
  deploymentModeExisting: "Existing Node + intranet registry",
  deploymentModeOffline: "Strict offline",
  existingNodePath: "Remote Node path (empty = probe from PATH)",
  npmRegistry: "Intranet npm registry (required for existing)",
  npmRegistryRequired: "The existing Node + intranet npm registry mode requires an intranet npm registry URL",
  password: "SSH password",
  passwordWarning: "Kept in memory only, never written to disk. Leave empty to use the host IdentityFile.",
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
  wslChecking: "Checking WSL\u2026",
  wslNotInstalledTitle: "WSL not installed or no distributions available",
  wslNotInstalledHint: "Please install WSL and add a Linux distribution. Run in PowerShell (Admin): wsl --install -d Ubuntu, then restart the app."
};

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/base.module.css
var base_default = { "scope": "dre-scope_f074bd" };

// src/plugin-client/remote-session-page.tsx
var React22 = __toESM(require("react"), 1);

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
async function fetchSessionLog(sessionId, since, epoch) {
  const params = new URLSearchParams({ id: sessionId, since: String(since) });
  if (epoch !== void 0 && epoch !== "") params.set("epoch", epoch);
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
async function fetchHostPlatform() {
  try {
    const result = await request("/platform");
    return result.platform;
  } catch {
    return void 0;
  }
}
async function probeWslDistros(refresh = false) {
  const result = await request(
    `/wsl-distros${refresh ? "?refresh=1" : ""}`
  );
  return { distros: result.distros, ...result.error !== void 0 ? { error: result.error } : {} };
}
async function fetchDshVersions() {
  return request("/dsh-versions");
}
async function fetchNodeVersions() {
  return request("/node-versions");
}

// src/plugin-client/ssh-panel.tsx
var React20 = __toESM(require("react"), 1);

// src/plugin-client/remote-window.tsx
var React = __toESM(require("react"), 1);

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
  const target = React.useSyncExternalStore(subscribe, getTarget);
  React.useEffect(() => {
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

// src/plugin-client/ssh-connect-form.tsx
var React16 = __toESM(require("react"), 1);

// src/plugin-client/host-picker.tsx
var React4 = __toESM(require("react"), 1);

// src/plugin-client/ui/state-dot.tsx
var React2 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/state-dot.module.css
var state_dot_default = { "dot": "dre-dot_90edaa", "spinner": "dre-spinner_90edaa", "spinnerTrack": "dre-spinnerTrack_90edaa", "spinnerArc": "dre-spinnerArc_90edaa", "spinnerRotor": "dre-spinnerRotor_90edaa", "spinnerClip": "dre-spinnerClip_90edaa" };

// src/plugin-client/ui/cx.ts
function cx(...parts) {
  return parts.filter((part) => typeof part === "string" && part !== "").join(" ");
}

// src/plugin-client/ui/state-dot.tsx
function OngoingLoader(props) {
  const { edge, className } = props;
  const style = {
    width: edge,
    height: edge,
    "--dre-state-dot-stroke": `${edge / 12}px`,
    "--dre-state-dot-inset": `${edge / 16}px`
  };
  return /* @__PURE__ */ React2.createElement("span", { className: cx(state_dot_default.spinner, className), "data-state": "ongoing", style, "aria-hidden": "true" }, /* @__PURE__ */ React2.createElement("span", { className: state_dot_default.spinnerTrack }), /* @__PURE__ */ React2.createElement("span", { className: state_dot_default.spinnerRotor }, /* @__PURE__ */ React2.createElement("span", { className: state_dot_default.spinnerClip, "data-side": "left" }, /* @__PURE__ */ React2.createElement("span", { className: state_dot_default.spinnerArc })), /* @__PURE__ */ React2.createElement("span", { className: state_dot_default.spinnerClip, "data-side": "right" }, /* @__PURE__ */ React2.createElement("span", { className: state_dot_default.spinnerArc }))));
}
function StateDot(props) {
  const { state, size, className } = props;
  const edge = size ?? (state === "ongoing" ? 16 : 10);
  if (state === "ongoing") return /* @__PURE__ */ React2.createElement(OngoingLoader, { edge, className });
  return /* @__PURE__ */ React2.createElement(
    "span",
    {
      className: cx(state_dot_default.dot, className),
      "data-state": state,
      style: { width: edge, height: edge },
      "aria-hidden": "true"
    }
  );
}

// src/plugin-client/use-combobox.ts
var React3 = __toESM(require("react"), 1);
var DROPDOWN_MAX_HEIGHT = 240;
function useCombobox(options) {
  const { id, value, items, onPick } = options;
  const [open, setOpen] = React3.useState(false);
  const [highlighted, setHighlighted] = React3.useState(0);
  const rootRef = React3.useRef(null);
  const listId = `${id}-listbox`;
  const filter = value.trim().toLowerCase();
  const visible = React3.useMemo(
    () => filter === "" ? [...items] : items.filter((item) => item.match.includes(filter)),
    [items, filter]
  );
  React3.useEffect(() => {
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
  React3.useEffect(() => {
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
      const forward = event.key === "ArrowDown";
      if (!open) {
        setOpen(true);
        setHighlighted(visible.length === 0 ? 0 : forward ? 0 : visible.length - 1);
        return;
      }
      setHighlighted((index) => visible.length === 0 ? 0 : (index + (forward ? 1 : -1) + visible.length) % visible.length);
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
      setHighlighted(0);
      setOpen(true);
    },
    onClick: () => {
      setHighlighted(0);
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
  return /* @__PURE__ */ React4.createElement("div", { ref: combo.rootRef, className: picker_default.root }, /* @__PURE__ */ React4.createElement(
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
  ), open ? /* @__PURE__ */ React4.createElement("ul", { id: listId, role: "listbox", className: picker_default.listbox, style: { maxHeight: DROPDOWN_MAX_HEIGHT } }, visible.length === 0 ? /* @__PURE__ */ React4.createElement("li", { role: "presentation", className: picker_default.noMatch }, t("hostPickerNoMatch")) : visible.map((item, index) => {
    const { host } = item;
    const connected = connectedHosts.has(host.alias);
    const target = `${host.user === "" ? "" : `${host.user}@`}${host.hostName}:${host.port}`;
    const optionId = `${listId}-${index}`;
    return /* @__PURE__ */ React4.createElement(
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
      /* @__PURE__ */ React4.createElement("span", { className: picker_default.alias }, host.alias),
      /* @__PURE__ */ React4.createElement("span", { className: picker_default.target }, target),
      connected ? /* @__PURE__ */ React4.createElement("span", { className: picker_default.connected }, /* @__PURE__ */ React4.createElement(StateDot, { state: "done", size: 8 }), t("stateConnected")) : null
    );
  })) : null);
}

// src/plugin-client/version-picker.tsx
var React5 = __toESM(require("react"), 1);
function VersionPicker(props) {
  const { id, value, onChange, versions, placeholder } = props;
  const items = versions.map((version) => ({ key: version, match: version.toLowerCase() }));
  const combo = useCombobox({ id, value, items, onPick: (item) => {
    onChange(item.key);
  } });
  const { open, visible, highlighted, listId, activeDescendant } = combo;
  return /* @__PURE__ */ React5.createElement("div", { ref: combo.rootRef, className: picker_default.root }, /* @__PURE__ */ React5.createElement(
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
  ), open ? /* @__PURE__ */ React5.createElement("ul", { id: listId, role: "listbox", className: picker_default.listbox, style: { maxHeight: DROPDOWN_MAX_HEIGHT } }, visible.length === 0 ? /* @__PURE__ */ React5.createElement("li", { role: "presentation", className: picker_default.noMatch }, value) : visible.map((item, index) => /* @__PURE__ */ React5.createElement(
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
    /* @__PURE__ */ React5.createElement("span", { className: picker_default.alias }, item.key)
  ))) : null);
}

// src/plugin-client/use-dsh-versions.ts
var React6 = __toESM(require("react"), 1);
function useDshVersions() {
  const [versions, setVersions] = React6.useState([]);
  React6.useEffect(() => {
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
var React7 = __toESM(require("react"), 1);
function useNodeVersions() {
  const [versions, setVersions] = React7.useState([]);
  React7.useEffect(() => {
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
var React12 = __toESM(require("react"), 1);

// src/plugin-client/ui/button.tsx
var React8 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/button.module.css
var button_default = { "button": "dre-button_6f39e7", "md": "dre-md_6f39e7", "sm": "dre-sm_6f39e7", "primary": "dre-primary_6f39e7", "ghost": "dre-ghost_6f39e7", "outline": "dre-outline_6f39e7", "danger": "dre-danger_6f39e7", "icon": "dre-icon_6f39e7", "iconButton": "dre-iconButton_6f39e7" };

// src/plugin-client/ui/button.tsx
function ButtonImpl({ variant = "ghost", size = "md", icon, className, children, type = "button", ...rest }, ref) {
  const iconOnly = children === void 0 || children === null;
  return /* @__PURE__ */ React8.createElement(
    "button",
    {
      ref,
      type,
      className: cx(button_default.button, button_default[variant], button_default[size], iconOnly && button_default.iconButton, className),
      ...rest
    },
    icon !== void 0 && icon !== null && /* @__PURE__ */ React8.createElement("span", { className: button_default.icon }, icon),
    children
  );
}
var Button = React8.forwardRef(ButtonImpl);

// src/plugin-client/ui/input.tsx
var React9 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/ui/input.module.css
var input_default = { "wrap": "dre-wrap_907da7", "input": "dre-input_907da7", "icon": "dre-icon_907da7", "mono": "dre-mono_907da7" };

// src/plugin-client/ui/input.tsx
function Input(props) {
  const { icon, mono = false, className, style, inputStyle, ...rest } = props;
  return /* @__PURE__ */ React9.createElement("span", { className: cx(input_default.wrap, mono && input_default.mono, className), style }, icon !== void 0 && icon !== null && /* @__PURE__ */ React9.createElement("span", { className: input_default.icon }, icon), /* @__PURE__ */ React9.createElement("input", { className: input_default.input, style: inputStyle, ...rest }));
}

// src/plugin-client/ui/icons.tsx
var React10 = __toESM(require("react"), 1);
var SIZE = 16;
function renderSvg(props, children) {
  const size = props.size ?? SIZE;
  return /* @__PURE__ */ React10.createElement(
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
  return renderSvg(props, /* @__PURE__ */ React10.createElement(React10.Fragment, null, /* @__PURE__ */ React10.createElement("path", { d: "M13.5 8a5.5 5.5 0 1 1-1.6-3.9" }), /* @__PURE__ */ React10.createElement("path", { d: "M13.5 2.5v3h-3" })));
}
function IconClose(props = {}) {
  return renderSvg(props, /* @__PURE__ */ React10.createElement("path", { d: "M4 4l8 8M12 4l-8 8" }));
}

// src/plugin-client/dialogs/dialog-shell.tsx
var React11 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/dialog.module.css
var dialog_default = { "backdrop": "dre-backdrop_be53ef", "dialog": "dre-dialog_be53ef", "title": "dre-title_be53ef", "body": "dre-body_be53ef", "hint": "dre-hint_be53ef", "footer": "dre-footer_be53ef", "header": "dre-header_be53ef", "loadState": "dre-loadState_be53ef", "errorState": "dre-errorState_be53ef", "loadError": "dre-loadError_be53ef", "saveError": "dre-saveError_be53ef", "row": "dre-row_be53ef", "rowAction": "dre-rowAction_be53ef", "addRow": "dre-addRow_be53ef", "skipHint": "dre-skipHint_be53ef", "mono": "dre-mono_be53ef", "chainList": "dre-chainList_be53ef", "hopBlock": "dre-hopBlock_be53ef" };

// src/plugin-client/dialogs/dialog-shell.tsx
var FOCUSABLE = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
function DialogShell(props) {
  const { title, closeLabel, onClose, children, footer, triggerRef } = props;
  const dialogRef = React11.useRef(null);
  const titleId = React11.useId();
  React11.useEffect(() => {
    dialogRef.current?.focus();
    return () => {
      triggerRef.current?.focus();
    };
  }, [triggerRef]);
  React11.useEffect(() => {
    const onKeyDown = (event) => {
      if (event.isComposing) return;
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const root = dialogRef.current;
      if (root === null) return;
      const focusables = [...root.querySelectorAll(FOCUSABLE)];
      if (focusables.length === 0) {
        event.preventDefault();
        root.focus();
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (!(active instanceof Node) || !root.contains(active)) {
        event.preventDefault();
        (event.shiftKey ? last : first)?.focus();
        return;
      }
      if (event.shiftKey && (active === first || active === root)) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);
  return /* @__PURE__ */ React11.createElement("div", { className: dialog_default.backdrop }, /* @__PURE__ */ React11.createElement(
    "div",
    {
      ref: dialogRef,
      role: "dialog",
      "aria-modal": "true",
      "aria-labelledby": titleId,
      tabIndex: -1,
      className: dialog_default.dialog
    },
    /* @__PURE__ */ React11.createElement("div", { className: dialog_default.header }, /* @__PURE__ */ React11.createElement("h2", { id: titleId, className: dialog_default.title }, title), /* @__PURE__ */ React11.createElement(Button, { variant: "ghost", size: "sm", icon: /* @__PURE__ */ React11.createElement(IconClose, null), "aria-label": closeLabel, onClick: onClose })),
    /* @__PURE__ */ React11.createElement("div", { className: dialog_default.body }, children),
    /* @__PURE__ */ React11.createElement("div", { className: dialog_default.footer }, footer)
  ));
}
function dialogLoadState(phase, loadError, onRetry, t) {
  if (phase === "loading") return /* @__PURE__ */ React11.createElement("div", { className: dialog_default.loadState }, t("dlgLoading"));
  if (phase === "error") {
    return /* @__PURE__ */ React11.createElement("div", { className: dialog_default.errorState }, /* @__PURE__ */ React11.createElement("p", { className: dialog_default.loadError, role: "alert" }, t("dlgLoadError"), loadError), /* @__PURE__ */ React11.createElement(Button, { variant: "outline", size: "sm", onClick: onRetry }, t("retry")));
  }
  return null;
}
function DialogHint(props) {
  return /* @__PURE__ */ React11.createElement("p", { className: dialog_default.hint }, props.children);
}
function DialogSaveError(props) {
  return /* @__PURE__ */ React11.createElement("p", { className: dialog_default.saveError, role: "alert" }, props.children);
}
function DialogRow(props) {
  return /* @__PURE__ */ React11.createElement("div", { className: dialog_default.row }, props.children);
}
var rowActionClass = dialog_default.rowAction;
function DialogAddRow(props) {
  return /* @__PURE__ */ React11.createElement("div", { className: dialog_default.addRow }, /* @__PURE__ */ React11.createElement(Button, { variant: "outline", size: "sm", onClick: props.onClick }, "+ ", props.label), props.hint !== void 0 && /* @__PURE__ */ React11.createElement("span", { className: dialog_default.skipHint }, props.hint));
}

// src/plugin-client/dialogs/env-dialog.tsx
var KEY_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
var RESERVED_KEYS = ["DSH_HOME", "DSH_AGENTS_HOME", "PATH"];
var CONTROL_CHAR_PATTERN = /[\u0000-\u001f\u007f]/;
function EnvDialog(props) {
  const { transportType, onClose, t, triggerRef } = props;
  const [rows, setRows] = React12.useState([]);
  const [loadPhase, setLoadPhase] = React12.useState("loading");
  const [loadError, setLoadError] = React12.useState("");
  const [saveError, setSaveError] = React12.useState("");
  const [busy, setBusy] = React12.useState(false);
  const [reloadTick, setReloadTick] = React12.useState(0);
  React12.useEffect(() => {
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
  return /* @__PURE__ */ React12.createElement(
    DialogShell,
    {
      title: t("envDialogTitle"),
      onClose,
      closeLabel: t("dlgClose"),
      triggerRef,
      footer: /* @__PURE__ */ React12.createElement(React12.Fragment, null, /* @__PURE__ */ React12.createElement(Button, { variant: "outline", disabled: busy, onClick: onClose }, t("dlgCancel")), /* @__PURE__ */ React12.createElement(Button, { variant: "primary", disabled: busy || loadPhase !== "ready", onClick: () => {
        void onSave();
      } }, busy ? t("dlgSaving") : t("dlgSave")))
    },
    /* @__PURE__ */ React12.createElement(DialogHint, null, t("envDialogHint")),
    /* @__PURE__ */ React12.createElement(DialogHint, null, t("envDialogDomainHint")),
    dialogLoadState(loadPhase, loadError, () => {
      setReloadTick((value) => value + 1);
    }, t),
    loadPhase === "ready" ? /* @__PURE__ */ React12.createElement(React12.Fragment, null, rows.map((row, index) => /* @__PURE__ */ React12.createElement(DialogRow, { key: index }, /* @__PURE__ */ React12.createElement(
      Input,
      {
        mono: true,
        "aria-label": t("envKey"),
        value: row.name,
        placeholder: t("envKey"),
        spellCheck: false,
        style: { flex: "0 0 38%" },
        onChange: (event) => updateRow(index, { name: event.target.value })
      }
    ), /* @__PURE__ */ React12.createElement(
      Input,
      {
        mono: true,
        "aria-label": t("envValue"),
        value: row.value,
        placeholder: t("envValue"),
        spellCheck: false,
        style: { flex: 1 },
        onChange: (event) => updateRow(index, { value: event.target.value })
      }
    ), /* @__PURE__ */ React12.createElement(
      Button,
      {
        variant: "ghost",
        size: "sm",
        icon: /* @__PURE__ */ React12.createElement(IconClose, null),
        className: rowActionClass,
        "aria-label": t("envRemoveRow"),
        title: t("envRemoveRow"),
        onClick: () => removeRow(index)
      }
    ))), /* @__PURE__ */ React12.createElement(DialogAddRow, { onClick: addRow, label: t("envAddRow"), hint: t("envSkipHint") })) : null,
    /* @__PURE__ */ React12.createElement(DialogHint, null, t("envDialogApplyHint")),
    saveError !== "" ? /* @__PURE__ */ React12.createElement(DialogSaveError, null, t("dlgSaveError"), saveError) : null
  );
}

// src/plugin-client/dialogs/proxy-dialog.tsx
var React13 = __toESM(require("react"), 1);
function ProxyDialog(props) {
  const { onClose, t, triggerRef } = props;
  const [proxy, setProxy] = React13.useState("");
  const [loadPhase, setLoadPhase] = React13.useState("loading");
  const [loadError, setLoadError] = React13.useState("");
  const [saveError, setSaveError] = React13.useState("");
  const [busy, setBusy] = React13.useState(false);
  const [reloadTick, setReloadTick] = React13.useState(0);
  React13.useEffect(() => {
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
  return /* @__PURE__ */ React13.createElement(
    DialogShell,
    {
      title: t("proxyDialogTitle"),
      onClose,
      closeLabel: t("dlgClose"),
      triggerRef,
      footer: /* @__PURE__ */ React13.createElement(React13.Fragment, null, /* @__PURE__ */ React13.createElement(Button, { variant: "outline", disabled: busy, onClick: onClose }, t("dlgCancel")), /* @__PURE__ */ React13.createElement(Button, { variant: "primary", disabled: busy || loadPhase !== "ready", onClick: () => {
        void onSave();
      } }, busy ? t("dlgSaving") : t("dlgSave")))
    },
    /* @__PURE__ */ React13.createElement(DialogHint, null, t("proxyDialogHint")),
    dialogLoadState(loadPhase, loadError, () => {
      setReloadTick((value) => value + 1);
    }, t),
    loadPhase === "ready" ? /* @__PURE__ */ React13.createElement(
      Input,
      {
        mono: true,
        "aria-label": t("proxyDialogTitle"),
        value: proxy,
        placeholder: t("proxyPlaceholder"),
        spellCheck: false,
        onChange: (event) => setProxy(event.target.value)
      }
    ) : null,
    /* @__PURE__ */ React13.createElement(DialogHint, null, t("proxyDialogApplyHint")),
    saveError !== "" ? /* @__PURE__ */ React13.createElement(DialogSaveError, null, t("dlgSaveError"), saveError) : null
  );
}

// src/plugin-client/dialogs/jump-host-dialog.tsx
var React14 = __toESM(require("react"), 1);
var AD_HOC_HOST_RE = /^([^@\s]+)@([^@\s]+?)(?::(\d+))?$/;
function JumpHostDialog(props) {
  const { hostValue, hosts, onClose, onSaved, t, triggerRef } = props;
  const trimmed = hostValue.trim();
  const configHost = trimmed !== "" ? hosts.find((item) => item.alias.toLowerCase() === trimmed.toLowerCase()) : void 0;
  const isAdHoc = configHost === void 0 && trimmed !== "" && AD_HOC_HOST_RE.test(trimmed);
  const mode = configHost !== void 0 ? "config" : isAdHoc ? "adHoc" : "unknown";
  const [rows, setRows] = React14.useState([]);
  const [loadPhase, setLoadPhase] = React14.useState("loading");
  const [loadError, setLoadError] = React14.useState("");
  const [saveError, setSaveError] = React14.useState("");
  const [busy, setBusy] = React14.useState(false);
  const [reloadTick, setReloadTick] = React14.useState(0);
  React14.useEffect(() => {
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
    let chainBody;
    if (configHost?.hasProxyJump !== true) {
      chainBody = /* @__PURE__ */ React14.createElement(DialogHint, null, t("jumpNoChain"));
    } else if (chain !== void 0 && chain.length > 0) {
      chainBody = /* @__PURE__ */ React14.createElement("ol", { className: dialog_default.chainList }, chain.map((hop, index) => /* @__PURE__ */ React14.createElement("li", { key: index, className: dialog_default.mono }, hop.username !== "" ? `${hop.username}@` : "", hop.host, ":", hop.port)));
    } else {
      chainBody = /* @__PURE__ */ React14.createElement(DialogHint, null, /* @__PURE__ */ React14.createElement("span", { className: dialog_default.mono }, configHost?.proxyJump));
    }
    return /* @__PURE__ */ React14.createElement(
      DialogShell,
      {
        title: `${t("jumpDialogTitle")}\uFF1A${configHost?.alias ?? ""}`,
        onClose,
        closeLabel: t("dlgClose"),
        triggerRef,
        footer: /* @__PURE__ */ React14.createElement(Button, { variant: "outline", onClick: onClose }, t("dlgClose"))
      },
      /* @__PURE__ */ React14.createElement(DialogHint, null, t("jumpConfigHint")),
      chainBody
    );
  }
  if (mode === "unknown") {
    return /* @__PURE__ */ React14.createElement(
      DialogShell,
      {
        title: t("jumpDialogTitle"),
        onClose,
        closeLabel: t("dlgClose"),
        triggerRef,
        footer: /* @__PURE__ */ React14.createElement(Button, { variant: "outline", onClick: onClose }, t("dlgClose"))
      },
      /* @__PURE__ */ React14.createElement(DialogHint, null, t("jumpUnknownHost"))
    );
  }
  return /* @__PURE__ */ React14.createElement(
    DialogShell,
    {
      title: `${t("jumpDialogTitle")}\uFF1A${trimmed}`,
      onClose,
      closeLabel: t("dlgClose"),
      triggerRef,
      footer: /* @__PURE__ */ React14.createElement(React14.Fragment, null, /* @__PURE__ */ React14.createElement(Button, { variant: "outline", disabled: busy, onClick: onClose }, t("dlgCancel")), /* @__PURE__ */ React14.createElement(Button, { variant: "primary", disabled: busy || loadPhase !== "ready", onClick: () => {
        void onSave();
      } }, busy ? t("dlgSaving") : t("dlgSave")))
    },
    /* @__PURE__ */ React14.createElement(DialogHint, null, t("jumpDirectHint")),
    dialogLoadState(loadPhase, loadError, () => {
      setReloadTick((value) => value + 1);
    }, t),
    loadPhase === "ready" ? /* @__PURE__ */ React14.createElement(React14.Fragment, null, rows.map((row, index) => /* @__PURE__ */ React14.createElement("div", { key: index, className: dialog_default.hopBlock }, /* @__PURE__ */ React14.createElement(DialogRow, null, /* @__PURE__ */ React14.createElement(
      Input,
      {
        mono: true,
        "aria-label": t("jumpTarget"),
        value: row.target,
        placeholder: t("jumpTarget"),
        spellCheck: false,
        style: { flex: 1 },
        onChange: (event) => updateRow(index, { target: event.target.value })
      }
    ), /* @__PURE__ */ React14.createElement(
      Button,
      {
        variant: "ghost",
        size: "sm",
        icon: /* @__PURE__ */ React14.createElement(IconClose, null),
        className: rowActionClass,
        "aria-label": t("jumpRemoveRow"),
        title: t("jumpRemoveRow"),
        onClick: () => removeRow(index)
      }
    )), /* @__PURE__ */ React14.createElement(DialogRow, null, /* @__PURE__ */ React14.createElement(
      Input,
      {
        mono: true,
        "aria-label": t("jumpIdentity"),
        value: row.identityFile,
        placeholder: t("jumpIdentity"),
        spellCheck: false,
        style: { flex: 1 },
        onChange: (event) => updateRow(index, { identityFile: event.target.value })
      }
    ), /* @__PURE__ */ React14.createElement(
      Input,
      {
        mono: true,
        "aria-label": t("jumpPassword"),
        type: "password",
        value: row.password,
        placeholder: t("jumpPassword"),
        autoComplete: "off",
        style: { flex: "0 0 32%" },
        onChange: (event) => updateRow(index, { password: event.target.value })
      }
    )))), /* @__PURE__ */ React14.createElement(DialogAddRow, { onClick: addRow, label: t("jumpAddRow"), hint: t("jumpPasswordHint") })) : null,
    saveError !== "" ? /* @__PURE__ */ React14.createElement(DialogSaveError, null, t("dlgSaveError"), saveError) : null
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

// src/plugin-client/field.tsx
var React15 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/form.module.css
var form_default = { "form": "dre-form_4f60da", "fields": "dre-fields_4f60da", "field": "dre-field_4f60da", "label": "dre-label_4f60da", "helper": "dre-helper_4f60da", "fieldError": "dre-fieldError_4f60da", "inlineRow": "dre-inlineRow_4f60da", "select": "dre-select_4f60da", "check": "dre-check_4f60da", "disclosure": "dre-disclosure_4f60da", "summary": "dre-summary_4f60da", "chevron": "dre-chevron_4f60da", "disclosureBody": "dre-disclosureBody_4f60da", "dialogEntries": "dre-dialogEntries_4f60da", "footer": "dre-footer_4f60da", "formError": "dre-formError_4f60da" };

// src/plugin-client/field.tsx
function Field(props) {
  const { label, children, helper, error, className } = props;
  const id = React15.useId();
  const hasError = error !== void 0 && error !== "";
  let describedBy = "";
  if (hasError) describedBy = `${id}-error`;
  else if (helper !== void 0) describedBy = `${id}-helper`;
  let footer = null;
  if (hasError) footer = /* @__PURE__ */ React15.createElement("p", { id: `${id}-error`, className: form_default.fieldError, role: "alert" }, error);
  else if (helper !== void 0) footer = /* @__PURE__ */ React15.createElement("p", { id: `${id}-helper`, className: form_default.helper }, helper);
  return /* @__PURE__ */ React15.createElement("div", { className: cx(form_default.field, className), "data-invalid": hasError || void 0 }, /* @__PURE__ */ React15.createElement("label", { className: form_default.label, htmlFor: id }, label), children({ id, describedBy }), footer);
}

// src/plugin-client/ssh-connect-form.tsx
var LAST_CWD_KEY_PREFIX = "dsh-remote-explorer:lastCwd:";
var DSH_VERSION_KEY = "dsh-remote-explorer:dshVersion:ssh";
var NODE_VERSION_KEY = "dsh-remote-explorer:nodeVersion:ssh";
var AD_HOC_HOST_RE2 = /^([^@\s]+)@([^@\s]+?)(?::(\d+))?$/;
function SshConnectForm(props) {
  const { t, hosts, connectedHostAliases, onConnected, onDisconnectHost, onRefreshHosts } = props;
  const [host, setHost] = React16.useState("");
  const [cwd, setCwd] = React16.useState("");
  const [password, setPassword] = React16.useState("");
  const [privateKey, setPrivateKey] = React16.useState("");
  const [localPort, setLocalPort] = React16.useState("");
  const [nodeVersion, setNodeVersion] = React16.useState(() => {
    try {
      return localStorage.getItem(NODE_VERSION_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [dshVersion, setDshVersion] = React16.useState(() => {
    try {
      return localStorage.getItem(DSH_VERSION_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [forceRestart, setForceRestart] = React16.useState(false);
  const [refreshMirrors, setRefreshMirrors] = React16.useState(false);
  const [localResourceDownload, setLocalResourceDownload] = React16.useState("auto");
  const [deploymentMode, setDeploymentMode] = React16.useState(void 0);
  const [nodePath, setNodePath] = React16.useState("");
  const [npmRegistry, setNpmRegistry] = React16.useState("");
  const [autoNpmRegistry, setAutoNpmRegistry] = React16.useState("");
  const [busy, setBusy] = React16.useState(false);
  const [formError, setFormError] = React16.useState("");
  const jumpButtonRef = React16.useRef(null);
  const envButtonRef = React16.useRef(null);
  const proxyButtonRef = React16.useRef(null);
  const detailsRef = React16.useRef(null);
  const [openDialog, setOpenDialog] = React16.useState(null);
  const closeDialog = React16.useCallback(() => {
    setOpenDialog(null);
  }, []);
  const [jumpEntries, setJumpEntries] = React16.useState(void 0);
  const dshVersions = useDshVersions();
  const nodeVersions = useNodeVersions();
  React16.useEffect(() => {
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
  const renderPrimaryActions = () => {
    if (host.trim() !== "" && connectedHostAliases.has(host.trim())) {
      return /* @__PURE__ */ React16.createElement(Button, { variant: "danger", disabled: busy, onClick: () => {
        void onDisconnectHost(host.trim());
      } }, busy ? t("connecting") : t("disconnect"));
    }
    if (DESKTOP) {
      return /* @__PURE__ */ React16.createElement(Button, { variant: "primary", disabled: busy || host.trim() === "", onClick: () => {
        void onConnect("window");
      } }, busy ? t("connecting") : t("connectWindow"));
    }
    return /* @__PURE__ */ React16.createElement(React16.Fragment, null, /* @__PURE__ */ React16.createElement(Button, { variant: "primary", disabled: busy || host.trim() === "", onClick: () => {
      void onConnect("current");
    } }, busy ? t("connecting") : t("connectCurrent")), /* @__PURE__ */ React16.createElement(Button, { variant: "outline", disabled: busy || host.trim() === "", onClick: () => {
      void onConnect("new");
    } }, t("connectNew")));
  };
  return /* @__PURE__ */ React16.createElement("section", { className: form_default.form }, /* @__PURE__ */ React16.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React16.createElement(Field, { label: t("host"), helper: t("hostHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React16.createElement("span", { className: form_default.inlineRow }, /* @__PURE__ */ React16.createElement(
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
  ), /* @__PURE__ */ React16.createElement(
    Button,
    {
      variant: "ghost",
      size: "sm",
      "aria-label": t("refreshHosts"),
      icon: /* @__PURE__ */ React16.createElement(IconRefresh, null),
      title: t("refreshHosts"),
      onClick: onRefreshHosts
    }
  ))), /* @__PURE__ */ React16.createElement(Field, { label: t("cwd"), helper: t("cwdHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React16.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: cwd,
      placeholder: t("cwdPlaceholder"),
      onChange: (event) => setCwd(event.target.value)
    }
  )), /* @__PURE__ */ React16.createElement(Field, { label: t("password"), helper: t("passwordWarning") }, ({ id, describedBy }) => /* @__PURE__ */ React16.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      type: "password",
      autoComplete: "off",
      value: password,
      onChange: (event) => setPassword(event.target.value)
    }
  ))), /* @__PURE__ */ React16.createElement("details", { ref: detailsRef, className: form_default.disclosure }, /* @__PURE__ */ React16.createElement("summary", { className: form_default.summary }, /* @__PURE__ */ React16.createElement("span", { className: form_default.chevron, "aria-hidden": "true" }), t("advanced")), /* @__PURE__ */ React16.createElement("div", { className: form_default.disclosureBody }, /* @__PURE__ */ React16.createElement("div", { className: form_default.dialogEntries }, /* @__PURE__ */ React16.createElement(Button, { ref: jumpButtonRef, variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("jump");
  } }, t("advancedJump")), /* @__PURE__ */ React16.createElement(Button, { ref: envButtonRef, variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("env");
  } }, t("advancedEnv")), /* @__PURE__ */ React16.createElement(Button, { ref: proxyButtonRef, variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("proxy");
  } }, t("advancedProxy"))), /* @__PURE__ */ React16.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React16.createElement(Field, { label: t("privateKey") }, ({ id }) => /* @__PURE__ */ React16.createElement(
    Input,
    {
      id,
      mono: true,
      value: privateKey,
      placeholder: "~/.ssh/id_ed25519",
      onChange: (event) => setPrivateKey(event.target.value)
    }
  )), /* @__PURE__ */ React16.createElement(Field, { label: t("localPort") }, ({ id }) => /* @__PURE__ */ React16.createElement(
    Input,
    {
      id,
      inputMode: "numeric",
      value: localPort,
      placeholder: "0",
      onChange: (event) => setLocalPort(event.target.value)
    }
  )), /* @__PURE__ */ React16.createElement(Field, { label: t("nodeVersion") }, ({ id }) => /* @__PURE__ */ React16.createElement(
    VersionPicker,
    {
      id,
      value: nodeVersion,
      onChange: setNodeVersion,
      versions: nodeVersions,
      placeholder: nodeVersions[0] ?? "v24"
    }
  )), /* @__PURE__ */ React16.createElement(Field, { label: t("dshVersion") }, ({ id }) => /* @__PURE__ */ React16.createElement(VersionPicker, { id, value: dshVersion, onChange: setDshVersion, versions: dshVersions })), /* @__PURE__ */ React16.createElement(Field, { label: t("deploymentMode") }, ({ id }) => /* @__PURE__ */ React16.createElement(
    "select",
    {
      id,
      className: form_default.select,
      value: deploymentMode ?? "auto",
      onChange: (event) => {
        onDeploymentModeChange(event.target.value);
      }
    },
    /* @__PURE__ */ React16.createElement("option", { value: "auto" }, t("deploymentModeAuto")),
    /* @__PURE__ */ React16.createElement("option", { value: "existing" }, t("deploymentModeExisting")),
    /* @__PURE__ */ React16.createElement("option", { value: "offline" }, t("deploymentModeOffline"))
  )), deploymentMode === "existing" ? /* @__PURE__ */ React16.createElement(Field, { label: t("existingNodePath") }, ({ id }) => /* @__PURE__ */ React16.createElement(
    Input,
    {
      id,
      mono: true,
      value: nodePath,
      placeholder: "/opt/node/bin/node",
      onChange: (event) => setNodePath(event.target.value)
    }
  )) : null, deploymentMode !== "offline" ? /* @__PURE__ */ React16.createElement(Field, { label: t("npmRegistry"), error: registryError }, ({ id, describedBy }) => /* @__PURE__ */ React16.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: deploymentMode === "existing" ? npmRegistry : autoNpmRegistry,
      placeholder: "https://nexus.example.com/repository/npm/",
      onChange: (event) => deploymentMode === "existing" ? setNpmRegistry(event.target.value) : setAutoNpmRegistry(event.target.value)
    }
  )) : null, /* @__PURE__ */ React16.createElement(Field, { label: t("localResourceDownload") }, ({ id }) => /* @__PURE__ */ React16.createElement(
    "select",
    {
      id,
      className: form_default.select,
      value: localResourceDownload,
      onChange: (event) => {
        onLocalResourceDownloadChange(event.target.value);
      }
    },
    /* @__PURE__ */ React16.createElement("option", { value: "auto" }, t("localResourceDownloadAuto")),
    /* @__PURE__ */ React16.createElement("option", { value: "always" }, t("localResourceDownloadAlways")),
    /* @__PURE__ */ React16.createElement("option", { value: "off" }, t("localResourceDownloadOff"))
  )), /* @__PURE__ */ React16.createElement("label", { className: form_default.check }, /* @__PURE__ */ React16.createElement(
    "input",
    {
      type: "checkbox",
      checked: forceRestart,
      onChange: (event) => setForceRestart(event.target.checked)
    }
  ), t("forceRestart")), /* @__PURE__ */ React16.createElement("label", { className: form_default.check }, /* @__PURE__ */ React16.createElement(
    "input",
    {
      type: "checkbox",
      checked: refreshMirrors,
      onChange: (event) => setRefreshMirrors(event.target.checked)
    }
  ), t("refreshMirrors"))))), /* @__PURE__ */ React16.createElement("div", { className: form_default.footer }, renderPrimaryActions(), formError !== "" ? /* @__PURE__ */ React16.createElement("p", { className: form_default.formError, role: "alert" }, t("connectError"), "\uFF1A", formError) : null), openDialog === "jump" ? /* @__PURE__ */ React16.createElement(
    JumpHostDialog,
    {
      hostValue: host,
      hosts,
      onClose: closeDialog,
      triggerRef: jumpButtonRef,
      onSaved: (entries) => {
        setJumpEntries(entries);
      },
      t
    }
  ) : null, openDialog === "env" ? /* @__PURE__ */ React16.createElement(EnvDialog, { transportType: "ssh", onClose: closeDialog, t, triggerRef: envButtonRef }) : null, openDialog === "proxy" ? /* @__PURE__ */ React16.createElement(ProxyDialog, { onClose: closeDialog, t, triggerRef: proxyButtonRef }) : null);
}
function stripJumpPasswords(entries) {
  return entries.map((entry) => ({
    target: entry.target,
    ...entry.identityFile !== void 0 ? { identityFile: entry.identityFile } : {}
  }));
}

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/page.module.css
var page_default = { "page": "dre-page_adad6d", "head": "dre-head_adad6d", "heading": "dre-heading_adad6d", "title": "dre-title_adad6d", "intro": "dre-intro_adad6d", "tabs": "dre-tabs_adad6d", "tab": "dre-tab_adad6d", "divider": "dre-divider_adad6d", "body": "dre-body_adad6d", "panel": "dre-panel_adad6d", "countdown": "dre-countdown_adad6d", "check": "dre-check_adad6d", "sectionHead": "dre-sectionHead_adad6d", "sectionContext": "dre-sectionContext_adad6d", "notice": "dre-notice_adad6d", "noticeTitle": "dre-noticeTitle_adad6d" };

// src/plugin-client/session-list.tsx
var React17 = __toESM(require("react"), 1);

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
  return Object.hasOwn(STATE_DOT_SEMANTICS, tag) ? tag : "idle";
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
  return /* @__PURE__ */ React17.createElement("li", { className: session_default.item, "data-selected": selected || void 0, "data-external": external || void 0 }, /* @__PURE__ */ React17.createElement(
    "button",
    {
      type: "button",
      className: session_default.row,
      "aria-pressed": selected,
      onClick: () => {
        onSelect(sessionId);
      }
    },
    /* @__PURE__ */ React17.createElement(StateDot, { state: dot }),
    /* @__PURE__ */ React17.createElement("span", { className: session_default.identity }, /* @__PURE__ */ React17.createElement("span", { className: session_default.host }, session.hostAlias), /* @__PURE__ */ React17.createElement("span", { className: session_default.meta }, /* @__PURE__ */ React17.createElement("span", { className: session_default.path }, cwd), session.localPort !== void 0 && /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement("span", { className: session_default.metaSeparator, "aria-hidden": "true" }, "\xB7"), /* @__PURE__ */ React17.createElement("span", { className: session_default.port }, "127.0.0.1:", session.localPort)))),
    /* @__PURE__ */ React17.createElement("span", { className: session_default.badge, "data-state": dot }, stateLabel)
  ), /* @__PURE__ */ React17.createElement("span", { className: session_default.actions }, external ? /* @__PURE__ */ React17.createElement("span", { className: session_default.badge, title: t("external") }, t("externalShort")) : null, ready && url !== void 0 && (isDesktop ? (
    // 桌面端单入口：开整窗浮动桌面（跨 origin 导航会被桌面壳甩给系统浏览器）
    /* @__PURE__ */ React17.createElement(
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
    /* @__PURE__ */ React17.createElement(React17.Fragment, null, /* @__PURE__ */ React17.createElement(
      Button,
      {
        size: "sm",
        variant: "outline",
        onClick: () => {
          window.location.href = url;
        }
      },
      t("enterCurrent")
    ), /* @__PURE__ */ React17.createElement("a", { href: url, target: "_blank", rel: "noreferrer", className: session_default.link }, t("openNew"), " \u2197"))
  )), !external && /* @__PURE__ */ React17.createElement(Button, { size: "sm", variant: "danger", onClick: () => {
    onDisconnect(sessionId);
  } }, t("disconnect"))), session.connectError !== void 0 && /* @__PURE__ */ React17.createElement("span", { className: session_default.notice, role: "alert" }, session.connectError), missingKeys.length > 0 && /* @__PURE__ */ React17.createElement("span", { className: session_default.notice, "data-kind": "warn" }, t("missingKeys"), ": ", missingKeys.join(", ")));
}
function SessionList(props) {
  const { sessions, loadError, t } = props;
  return /* @__PURE__ */ React17.createElement(React17.Fragment, null, loadError !== "" && /* @__PURE__ */ React17.createElement("p", { className: session_default.loadError, role: "alert" }, t("loadError"), "\uFF1A", loadError), sessions.length === 0 ? /* @__PURE__ */ React17.createElement("div", { className: session_default.empty }, t("noSessions")) : /* @__PURE__ */ React17.createElement("ul", { className: session_default.list, "aria-label": t("sessions") }, sessions.map((session) => /* @__PURE__ */ React17.createElement(SessionRow, { key: session.sessionId, ...props, session }))));
}

// src/plugin-client/log-view.tsx
var React18 = __toESM(require("react"), 1);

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
  const boxRef = React18.useRef(null);
  const stickRef = React18.useRef(true);
  React18.useEffect(() => {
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
  React18.useEffect(() => {
    stickRef.current = true;
  }, [selectedId]);
  React18.useEffect(() => {
    const box = boxRef.current;
    if (box === null || !stickRef.current) return;
    box.scrollTop = box.scrollHeight;
  }, [log2]);
  let body;
  if (selectedId === null) {
    body = /* @__PURE__ */ React18.createElement("span", { className: log_default.empty }, t("logEmpty"));
  } else if (log2.length === 0) {
    body = /* @__PURE__ */ React18.createElement("span", { className: log_default.empty }, t("logPending"));
  } else {
    body = log2.map((entry) => /* @__PURE__ */ React18.createElement("div", { key: entry.seq, className: log_default.line, "data-kind": entry.kind }, /* @__PURE__ */ React18.createElement("span", { className: log_default.time }, formatClock(entry.ts)), " ", /* @__PURE__ */ React18.createElement("span", { className: log_default.kind }, "[", t(KIND_LABEL_KEYS[entry.kind]), "]"), " ", entry.text));
  }
  return /* @__PURE__ */ React18.createElement(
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
    body
  );
}

// src/plugin-client/use-session-polling.ts
var React19 = __toESM(require("react"), 1);

// src/plugin-client/log-cursor.ts
var EMPTY_LOG_CURSOR = { epoch: null, lastSeq: 0, log: [] };
function applyLogDelta(state, response) {
  const nextEpoch = response.epoch ?? state.epoch;
  const reset = response.reset === true || response.epoch !== void 0 && state.epoch !== null && response.epoch !== state.epoch;
  if (reset) {
    const lastSeq2 = response.log[response.log.length - 1]?.seq ?? 0;
    return { epoch: nextEpoch, lastSeq: lastSeq2, log: response.log };
  }
  if (response.log.length === 0) {
    return nextEpoch === state.epoch ? state : { ...state, epoch: nextEpoch };
  }
  const lastSeq = response.log[response.log.length - 1]?.seq ?? state.lastSeq;
  return { epoch: nextEpoch, lastSeq, log: [...state.log, ...response.log] };
}

// src/plugin-client/use-session-polling.ts
function useSessionPolling(options) {
  const { onSessionReady, onSessionError } = options;
  const [sessions, setSessions] = React19.useState([]);
  const [loadError, setLoadError] = React19.useState("");
  const [selectedId, setSelectedId] = React19.useState(null);
  const [log2, setLog] = React19.useState([]);
  const cursorRef = React19.useRef(EMPTY_LOG_CURSOR);
  const pendingNav = React19.useRef(null);
  const [countdown, setCountdown] = React19.useState(null);
  const onSessionReadyRef = React19.useRef(onSessionReady);
  onSessionReadyRef.current = onSessionReady;
  const onSessionErrorRef = React19.useRef(onSessionError);
  onSessionErrorRef.current = onSessionError;
  React19.useEffect(() => {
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
  React19.useEffect(() => {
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
  React19.useEffect(() => {
    if (selectedId === null) {
      setLog([]);
      cursorRef.current = EMPTY_LOG_CURSOR;
      return;
    }
    let stopped = false;
    cursorRef.current = EMPTY_LOG_CURSOR;
    setLog([]);
    const tick = async () => {
      try {
        const current = cursorRef.current;
        const result = await fetchSessionLog(selectedId, current.lastSeq, current.epoch ?? void 0);
        if (stopped) return;
        const next = applyLogDelta(cursorRef.current, result);
        if (next === cursorRef.current) return;
        cursorRef.current = next;
        setLog(next.log);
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
  const [hosts, setHosts] = React20.useState([]);
  const [stopRemote, setStopRemote] = React20.useState(true);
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
  const loadHosts = React20.useCallback(async (refresh) => {
    try {
      setHosts(await fetchHosts(refresh));
    } catch (error) {
      setLoadError(messageOf(error));
    }
  }, [setLoadError]);
  React20.useEffect(() => {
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
  const selected = sessions.find((item) => item.sessionId === selectedId);
  const connectedHostAliases = React20.useMemo(() => {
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
  return /* @__PURE__ */ React20.createElement("div", { className: page_default.panel }, countdown !== null ? /* @__PURE__ */ React20.createElement("div", { className: page_default.countdown }, /* @__PURE__ */ React20.createElement("span", null, t("countdown"), " ", countdown.seconds, "s"), /* @__PURE__ */ React20.createElement(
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
  )) : null, /* @__PURE__ */ React20.createElement(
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
  ), /* @__PURE__ */ React20.createElement("section", null, /* @__PURE__ */ React20.createElement("div", { className: page_default.sectionHead }, /* @__PURE__ */ React20.createElement("strong", null, t("sessions")), /* @__PURE__ */ React20.createElement("label", { className: page_default.check }, /* @__PURE__ */ React20.createElement(
    "input",
    {
      type: "checkbox",
      checked: stopRemote,
      onChange: (event) => setStopRemote(event.target.checked)
    }
  ), t("stopRemote"))), /* @__PURE__ */ React20.createElement(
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
  )), /* @__PURE__ */ React20.createElement("section", null, /* @__PURE__ */ React20.createElement("div", { className: page_default.sectionHead }, /* @__PURE__ */ React20.createElement("strong", null, t("log")), selected !== void 0 && /* @__PURE__ */ React20.createElement("span", { className: page_default.sectionContext }, selected.hostAlias)), /* @__PURE__ */ React20.createElement(LogView, { t, log: log2, selectedId })));
}

// src/plugin-client/wsl-panel.tsx
var React21 = __toESM(require("react"), 1);
var logger = createLogger("wsl-panel");
var LAST_CWD_KEY_PREFIX2 = "dsh-remote-explorer:wsl:lastCwd:";
var DSH_VERSION_KEY2 = "dsh-remote-explorer:dshVersion:wsl";
var NODE_VERSION_KEY2 = "dsh-remote-explorer:nodeVersion:wsl";
function WslSessionPanel(props) {
  const { t } = props;
  const [distroName, setDistroName] = React21.useState("");
  const [cwd, setCwd] = React21.useState("");
  const [wslUser, setWslUser] = React21.useState("");
  const [localPort, setLocalPort] = React21.useState("");
  const [nodeVersion, setNodeVersion] = React21.useState(() => {
    try {
      return localStorage.getItem(NODE_VERSION_KEY2) ?? "";
    } catch {
      return "";
    }
  });
  const [dshVersion, setDshVersion] = React21.useState(() => {
    try {
      return localStorage.getItem(DSH_VERSION_KEY2) ?? "";
    } catch {
      return "";
    }
  });
  const [forceRestart, setForceRestart] = React21.useState(false);
  const [busy, setBusy] = React21.useState(false);
  const [formError, setFormError] = React21.useState("");
  const [distros, setDistros] = React21.useState([]);
  const [distroError, setDistroError] = React21.useState("");
  const dshVersions = useDshVersions();
  const nodeVersions = useNodeVersions();
  const [stopRemote, setStopRemote] = React21.useState(true);
  const envButtonRef = React21.useRef(null);
  const [openDialog, setOpenDialog] = React21.useState(null);
  const closeDialog = React21.useCallback(() => {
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
  const loadDistros = React21.useCallback(async (refresh) => {
    try {
      const result = await probeWslDistros(refresh);
      setDistros(result.distros);
      setDistroError(result.error ?? "");
    } catch (error) {
      setLoadError(messageOf(error));
    }
  }, [setLoadError]);
  React21.useEffect(() => {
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
  const selected = sessions.find((item) => item.sessionId === selectedId);
  return /* @__PURE__ */ React21.createElement("div", { className: page_default.panel }, countdown !== null ? /* @__PURE__ */ React21.createElement("div", { className: page_default.countdown }, /* @__PURE__ */ React21.createElement("span", null, t("countdown"), " ", countdown.seconds, "s"), /* @__PURE__ */ React21.createElement(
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
  )) : null, /* @__PURE__ */ React21.createElement("section", { className: form_default.form }, /* @__PURE__ */ React21.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React21.createElement(
    Field,
    {
      label: t("wslDistro"),
      error: distroError === "" ? void 0 : `${t("loadError")}\uFF1A${distroError}`,
      helper: distroError === "" && distros.length === 0 ? t("wslNoDistros") : void 0
    },
    ({ id, describedBy }) => /* @__PURE__ */ React21.createElement("span", { className: form_default.inlineRow }, /* @__PURE__ */ React21.createElement(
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
    ), /* @__PURE__ */ React21.createElement("datalist", { id: `${id}-datalist` }, distros.map((distro) => /* @__PURE__ */ React21.createElement("option", { key: distro.name, value: distro.name }, `${distro.name} (${t("wslVersion")} ${distro.version}, ${formatState(distro.state)}${distro.isDefault ? `, ${t("wslDefault")}` : ""})`))), /* @__PURE__ */ React21.createElement(
      Button,
      {
        variant: "ghost",
        size: "sm",
        "aria-label": t("refreshDistros"),
        icon: /* @__PURE__ */ React21.createElement(IconRefresh, null),
        title: t("refreshDistros"),
        onClick: () => {
          void loadDistros(true);
        }
      }
    ))
  ), /* @__PURE__ */ React21.createElement(Field, { label: t("cwd"), helper: t("cwdHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: cwd,
      placeholder: t("cwdPlaceholder"),
      onChange: (event) => setCwd(event.target.value)
    }
  )), /* @__PURE__ */ React21.createElement(Field, { label: t("wslUser"), helper: t("wslUserHelper") }, ({ id, describedBy }) => /* @__PURE__ */ React21.createElement(
    Input,
    {
      id,
      "aria-describedby": describedBy,
      mono: true,
      value: wslUser,
      placeholder: t("wslUserPlaceholder"),
      onChange: (event) => setWslUser(event.target.value)
    }
  ))), /* @__PURE__ */ React21.createElement("details", { className: form_default.disclosure }, /* @__PURE__ */ React21.createElement("summary", { className: form_default.summary }, /* @__PURE__ */ React21.createElement("span", { className: form_default.chevron, "aria-hidden": "true" }), t("advanced")), /* @__PURE__ */ React21.createElement("div", { className: form_default.disclosureBody }, /* @__PURE__ */ React21.createElement("div", { className: form_default.dialogEntries }, /* @__PURE__ */ React21.createElement(Button, { ref: envButtonRef, variant: "outline", size: "sm", onClick: () => {
    setOpenDialog("env");
  } }, t("advancedEnv"))), /* @__PURE__ */ React21.createElement("div", { className: form_default.fields }, /* @__PURE__ */ React21.createElement(Field, { label: t("localPort") }, ({ id }) => /* @__PURE__ */ React21.createElement(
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
  )), /* @__PURE__ */ React21.createElement(Field, { label: t("dshVersion") }, ({ id }) => /* @__PURE__ */ React21.createElement(VersionPicker, { id, value: dshVersion, onChange: setDshVersion, versions: dshVersions })), /* @__PURE__ */ React21.createElement("label", { className: form_default.check }, /* @__PURE__ */ React21.createElement(
    "input",
    {
      type: "checkbox",
      checked: forceRestart,
      onChange: (event) => setForceRestart(event.target.checked)
    }
  ), t("forceRestart"))))), /* @__PURE__ */ React21.createElement("div", { className: form_default.footer }, DESKTOP ? /* @__PURE__ */ React21.createElement(
    Button,
    {
      variant: "primary",
      disabled: busy || distroName.trim() === "",
      onClick: () => {
        void onConnect("window");
      }
    },
    busy ? t("connecting") : t("connectWindow")
  ) : /* @__PURE__ */ React21.createElement(React21.Fragment, null, /* @__PURE__ */ React21.createElement(
    Button,
    {
      variant: "primary",
      disabled: busy || distroName.trim() === "",
      onClick: () => {
        void onConnect("current");
      }
    },
    busy ? t("connecting") : t("connectCurrent")
  ), /* @__PURE__ */ React21.createElement(
    Button,
    {
      variant: "outline",
      disabled: busy || distroName.trim() === "",
      onClick: () => {
        void onConnect("new");
      }
    },
    t("connectNew")
  )), formError !== "" ? /* @__PURE__ */ React21.createElement("p", { className: form_default.formError, role: "alert" }, t("connectError"), "\uFF1A", formError) : null), openDialog === "env" ? /* @__PURE__ */ React21.createElement(EnvDialog, { transportType: "wsl", onClose: closeDialog, t, triggerRef: envButtonRef }) : null), /* @__PURE__ */ React21.createElement("section", null, /* @__PURE__ */ React21.createElement("div", { className: page_default.sectionHead }, /* @__PURE__ */ React21.createElement("strong", null, t("sessions")), /* @__PURE__ */ React21.createElement("label", { className: page_default.check }, /* @__PURE__ */ React21.createElement(
    "input",
    {
      type: "checkbox",
      checked: stopRemote,
      onChange: (event) => setStopRemote(event.target.checked)
    }
  ), t("stopRemote"))), /* @__PURE__ */ React21.createElement(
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
  )), /* @__PURE__ */ React21.createElement("section", null, /* @__PURE__ */ React21.createElement("div", { className: page_default.sectionHead }, /* @__PURE__ */ React21.createElement("strong", null, t("log")), selected !== void 0 && /* @__PURE__ */ React21.createElement("span", { className: page_default.sectionContext }, selected.hostAlias)), /* @__PURE__ */ React21.createElement(LogView, { t, log: log2, selectedId })));
}

// src/plugin-client/remote-session-page.tsx
function RemoteSessionPage(props) {
  const { t } = props;
  const [hostPlatform, setHostPlatform] = React22.useState(void 0);
  const showWsl = hostPlatform === "win32";
  const [tab, setTab] = React22.useState("ssh");
  const [probe, setProbe] = React22.useState({ kind: "idle" });
  const probing = React22.useRef(false);
  const tabRefs = React22.useRef({ ssh: null, wsl: null });
  React22.useEffect(() => {
    let stopped = false;
    void fetchHostPlatform().then((platform) => {
      if (!stopped) setHostPlatform(platform);
    });
    return () => {
      stopped = true;
    };
  }, []);
  React22.useEffect(() => {
    if (!showWsl && tab === "wsl") setTab("ssh");
  }, [showWsl, tab]);
  const probeWsl = async () => {
    if (probing.current) return;
    probing.current = true;
    setProbe({ kind: "checking" });
    try {
      const result = await probeWslDistros(true);
      if (result.error !== void 0) setProbe({ kind: "error", message: result.error });
      else setProbe(result.distros.length > 0 ? { kind: "ready" } : { kind: "absent" });
    } catch (error) {
      setProbe({ kind: "error", message: messageOf(error) });
    } finally {
      probing.current = false;
    }
  };
  const onSelectTab = async (next) => {
    setTab(next);
    if (next === "wsl" && (probe.kind === "idle" || probe.kind === "absent" || probe.kind === "error")) {
      await probeWsl();
    }
  };
  const onTabKeyDown = (event) => {
    const order = showWsl ? ["ssh", "wsl"] : ["ssh"];
    const index = order.indexOf(tab);
    let next;
    if (event.key === "ArrowRight") next = order[(index + 1) % order.length];
    else if (event.key === "ArrowLeft") next = order[(index - 1 + order.length) % order.length];
    else if (event.key === "Home") next = order[0];
    else if (event.key === "End") next = order[order.length - 1];
    if (next === void 0) return;
    event.preventDefault();
    void onSelectTab(next);
    tabRefs.current[next]?.focus();
  };
  const tabId = (value) => `dre-remote-tab-${value}`;
  const panelId = "dre-remote-panel";
  let body;
  if (tab === "ssh") {
    body = /* @__PURE__ */ React22.createElement(SshSessionPanel, { t });
  } else if (probe.kind === "checking" || probe.kind === "idle") {
    body = /* @__PURE__ */ React22.createElement("p", { className: page_default.intro }, t("wslChecking"));
  } else if (probe.kind === "error") {
    body = /* @__PURE__ */ React22.createElement("div", { className: page_default.notice }, /* @__PURE__ */ React22.createElement("p", { className: page_default.noticeTitle }, t("loadError"), "\uFF1A", probe.message), /* @__PURE__ */ React22.createElement(Button, { variant: "outline", size: "sm", onClick: () => {
      void probeWsl();
    } }, t("retry")));
  } else if (probe.kind === "absent") {
    body = /* @__PURE__ */ React22.createElement("div", { className: page_default.notice }, /* @__PURE__ */ React22.createElement("p", { className: page_default.noticeTitle }, t("wslNotInstalledTitle")), /* @__PURE__ */ React22.createElement("p", { className: page_default.intro }, t("wslNotInstalledHint")), /* @__PURE__ */ React22.createElement(Button, { variant: "outline", size: "sm", onClick: () => {
      void probeWsl();
    } }, t("retry")));
  } else {
    body = /* @__PURE__ */ React22.createElement(WslSessionPanel, { t });
  }
  return /* @__PURE__ */ React22.createElement("div", { className: page_default.page }, /* @__PURE__ */ React22.createElement("header", { className: page_default.head }, /* @__PURE__ */ React22.createElement("div", { className: page_default.heading }, /* @__PURE__ */ React22.createElement("h1", { className: page_default.title }, t("nav")), /* @__PURE__ */ React22.createElement("p", { className: page_default.intro }, t("sectionIntro"))), /* @__PURE__ */ React22.createElement("div", { className: page_default.tabs, role: "tablist", "aria-label": t("nav") }, /* @__PURE__ */ React22.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      id: tabId("ssh"),
      "aria-selected": tab === "ssh",
      "aria-controls": panelId,
      tabIndex: tab === "ssh" ? 0 : -1,
      ref: (element) => {
        tabRefs.current.ssh = element;
      },
      className: page_default.tab,
      onClick: () => {
        void onSelectTab("ssh");
      },
      onKeyDown: onTabKeyDown
    },
    t("menuSsh")
  ), showWsl && /* @__PURE__ */ React22.createElement(
    "button",
    {
      type: "button",
      role: "tab",
      id: tabId("wsl"),
      "aria-selected": tab === "wsl",
      "aria-controls": panelId,
      tabIndex: tab === "wsl" ? 0 : -1,
      ref: (element) => {
        tabRefs.current.wsl = element;
      },
      className: page_default.tab,
      onClick: () => {
        void onSelectTab("wsl");
      },
      onKeyDown: onTabKeyDown
    },
    t("menuWsl")
  ))), /* @__PURE__ */ React22.createElement("hr", { className: page_default.divider }), /* @__PURE__ */ React22.createElement("div", { className: page_default.body, role: "tabpanel", id: panelId, "aria-labelledby": tabId(tab) }, body));
}

// src/plugin-client/ui/style-host.tsx
var React23 = __toESM(require("react"), 1);
var consumers = 0;
var installed;
function StyleHost() {
  React23.useEffect(() => {
    consumers += 1;
    if (installed === void 0) {
      const element = document.createElement("style");
      element.setAttribute("data-dre-styles", "");
      element.textContent = "/* styles/base.module.css */\n                                                   \n.dre-scope_f074bd {\n  height: 100%;\n  min-height: 0;\n}\n\n   \n               \n                                                    \n                                                     \n                                                   \n                                  \n   \n\n                            \n:where(.dre-scope_f074bd) :focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n                                              \n:where(.dre-scope_f074bd) select {\n  background-color: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n}\n\n                 \n:where(.dre-scope_f074bd) button,\n:where(.dre-scope_f074bd) [role='button'] {\n  touch-action: manipulation;\n  -webkit-tap-highlight-color: transparent;\n}\n\n/* styles/dialog.module.css */\n                                                  \n                             \n\n.dre-backdrop_be53ef {\n  position: fixed;\n  inset: 0;\n  z-index: 1300;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 24px;\n  box-sizing: border-box;\n  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, 0.45));\n}\n\n.dre-dialog_be53ef {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: min(560px, 100%);\n  max-height: 80vh;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  padding: 18px 20px;\n  box-sizing: border-box;\n  background: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1));\n  color: var(--dsw-alias-label-primary);\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-lg, 12px);\n  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(0, 0, 0, 0.24));\n  font-size: var(--dsh-content-font-size, 14px);\n}\n\n.dre-dialog_be53ef:focus {\n  outline: none;\n}\n\n.dre-title_be53ef {\n  margin: 0;\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 22px;\n  color: var(--dsw-alias-label-primary);\n}\n\n.dre-body_be53ef {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.dre-hint_be53ef {\n  margin: 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  line-height: 1.5;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dre-footer_be53ef {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 4px;\n}\n\n                         \n.dre-header_be53ef {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.dre-header_be53ef .dre-title_be53ef {\n  flex: 1;\n}\n\n              \n.dre-loadState_be53ef {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-errorState_be53ef {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.dre-loadError_be53ef {\n  margin: 0;\n  flex: 1;\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.dre-saveError_be53ef {\n  margin: 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n                                           \n.dre-row_be53ef {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n\n.dre-rowAction_be53ef {\n  flex: none;\n}\n\n.dre-addRow_be53ef {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.dre-skipHint_be53ef {\n  font-size: 11px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-mono_be53ef {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n}\n\n               \n.dre-chainList_be53ef {\n  margin: 0;\n  padding-left: 20px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n                \n.dre-hopBlock_be53ef {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n\n/* styles/form.module.css */\n                                           \n                                             \n                                 \n\n.dre-form_4f60da {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.dre-fields_4f60da {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));\n  gap: 12px 16px;\n  max-width: 720px;\n}\n\n.dre-field_4f60da {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n\n.dre-field_4f60da[data-invalid] .dre-label_4f60da {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n                                                         \n.dre-label_4f60da {\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  font-weight: 500;\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dre-helper_4f60da {\n  margin: 0;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-fieldError_4f60da {\n  margin: 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n                           \n.dre-inlineRow_4f60da {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n\n.dre-inlineRow_4f60da > :first-child {\n  flex: 1;\n  min-width: 0;\n}\n\n                                                     \n.dre-select_4f60da {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  height: 32px;\n  padding: 0 28px 0 8px;\n  font: inherit;\n  font-size: 14px;\n  color: var(--dsw-alias-label-primary);\n  background-color: var(--dsw-alias-bg-layer-1);\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  cursor: pointer;\n}\n\n.dre-select_4f60da:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n                              \n.dre-check_4f60da {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  font-size: var(--dsh-content-font-size, 14px);\n  color: var(--dsw-alias-label-primary);\n  cursor: pointer;\n  user-select: none;\n}\n\n.dre-check_4f60da input {\n  margin: 0;\n  accent-color: var(--dsw-alias-state-business-primary);\n  width: 16px;\n  height: 16px;\n  cursor: pointer;\n}\n\n.dre-check_4f60da input:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n                                                                              \n.dre-disclosure_4f60da {\n  border-top: 1px solid var(--dsw-alias-border-l1);\n  padding-top: 12px;\n}\n\n.dre-summary_4f60da {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 4px 6px;\n  margin-left: -6px;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  border-radius: var(--dsw-radius-sm);\n  list-style: none;\n}\n\n.dre-summary_4f60da::-webkit-details-marker {\n  display: none;\n}\n\n.dre-summary_4f60da:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-summary_4f60da:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.dre-chevron_4f60da {\n  width: 7px;\n  height: 7px;\n  border-right: 1.5px solid currentColor;\n  border-bottom: 1.5px solid currentColor;\n  transform: rotate(-45deg);\n  transition: transform 120ms ease;\n  flex: none;\n  margin-bottom: 2px;\n}\n\n.dre-disclosure_4f60da[open] .dre-chevron_4f60da {\n  transform: rotate(45deg);\n  margin-bottom: 0;\n}\n\n.dre-disclosureBody_4f60da {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  margin-top: 12px;\n}\n\n                 \n.dre-dialogEntries_4f60da {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n                          \n.dre-footer_4f60da {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px 12px;\n}\n\n.dre-formError_4f60da {\n  flex-basis: 100%;\n  margin: 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n/* styles/intent-banner.module.css */\n                                         \n\n.dre-banner_4c0315 {\n  position: fixed;\n  top: 12px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 1300;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  max-width: 560px;\n  padding: 8px 12px;\n  box-sizing: border-box;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  background: var(--dsw-alias-toast-bg);\n  color: var(--dsw-alias-toast-label);\n  border: 1px solid var(--dsw-alias-state-warn-primary);\n  border-radius: var(--dsw-radius-md);\n  box-shadow: var(--dsw-elevation-prominent, 0 8px 24px rgba(0, 0, 0, 0.35));\n}\n\n.dre-banner_4c0315:focus {\n  outline: none;\n}\n\n.dre-text_4c0315 {\n  flex: 1;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}\n\n.dre-error_4c0315 {\n  color: var(--dsw-alias-state-error-secondary, var(--dsw-alias-state-error-primary));\n}\n\n/* styles/log.module.css */\n                                                        \n\n.dre-log_b18c3b {\n  margin: 6px 0 0;\n  padding: 8px 10px;\n  min-height: 120px;\n  max-height: 280px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 12px;\n  line-height: 1.6;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-2);\n  border: 1px solid var(--dsw-alias-border-l1);\n  border-radius: 10px;\n}\n\n                    \n.dre-log_b18c3b:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.dre-empty_b18c3b {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-time_b18c3b {\n  color: var(--dsw-alias-label-tertiary);\n  font-variant-numeric: tabular-nums;\n}\n\n.dre-kind_b18c3b {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dre-line_b18c3b[data-kind='error'] {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.dre-line_b18c3b[data-kind='warn'] {\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n/* styles/page.module.css */\n                                                   \n                                                          \n                                              \n\n.dre-page_adad6d {\n  display: flex;\n  flex-direction: column;\n  height: 100%;\n  min-height: 0;\n  padding: 20px 24px 24px;\n  box-sizing: border-box;\n  overflow-y: auto;\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsw-font-family);\n}\n\n.dre-head_adad6d {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-end;\n  justify-content: space-between;\n  gap: 12px 24px;\n  flex: none;\n}\n\n.dre-heading_adad6d {\n  min-width: 0;\n}\n\n.dre-title_adad6d {\n  margin: 0;\n  font-size: 20px;\n  font-weight: 500;\n  line-height: 28px;\n  color: var(--dsw-alias-label-primary);\n  text-wrap: balance;\n}\n\n.dre-intro_adad6d {\n  margin: 4px 0 0;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  line-height: 1.5;\n  color: var(--dsw-alias-label-secondary);\n  text-wrap: pretty;\n}\n\n                                                            \n.dre-tabs_adad6d {\n  display: flex;\n  gap: 2px;\n  flex: none;\n}\n\n.dre-tab_adad6d {\n  padding: 8px 14px;\n  font: inherit;\n  font-size: var(--dsh-content-font-size, 14px);\n  color: var(--dsw-alias-label-secondary);\n  background: transparent;\n  border: none;\n  border-bottom: 2px solid transparent;\n  border-radius: 6px 6px 0 0;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: color 120ms ease, background-color 120ms ease;\n}\n\n.dre-tab_adad6d:hover {\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-tab_adad6d[aria-selected='true'] {\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  border-bottom-color: var(--dsw-alias-state-business-primary);\n}\n\n.dre-tab_adad6d:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.dre-divider_adad6d {\n  flex: none;\n  margin: 12px 0 16px;\n  border: none;\n  border-top: 1px solid var(--dsw-alias-border-l1);\n}\n\n.dre-body_adad6d {\n  flex: 1;\n  min-height: 0;\n}\n\n                           \n.dre-panel_adad6d {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n                  \n.dre-countdown_adad6d {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 8px 12px;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-label-secondary);\n  background: var(--dsw-alias-state-business-tertiary);\n  border-radius: var(--dsw-radius-md);\n}\n\n                                            \n.dre-check_adad6d {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  font-weight: 400;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  user-select: none;\n}\n\n.dre-check_adad6d input {\n  margin: 0;\n  accent-color: var(--dsw-alias-state-business-primary);\n  cursor: pointer;\n}\n\n                                     \n.dre-sectionHead_adad6d {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px 12px;\n  margin: 0 0 8px;\n  font-size: var(--dsh-content-font-size, 14px);\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n.dre-sectionHead_adad6d > :first-child {\n  flex: 1;\n  min-width: 0;\n}\n\n.dre-sectionContext_adad6d {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  font-weight: 400;\n  color: var(--dsw-alias-label-secondary);\n}\n\n                                          \n.dre-notice_adad6d {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 8px;\n  padding: 16px 0;\n}\n\n.dre-noticeTitle_adad6d {\n  margin: 0;\n  font-size: var(--dsh-content-font-size, 14px);\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n}\n\n\n/* styles/picker.module.css */\n                                        \n                                                                    \n                                                 \n\n.dre-root_e9bf84 {\n  position: relative;\n  width: 100%;\n  min-width: 0;\n}\n\n.dre-input_e9bf84 {\n  width: 100%;\n  box-sizing: border-box;\n  height: 32px;\n  padding: 0 8px;\n  font: inherit;\n  font-size: 14px;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-1);\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  transition: border-color 120ms ease;\n}\n\n.dre-input_e9bf84.dre-mono_e9bf84 {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n}\n\n.dre-input_e9bf84:focus {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n                                                                  \n                                                                   \n.dre-root_e9bf84 .dre-input_e9bf84:focus {\n  outline: none;\n}\n\n.dre-root_e9bf84:focus-within {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n  border-radius: var(--dsw-radius-md);\n}\n\n.dre-listbox_e9bf84 {\n  position: absolute;\n  top: calc(100% + 4px);\n  left: 0;\n  right: 0;\n  z-index: 1000;\n  max-height: 240px;\n  overflow-y: auto;\n  padding: 4px 0;\n  margin: 0;\n  list-style: none;\n  background: var(--dsw-alias-bg-base, var(--dsw-alias-bg-layer-1));\n  color: var(--dsw-alias-label-primary);\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: var(--dsw-radius-md);\n  box-shadow: var(--dsw-elevation-prominent, 0 4px 12px rgba(0, 0, 0, 0.3));\n  font-size: 13px;\n}\n\n.dre-option_e9bf84 {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 10px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.dre-option_e9bf84:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-option_e9bf84[aria-selected='true'] {\n  background: var(--dsw-alias-bg-multi-select);\n}\n\n                                                       \n.dre-option_e9bf84[data-highlighted] {\n  background: var(--dsw-alias-interactive-bg-hover);\n  box-shadow: inset 2px 0 0 var(--dsw-alias-state-business-primary);\n}\n\n.dre-alias_e9bf84 {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-weight: 600;\n}\n\n.dre-target_e9bf84 {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  font-size: 12px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-connected_e9bf84 {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n  font-size: 11px;\n  color: var(--dsw-alias-state-success-primary);\n}\n\n.dre-noMatch_e9bf84 {\n  padding: 6px 10px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n/* styles/session.module.css */\n                                                       \n                                                    \n\n.dre-list_81b9bd {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.dre-item_81b9bd {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px 12px;\n  min-height: 44px;\n  padding: 4px 6px 4px 12px;\n  box-sizing: border-box;\n  color: var(--dsw-alias-label-primary);\n  background: var(--dsw-alias-bg-layer-2);\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 10px;\n  transition: border-color 120ms ease, background-color 120ms ease;\n}\n\n.dre-item_81b9bd:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-item_81b9bd[data-selected] {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n                                          \n.dre-item_81b9bd[data-external] .dre-row_81b9bd {\n  cursor: default;\n}\n\n                                           \n.dre-item_81b9bd [data-state='ongoing'] {\n  color: var(--dsw-alias-label-secondary);\n}\n\n                                                  \n.dre-row_81b9bd {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  align-self: stretch;\n  padding: 4px 0;\n  font: inherit;\n  color: inherit;\n  background: transparent;\n  border: none;\n  text-align: left;\n  cursor: pointer;\n}\n\n.dre-row_81b9bd:focus-visible {\n  outline: none;\n}\n\n.dre-item_81b9bd:focus-within {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n                   \n.dre-identity_81b9bd {\n  flex: 1;\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.dre-host_81b9bd {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: var(--dsh-content-font-size, 14px);\n  font-weight: 600;\n  color: var(--dsw-alias-label-primary);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dre-meta_81b9bd {\n  display: flex;\n  align-items: baseline;\n  gap: 6px;\n  min-width: 0;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-label-secondary);\n}\n\n                                         \n.dre-path_81b9bd {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.dre-metaSeparator_81b9bd {\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-port_81b9bd {\n  flex: none;\n  white-space: nowrap;\n}\n\n                                               \n.dre-badge_81b9bd {\n  flex: none;\n  padding: 1px 8px;\n  font-size: 11px;\n  line-height: 1.6;\n  border-radius: 999px;\n  border: 1px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-secondary);\n  white-space: nowrap;\n}\n\n.dre-badge_81b9bd[data-state='done'] {\n  color: var(--dsw-alias-state-success-primary);\n  border-color: var(--dsw-alias-state-success-primary);\n}\n\n.dre-badge_81b9bd[data-state='warning'] {\n  color: var(--dsw-alias-state-warn-primary);\n  border-color: var(--dsw-alias-state-warn-primary);\n}\n\n.dre-badge_81b9bd[data-state='ongoing'] {\n  color: var(--dsw-alias-state-business-primary);\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n.dre-badge_81b9bd[data-state='error'] {\n  color: var(--dsw-alias-state-error-primary);\n  border-color: var(--dsw-alias-state-error-primary);\n}\n\n                            \n.dre-actions_81b9bd {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n}\n\n                                                    \n.dre-link_81b9bd {\n  display: inline-flex;\n  align-items: center;\n  height: 28px;\n  padding: 0 10px;\n  font-size: 12px;\n  color: var(--dsw-alias-state-business-primary);\n  text-decoration: none;\n  border-radius: var(--dsw-radius-sm);\n}\n\n.dre-link_81b9bd:hover {\n  text-decoration: underline;\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-link_81b9bd:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n                             \n.dre-notice_81b9bd {\n  flex-basis: 100%;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n  overflow-wrap: anywhere;\n}\n\n.dre-notice_81b9bd[data-kind='warn'] {\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n                   \n.dre-empty_81b9bd {\n  padding: 28px 12px;\n  text-align: center;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-loadError_81b9bd {\n  margin: 0 0 8px;\n  font-size: var(--dsh-content-font-size-secondary, 13px);\n  color: var(--dsw-alias-state-error-primary);\n}\n\n/* ui/button.module.css */\n                                                                                    \n                                                 \n\n.dre-button_6f39e7 {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  border: none;\n  border-radius: var(--dsw-radius-md);\n  cursor: pointer;\n  font-size: 14px;\n  line-height: 22px;\n  color: var(--dsw-alias-label-primary);\n  background: transparent;\n  padding: 0 14px;\n  touch-action: manipulation;\n  transition: transform 120ms var(--ease-out);\n}\n\n.dre-button_6f39e7:disabled {\n  cursor: not-allowed;\n  opacity: 0.4;\n}\n\n.dre-md_6f39e7 {\n  height: 36px;\n}\n\n                           \n.dre-sm_6f39e7 {\n  height: 28px;\n  font-size: 12px;\n  line-height: 18px;\n  padding: 0 10px;\n  border-radius: var(--dsw-radius-sm);\n}\n\n                                                    \n                        \n.dre-primary_6f39e7 {\n  background: var(--dsw-alias-button-info-fill);\n  color: var(--dsw-alias-label-primary-foreground);\n}\n\n.dre-primary_6f39e7:hover:not(:disabled) {\n  background: var(--dsw-alias-button-info-hover);\n}\n\n.dre-ghost_6f39e7:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.dre-ghost_6f39e7:active:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-active);\n}\n\n                                 \n.dre-outline_6f39e7 {\n  border: 0.5px solid transparent;\n  background: transparent;\n  box-shadow: inset 0 0 0 var(--dsw-hairline-width, 0.5px) var(--dsw-button-outline-color, var(--dsw-alias-border-l3));\n}\n\n.dre-outline_6f39e7:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n                               \n.dre-danger_6f39e7 {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n.dre-danger_6f39e7:hover:not(:disabled) {\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n}\n\n                          \n.dre-button_6f39e7:active:not(:disabled) {\n  transform: scale(0.97);\n}\n\n.dre-button_6f39e7:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.dre-icon_6f39e7 {\n  display: inline-flex;\n  width: 16px;\n  height: 16px;\n  align-items: center;\n  justify-content: center;\n}\n\n                                   \n.dre-iconButton_6f39e7 {\n  width: 28px;\n  height: 28px;\n  padding: 0;\n}\n\n                                        \n.dre-iconButton_6f39e7:not(.dre-primary_6f39e7):not(.dre-danger_6f39e7) {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.dre-iconButton_6f39e7:not(.dre-primary_6f39e7):not(.dre-danger_6f39e7):hover:not(:disabled) {\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ui/input.module.css */\n                                                                                   \n                                                          \n\n.dre-wrap_907da7 {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 32px;\n  padding: 0 8px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md);\n  background: var(--dsw-alias-bg-layer-1);\n  box-sizing: border-box;\n  transition: border-color 120ms ease;\n}\n\n.dre-wrap_907da7:focus-within {\n  border-color: var(--dsw-alias-state-business-primary);\n}\n\n                                                           \n.dre-wrap_907da7:has(> .dre-input_907da7:disabled) {\n  opacity: 0.55;\n}\n\n.dre-icon_907da7 {\n  display: inline-flex;\n  width: 16px;\n  height: 16px;\n  align-items: center;\n  justify-content: center;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n.dre-input_907da7 {\n  flex: 1;\n  min-width: 0;\n  border: none;\n  background: transparent;\n  font-size: 14px;\n  line-height: 22px;\n  color: var(--dsw-alias-label-primary);\n  font-family: inherit;\n  padding: 0;\n}\n\n.dre-input_907da7::placeholder {\n  color: var(--dsw-alias-label-tertiary);\n}\n\n                              \n@media (pointer: coarse) {\n  .dre-input_907da7 {\n    font-size: 16px;\n  }\n}\n\n                                    \n.dre-mono_907da7 .dre-input_907da7 {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;\n  font-size: 13px;\n}\n\n@media (pointer: coarse) {\n  .dre-mono_907da7 .dre-input_907da7 {\n    font-size: 16px;\n  }\n}\n\n                                              \n.dre-input_907da7:focus-visible {\n  outline: none;\n}\n\n.dre-wrap_907da7:has(> .dre-input_907da7:focus-visible) {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n/* ui/state-dot.module.css */\n                                                                                      \n                                                \n                                                      \n                                        \n\n                                             \n.dre-dot_90edaa {\n  position: relative;\n  display: inline-block;\n  flex: none;\n}\n\n.dre-dot_90edaa::after {\n  content: '';\n  position: absolute;\n  inset: 20%;\n  border-radius: 50%;\n  background: currentColor;\n}\n\n.dre-dot_90edaa[data-state='done'] {\n  color: var(--dsw-alias-state-success-primary);\n}\n\n.dre-dot_90edaa[data-state='warning'] {\n  color: var(--dsw-alias-state-warn-primary);\n}\n\n.dre-dot_90edaa[data-state='error'] {\n  color: var(--dsw-alias-state-error-primary);\n}\n\n                        \n.dre-dot_90edaa[data-state='idle'] {\n  color: var(--dsw-alias-state-idle-primary);\n}\n\n                                                                 \n.dre-spinner_90edaa {\n  position: relative;\n  display: inline-block;\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n}\n\n                                             \n.dre-spinnerTrack_90edaa,\n.dre-spinnerArc_90edaa {\n  position: absolute;\n  box-sizing: border-box;\n  border: var(--dre-state-dot-stroke) solid currentColor;\n  border-radius: 50%;\n}\n\n.dre-spinnerTrack_90edaa {\n  inset: var(--dre-state-dot-inset);\n  opacity: 0.25;\n}\n\n.dre-spinnerRotor_90edaa {\n  position: absolute;\n  inset: 0;\n  animation: dre-kf-dre-state-dot-rotate_90edaa 1.5s linear infinite;\n  will-change: transform;\n}\n\n                                  \n.dre-spinnerClip_90edaa {\n  position: absolute;\n  top: 0;\n  width: 50%;\n  height: 100%;\n  overflow: hidden;\n}\n\n.dre-spinnerClip_90edaa[data-side='left'] { left: 0; }\n.dre-spinnerClip_90edaa[data-side='right'] { right: 0; }\n\n.dre-spinnerArc_90edaa {\n  top: var(--dre-state-dot-inset);\n  width: calc(200% - 2 * var(--dre-state-dot-inset));\n  height: calc(100% - 2 * var(--dre-state-dot-inset));\n                                   \n  forced-color-adjust: none;\n  will-change: transform;\n}\n\n.dre-spinnerClip_90edaa[data-side='left'] .dre-spinnerArc_90edaa {\n  left: var(--dre-state-dot-inset);\n  border-color: currentColor transparent transparent currentColor;\n  transform: rotate(81deg);\n  animation: dre-kf-dre-state-dot-breathe-left_90edaa 1.5s ease-in-out infinite;\n}\n\n.dre-spinnerClip_90edaa[data-side='right'] .dre-spinnerArc_90edaa {\n  right: var(--dre-state-dot-inset);\n  border-color: currentColor currentColor transparent transparent;\n  transform: rotate(-81deg);\n  animation: dre-kf-dre-state-dot-breathe-right_90edaa 1.5s ease-in-out infinite;\n}\n\n@keyframes dre-kf-dre-state-dot-rotate_90edaa {\n  to { transform: rotate(360deg); }\n}\n\n                                                       \n@keyframes dre-kf-dre-state-dot-breathe-left_90edaa {\n  0%, 100% { transform: rotate(99deg); }\n  50% { transform: rotate(62.5deg); }\n}\n\n@keyframes dre-kf-dre-state-dot-breathe-right_90edaa {\n  0%, 100% { transform: rotate(-99deg); }\n  50% { transform: rotate(-62.5deg); }\n}\n\n@media (forced-colors: active) {\n  .dre-spinnerClip_90edaa[data-side='left'] .dre-spinnerArc_90edaa {\n    border-color: CanvasText transparent transparent CanvasText;\n  }\n\n  .dre-spinnerClip_90edaa[data-side='right'] .dre-spinnerArc_90edaa {\n    border-color: CanvasText CanvasText transparent transparent;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .dre-spinnerRotor_90edaa,\n  .dre-spinnerClip_90edaa[data-side='left'] .dre-spinnerArc_90edaa,\n  .dre-spinnerClip_90edaa[data-side='right'] .dre-spinnerArc_90edaa {\n    animation: none;\n    will-change: auto;\n  }\n}\n";
      document.head.appendChild(element);
      installed = element;
    }
    return () => {
      consumers -= 1;
      if (consumers === 0 && installed !== void 0) {
        installed.remove();
        installed = void 0;
      }
    };
  }, []);
  return null;
}

// src/plugin-client/icon.tsx
var React24 = __toESM(require("react"), 1);
function RemoteSessionsIcon({ size }) {
  return /* @__PURE__ */ React24.createElement(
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
    /* @__PURE__ */ React24.createElement("rect", { x: "2.5", y: "2.5", width: "11", height: "4.5", rx: "1" }),
    /* @__PURE__ */ React24.createElement("circle", { cx: "5", cy: "4.75", r: "0.4", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ React24.createElement("path", { d: "M8 4.75h3.5" }),
    /* @__PURE__ */ React24.createElement("rect", { x: "2.5", y: "9", width: "11", height: "4.5", rx: "1" }),
    /* @__PURE__ */ React24.createElement("circle", { cx: "5", cy: "11.25", r: "0.4", fill: "currentColor", stroke: "none" }),
    /* @__PURE__ */ React24.createElement("path", { d: "M8 11.25h3.5" })
  );
}

// src/plugin-client/intent-banner.tsx
var React25 = __toESM(require("react"), 1);

// dre-css-module:D:/Project/dsh-remote-explorer/src/plugin-client/styles/intent-banner.module.css
var intent_banner_default = { "banner": "dre-banner_4c0315", "text": "dre-text_4c0315", "error": "dre-error_4c0315" };

// src/plugin-client/intent-banner.tsx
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
  const [intent, setIntent] = React25.useState(() => parseIntent());
  const [error, setError] = React25.useState("");
  const [busy, setBusy] = React25.useState(false);
  const bannerRef = React25.useRef(null);
  React25.useEffect(() => {
    bannerRef.current?.focus();
  }, [intent]);
  React25.useEffect(() => {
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
    setError("");
    clearIntentHash();
  };
  const run = async () => {
    if (busy) return;
    const { id, stop } = intent;
    setBusy(true);
    setError("");
    try {
      await postDisconnect(id, stop);
      dismiss();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ React25.createElement(React25.Fragment, null, /* @__PURE__ */ React25.createElement(StyleHost, null), /* @__PURE__ */ React25.createElement(
    "div",
    {
      ref: bannerRef,
      className: intent_banner_default.banner,
      role: "alertdialog",
      "aria-modal": "false",
      "aria-describedby": "dre-intent-desc",
      "aria-label": intent.stop ? t("intentStop") : t("intentDisconnect"),
      tabIndex: -1
    },
    /* @__PURE__ */ React25.createElement("span", { id: "dre-intent-desc", className: intent_banner_default.text }, intent.stop ? t("intentStop") : t("intentDisconnect"), error !== "" && /* @__PURE__ */ React25.createElement("span", { className: intent_banner_default.error }, "\uFF08", error, "\uFF09")),
    /* @__PURE__ */ React25.createElement(Button, { variant: "primary", size: "sm", disabled: busy, onClick: () => {
      void run();
    } }, t("intentExecute")),
    /* @__PURE__ */ React25.createElement(Button, { variant: "outline", size: "sm", onClick: dismiss }, t("intentCancel"))
  ));
}

// src/plugin-client/index.tsx
var LOCALE_NS = "dshRemoteExplorer";
var PANEL_ID = "remote-sessions";
var PANEL_ORDER = 20;
var name = "dsh-remote-explorer";
var inject = ["slots", "locale"];
function ScopedRemoteSessionPage(props) {
  return /* @__PURE__ */ React26.createElement("div", { className: base_default.scope }, /* @__PURE__ */ React26.createElement(StyleHost, null), /* @__PURE__ */ React26.createElement(RemoteSessionPage, { ...props }));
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
  }, ScopedRemoteSessionPage));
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
return module.exports; } });
