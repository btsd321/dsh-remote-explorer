/**
 * @file 插件会话监督器
 * @description 插件宿主进程内的会话簿记：非阻塞发起连接、把 openSession 的
 *              五个回调收进有界日志缓冲、维护状态快照，供 slash 命令、agent
 *              工具与面板路由三个消费面共用。
 *
 * 与 CLI 的关系：编排逻辑全部复用 session/ 层（openSession + 回调），本模块
 * 只做「进程内多会话的登记表 + 日志缓冲」，等价于 CLI 里 connect.ts 的
 * ProgressReporter 接线 + session-registry 的角色，但呈现通道换成快照轮询。
 *
 * 落盘会话表（~/.dsh/remote-sessions.json）继续由 openSession 内部维护：
 * 插件宿主下 process.pid 是 dsh 进程的 pid，(sessionId, localPid) 主键语义
 * 恰好成立——一个宿主进程 = 一个本机视图。CLI `status` 与插件面板因此能
 * 互相看见对方维持的会话（对方进程的行标记 external，只读）。
 *
 * 凭据纪律：password 只随 ConnectRequest 存在于本进程内存（透传给
 * openSession 的 fixed 模式），绝不进日志缓冲、快照与错误消息。
 */

import { isOfflineMode } from '../provision/offline-runtime.js';
import {
  isValidDeploymentMode, resolveDeploymentMode, type DeploymentMode,
} from '../provision/intranet-runtime.js';
import { openSession, type RemoteSession, type TransportType } from '../session/session-manager.js';
import { HANDOFF_PROTOCOL_VERSION, type ManageHandlers } from '../handoff/protocol.js';
import { listSessions } from '../session/session-registry.js';
import { resolveRuntimeOverrides } from './runtime-options.js';
import { readAdvancedConfig } from './advanced-store.js';
import { renderConnectSummary } from './connect-summary.js';
import { planJumpHosts } from '../session/transport/factory.js';
import type { JumpEntry } from '../hosts/ssh-config-parser.js';
import { refreshConfig } from '../hosts/ssh-config-parser.js';
import type { LocalResourceDownloadMode } from '../provision/local-download-mode.js';
import { INITIAL_STATE, transition, type SessionState } from '../session/lifecycle-state.js';
import { computeSessionId } from '../util/session-id.js';
import { normalizeRemoteCwd, validateRemoteCwd } from '../util/remote-cwd.js';
import { toErrorMessage } from '../util/errors.js';
import { createLogger } from '../util/logger.js';
import {
  SessionLogStore, type LogEntry, type LogKind, type LogReadResult,
} from './session-log.js';

// 日志条目形状已移到 session-log.ts（日志流与游标契约同文件）；re-export 维持既有 import 路径
export type { LogEntry, LogKind } from './session-log.js';

const log = createLogger('supervisor');

/** 快照里附带的日志尾部条数（列表视图用，详情走增量接口） */
const LOG_TAIL_SIZE = 20;

/**
 * 从会话表记录的 hostAlias 还原传输类型。
 *
 * 会话表（session-registry）的记录不带传输类型字段；WslTransport 构造时
 * 把 hostAlias 定为 `wsl:<发行版名>`（remote-process 等模块也依赖同一
 * 约定判别 WSL），其余形态（SSH 别名 / user@host[:port] 直连）视为 ssh。
 *
 * @param hostAlias - 会话表记录的主机别名
 * @returns 传输类型
 */
export function transportTypeOfHostAlias(hostAlias: string): TransportType {
  return hostAlias.startsWith('wsl:') ? 'wsl' : 'ssh';
}

/** 会话快照（命令文本、工具 JSON、面板路由的共用数据形状） */
export interface SessionSnapshot {
  /** 会话 id（远端身份，主机别名+目录算出） */
  sessionId: string;
  /** 主机别名或 user@host[:port] */
  hostAlias: string;
  /** 远端工作目录；空串 = 远端家目录 */
  remoteCwd: string;
  /** 传输类型 */
  transportType: TransportType;
  /** 生命周期状态 */
  state: SessionState;
  /** 是否正在后台连接中（openSession 尚未返回） */
  connecting: boolean;
  /** 连接失败原因；成功后清空 */
  connectError?: string;
  /** 本机转发端口（就绪后可用） */
  localPort?: number;
  /** 远端 dsh 监听端口 */
  remotePort?: number;
  /** 远端 dsh 进程 pid */
  remotePid?: number;
  /** 浏览器访问地址（含远端令牌；就绪后可用） */
  url?: string;
  /** 发起时间（ISO 8601） */
  startedAt: string;
  /** 本机缺失真实 key 的环境变量名（就绪后可用） */
  missingKeyEnvs?: string[];
  /** 是否其他本机进程维持的视图（只读；管理请用 CLI 或对应进程） */
  external?: boolean;
  /** 日志尾部（列表视图用） */
  logTail?: LogEntry[];
}

/** 发起连接的请求（命令/工具/面板路由统一入口） */
export interface ConnectRequest {
  /** 主机别名或 user@host[:port]（必填） */
  hostAlias: string;
  /** 远端工作目录；缺省用插件配置的 cwd */
  cwd?: string;
  /** 传输类型；默认 'ssh' */
  transportType?: TransportType;
  /** WSL 发行版名称（transportType='wsl' 时必需） */
  distroName?: string;
  /** WSL 用户名 */
  wslUser?: string;
  /** 本机端口；0/缺省 = 插件配置或 OS 分配 */
  localPort?: number;
  /** 强制重启远端 dsh */
  forceRestart?: boolean;
  /** 强制重测镜像 */
  refreshMirrors?: boolean;
  /** 部署方式：auto/existing/offline；缺省用插件配置 */
  deploymentMode?: DeploymentMode;
  /** existing 模式的远端 Node 绝对路径；缺省从远端 PATH 探测 */
  nodePath?: string;
  /** 内网 npm 源（existing 必填；auto 可选） */
  npmRegistry?: string;
  /** Node 版本覆盖 */
  nodeVersion?: string;
  /** dsh 版本覆盖 */
  dshVersion?: string;
  /** 私钥路径覆盖（面板高级项） */
  privateKey?: string;
  /** 密码（面板表单；只存本进程内存，绝不进日志） */
  password?: string;
  /**
   * 本机管理页 origin（面板发起连接时带 location.origin）。
   * 经 meta 路由交给远端 handoff 组件渲染「返回/并返回」动作；缺省则远端菜单只读
   */
  managerUrl?: string;
  /**
   * 本地资源下载模式（local_resource_download，**仅 SSH 连接**）。
   *
   * 远端无网络时借本机网络完成引导期下载（Node 发行包、npm 包）的模式选择，
   * 类似 VS Code Remote.SSH: Local Server Download。三值 auto/always/off，
   * 默认 auto（先探测远端网络，不可达才建代理隧道）。
   * undefined = 用 advanced-store 里的持久化值（也未配则回落 auto）
   */
  localResourceDownload?: LocalResourceDownloadMode;
  /**
   * 直连主机的跳板机条目（面板跳板机弹窗保存后的完整条目，含内存态密码）。
   *
   * 密码只随本请求存在于进程内存（透传给 openSession → ResolvedHost.password），
   * 绝不落盘、绝不进日志缓冲与快照；条目的 target/identityFile 部分由弹窗
   * 保存时持久化到 advanced store，这里携带的是连接时刻的生效快照
   */
  jumpHosts?: JumpEntry[];
}

// 构建期注入（build-plugin.ts 的 define，ping 路由同款）；dev 流程不会调到 meta 闭包
declare const __PLUGIN_VERSION__: string;

/** 监督器错误的机器可读类别（agent 工具按 code 分支，不解析消息） */
export type SupervisorErrorCode =
  /** 调用方用法错误（缺参数等） */
  | 'bad_usage'
  /** 远端目录非法（含 MSYS 改写防御） */
  | 'invalid_cwd'
  /** 同会话正在连接或已连接 */
  | 'already_active'
  /** 找不到目标会话 */
  | 'not_found'
  /** 会话仍在连接中，不能断开（等它成功或失败） */
  | 'still_connecting'
  /** 目标是其他进程维持的视图，本进程无权断开 */
  | 'external_session';

/**
 * 监督器错误：带机器可读 code 的 Error。
 */
export class SupervisorError extends Error {
  /**
   * @param code - 错误类别
   * @param message - 中文消息（含定位信息）
   */
  constructor(readonly code: SupervisorErrorCode, message: string) {
    super(message);
    this.name = 'SupervisorError';
  }
}

/** 监督器的默认值来源（插件 Config 的子集） */
export interface SupervisorDefaults {
  /** 严格离线引导，省略保持在线流程 */
  offline?: boolean;
  /** 默认部署方式（auto/existing/offline；空 = 跟随 offline） */
  deploymentMode?: string;
  /** 默认 existing 模式的远端 Node 路径 */
  nodePath?: string;
  /** 默认内网 npm 源 */
  npmRegistry?: string;
  /** 默认远端工作目录 */
  cwd: string;
  /** 默认本机端口（0 = OS 分配） */
  localPort: number;
  /** 默认 Node 版本（空 = provisioner 默认） */
  nodeVersion: string;
  /** 默认 dsh 版本（空 = provisioner 默认） */
  dshVersion: string;
  /** 默认强制重启 */
  forceRestart: boolean;
  /** 默认重测镜像 */
  refreshMirrors: boolean;
}

/** 一个被监督的会话（进程内登记项） */
interface SupervisedSession {
  /** 会话 id */
  sessionId: string;
  /** 主机别名 */
  hostAlias: string;
  /** 归一化后的远端目录 */
  remoteCwd: string;
  /** 传输类型 */
  transportType: TransportType;
  /** 生命周期状态（回调驱动更新） */
  state: SessionState;
  /** 是否正在连接 */
  connecting: boolean;
  /** 连接失败原因 */
  connectError: string | undefined;
  /** 就绪的会话对象 */
  session: RemoteSession | undefined;
  /** 发起时间 */
  startedAt: string;
  /** 本机管理页 origin（面板连接时带来；CLI/命令发起缺省） */
  managerUrl: string | undefined;
}

/**
 * 进程内会话监督器。
 *
 * 生命周期与插件 fiber 一致：apply 时创建，dispose effect 里 disposeAll。
 * 所有公开方法都是同步返回或快速返回——耗时的 openSession 在后台跑，
 * 进度经日志缓冲暴露，消费面轮询。
 */
export class SessionSupervisor {
  private readonly sessions = new Map<string, SupervisedSession>();

  /**
   * 会话日志流（按 sessionId 存续，**不随 record 替换**）。
   *
   * 与 sessions 分开存放：同 sessionId 断开重连时 record 会被 startConnect
   * 整个替换，但日志缓冲、seq 与 epoch 必须继续——否则面板拿着旧 since
   * 增量拉取时，新一轮从 1 开始的 seq 会被 `seq > since` 全部滤掉。
   */
  private readonly logStreams = new Map<string, SessionLogStore>();

  /**
   * @param defaults - 插件配置提供的默认值
   */
  constructor(private readonly defaults: SupervisorDefaults) {}

  /** 当前宿主是否禁止引导及版本查询联网。 */
  get offline(): boolean { return isOfflineMode(this.defaults.offline); }

  /**
   * 非阻塞发起连接。
   *
   * @param request - 连接请求
   * @returns 目标会话的即时快照（state=connecting）
   * @throws SupervisorError('invalid_cwd') 远端目录非法
   * @throws SupervisorError('already_active') 同会话已在连接或已连接
   */
  startConnect(request: ConnectRequest): SessionSnapshot {
    // 1. 目录校验与归一化（MSYS 防御与 CLI 同一份逻辑）
    const rawCwd = request.cwd ?? this.defaults.cwd;
    const cwdError = validateRemoteCwd(rawCwd);
    if (cwdError !== undefined) {
      throw new SupervisorError('invalid_cwd', cwdError);
    }
    const remoteCwd = normalizeRemoteCwd(rawCwd);
    const sessionId = computeSessionId(request.hostAlias, remoteCwd);

    // 2. 去重：同会话正在连接或已连接时拒绝（复用既有会话请加 forceRestart
    //    前先断开，或直接打开已有会话的 url）
    const existing = this.sessions.get(sessionId);
    // 重连耗尽的终结态仍可能持有已死的 RemoteSession（心跳已停、传输已断）：
    // 不能按「运行中」拒绝——允许直接发起新连接；旧会话按 normal close 路径
    // 先收尾（与用户手动「断开」再连接一致），再打开新会话（见下方 step 3）。
    const staleSession = existing !== undefined && existing.state.tag === 'reconnect-exhausted'
      ? existing.session
      : undefined;
    if (existing !== undefined && (existing.connecting || existing.session !== undefined)
      && staleSession === undefined) {
      throw new SupervisorError(
        'already_active',
        `会话 ${request.hostAlias}:${remoteCwd || '~'} 已在${existing.connecting ? '连接中' : '运行中'}（${sessionId.slice(0, 12)}…）`,
      );
    }

    // 3. 登记 + 后台打开
    const transportType: TransportType = request.transportType ?? 'ssh';
    const record: SupervisedSession = {
      sessionId,
      hostAlias: request.hostAlias,
      remoteCwd,
      transportType,
      state: INITIAL_STATE,
      connecting: true,
      connectError: undefined,
      session: undefined,
      startedAt: new Date().toISOString(),
      managerUrl: request.managerUrl,
    };
    this.sessions.set(sessionId, record);
    // 日志流按 sessionId 复用（logStreams 不随 record 替换）——重连后续写同一 seq 空间
    this.push(record, 'info', `发起连接 ${request.hostAlias} → ${remoteCwd || '远端家目录'}`);
    if (staleSession === undefined) {
      void this.runOpen(record, request);
    } else {
      void this.reopenAfterStaleSession(record, request, staleSession);
    }
    return this.snapshotOf(record);
  }

  /**
   * 重连耗尽的终结会话后再次连接：先等旧 RemoteSession 按正常关闭路径收尾
   * （释放本机监听/代理/传输），再走常规 runOpen。
   *
   * 必须先等旧会话关闭完再 runOpen：旧 close 里的 removeSession 会按
   * (sessionId, pid) 删会话表行，若与新会话注册交错会删掉新行；固定 localPort
   * / WSL reversePort 也只有在旧监听释放之后才能绑定。旧会话关闭触发的
   * onStateChange 会把「已断开」写进同一 sessionId 的日志流——这是真实经过。
   *
   * @param record - 新登记项
   * @param request - 连接请求
   * @param previous - 上一个（重连耗尽）的 RemoteSession
   */
  private async reopenAfterStaleSession(
    record: SupervisedSession,
    request: ConnectRequest,
    previous: RemoteSession,
  ): Promise<void> {
    try {
      await previous.close({ stopRemote: false });
    } catch (error) {
      // 旧会话收尾失败不阻断新连接：其资源可能已随断链失效，尽力而为后继续
      this.push(record, 'warn', `关闭上一个已终结的会话失败：${toErrorMessage(error)}`);
    }
    await this.runOpen(record, request);
  }

  /**
   * 断开一个会话。
   *
   * @param target - 会话 id 或主机别名（别名命中多条时取活跃的那条）
   * @param stopRemote - 是否同时停止远端 dsh（默认 true，对齐 CLI Ctrl-C 语义）
   * @returns 被断开会话的 id
   * @throws SupervisorError not_found / still_connecting
   */
  async disconnect(target: string, stopRemote = true): Promise<string> {
    const record = this.find(target);
    if (record.connecting) {
      throw new SupervisorError(
        'still_connecting',
        `会话 ${record.hostAlias} 仍在连接中，等它完成或失败后再断开（进度见 status）`,
      );
    }
    const session = record.session;
    record.session = undefined;
    if (session !== undefined) {
      this.push(record, 'info', stopRemote ? '断开并停止远端 dsh…' : '断开（保留远端 dsh）…');
      await session.close({ stopRemote });
    }
    this.push(record, 'info', '已断开');
    record.state = { ...record.state, tag: 'disconnected' };
    return record.sessionId;
  }

  /**
   * 全部会话快照：本进程登记的（权威）+ 会话表里其他本机进程的（external 只读）。
   *
   * @returns 快照列表（本进程在前，按发起时间升序）
   */
  list(): SessionSnapshot[] {
    const own = [...this.sessions.values()]
      .filter(record => record.connecting || record.session !== undefined
        || record.state.tag !== 'disconnected')
      .map(record => this.snapshotOf(record));
    const ownIds = new Set(own.map(item => `${item.sessionId}`));

    // 其他本机进程（CLI 或另一个 dsh）维持的视图：只读展示，
    // 让面板与 CLI `status` 互相可见（主键 (sessionId, localPid) 的既定语义）
    const external: SessionSnapshot[] = [];
    for (const record of listSessions()) {
      if (record.localPid === process.pid) continue; // 本进程的行由内存 Map 权威呈现
      if (ownIds.has(record.sessionId)) continue;
      external.push({
        sessionId: record.sessionId,
        hostAlias: record.hostAlias,
        remoteCwd: record.remoteCwd,
        // 会话表记录不带传输类型字段；WSL 传输的 hostAlias 带 'wsl:' 前缀
        // （WslTransport 构造约定），据此还原真实值
        transportType: transportTypeOfHostAlias(record.hostAlias),
        state: { tag: 'connected', missedHeartbeats: 0, reconnectAttempts: 0 },
        connecting: false,
        localPort: record.localPort,
        remotePort: record.remotePort,
        remotePid: record.remotePid,
        startedAt: record.startedAt,
        external: true,
      });
    }
    return [...own, ...external];
  }

  /**
   * 按会话 id 从内存 Map 直查快照。
   *
   * 与 `list()` 的差别：不读会话表（session-registry 的 readFileSync +
   * JSON.parse + 逐条 pid 探活），供「调用方已证明会话在本进程内存」的热路径
   * 使用（如面板 /session 路由先 getLog 命中后再取快照）。
   *
   * 过滤判据与 `list()` 的本进程段一致：已断开的会话不呈现快照（日志仍可经
   * getLog 拉取，消费方自行降级为「只有日志没有快照」）。
   *
   * @param sessionId - 会话 id（完整串，不做前缀匹配）
   * @returns 快照；会话不在内存或已断开时 undefined
   */
  snapshotById(sessionId: string): SessionSnapshot | undefined {
    const record = this.sessions.get(sessionId);
    if (record === undefined) return undefined;
    // 与 list() 的 own 过滤同一判据，避免两条路径对同一会话呈现不一致
    if (!(record.connecting || record.session !== undefined
      || record.state.tag !== 'disconnected')) {
      return undefined;
    }
    return this.snapshotOf(record);
  }

  /**
   * 取某会话自 seq 之后的增量日志与游标代际信息。
   *
   * @param sessionId - 会话 id
   * @param since - 起始序号（不含）；0 = 全部
   * @param epoch - 调用方所持的日志流代际；缺省 = 旧客户端按当前代际增量读
   * @returns 增量或全量快照 + reset/truncated 标记；会话不存在时 undefined
   */
  getLog(sessionId: string, since = 0, epoch?: string): LogReadResult | undefined {
    const record = this.sessions.get(sessionId);
    if (record === undefined) return undefined;
    return this.logStreamFor(sessionId).read(since, epoch === '' ? undefined : epoch);
  }

  /**
   * 关闭全部会话（插件 dispose 路径）。
   *
   * 逐个 close 用 allSettled：一个失败不阻断其余；external 视图不归本进程管，
   * 不触碰。
   *
   * @param stopRemote - 是否连远端一起停（Config.keepRemoteOnDispose 取反）
   */
  async disposeAll(stopRemote: boolean): Promise<void> {
    const active = [...this.sessions.values()].filter(record => record.session !== undefined);
    await Promise.allSettled(active.map(async (record) => {
      const session = record.session;
      record.session = undefined;
      if (session !== undefined) await session.close({ stopRemote });
    }));
    this.sessions.clear();
    // 日志流随 plugin 实例一起丢弃：重建后的新流有新 epoch，客户端游标据此 reset
    this.logStreams.clear();
  }

  /**
   * 后台执行 openSession，把回调收进日志缓冲。
   *
   * @param record - 登记项
   * @param request - 连接请求
   */
  private async runOpen(record: SupervisedSession, request: ConnectRequest): Promise<void> {
    this.push(record, 'info', `runOpen 开始: transportType=${record.transportType}, hostAlias=${request.hostAlias}, distroName=${request.distroName ?? '(无)'}`);
    try {
      // 高级选项（连接表单弹窗的「上一次输入」，**按传输形态分域**，域内不按
      // 主机区分）：env/proxy 从对应域直读；跳板机条目以请求携带的完整快照
      // （含内存态密码）优先，无则回落持久化子集（命令/工具入口的连接）。
      // WSL 域只有 env（无代理、无跳板机概念），读取形状即保证；下游传参
      // 再按传输形态显式分流一次，保证代码路径清晰。
      // 坏键已在读取侧过滤。空值不传（避免把 undefined 语义写进可选项）
      const advanced = readAdvancedConfig(record.transportType);
      const isSsh = record.transportType === 'ssh';
      const jumpHosts = isSsh ? (request.jumpHosts ?? advanced.jumpHosts) : undefined;
      // localResourceDownload 仅 SSH 域：请求覆盖 > 持久化存储 > undefined（下游 auto）
      const localResourceDownload = isSsh
        ? (request.localResourceDownload ?? advanced.localResourceDownload)
        : undefined;

      // 生效值（请求覆盖 > 插件配置默认）：连接日志与 openSession 同源
      const localPort = request.localPort ?? this.defaults.localPort;
      const forceRestart = request.forceRestart ?? this.defaults.forceRestart;
      const refreshMirrors = request.refreshMirrors ?? this.defaults.refreshMirrors;
      const nodeVersion = request.nodeVersion ?? this.defaults.nodeVersion;
      const dshVersion = request.dshVersion ?? this.defaults.dshVersion;
      const configuredMode = record.transportType === 'ssh' && isValidDeploymentMode(this.defaults.deploymentMode)
        ? this.defaults.deploymentMode
        : undefined;
      const deploymentMode = resolveDeploymentMode(
        request.deploymentMode ?? (isSsh ? advanced.deploymentMode : undefined) ?? configuredMode,
        this.defaults.offline,
      );
      const { nodePath, npmRegistry } = isSsh
        ? resolveRuntimeOverrides(deploymentMode, request, advanced, this.defaults)
        : {};

      // 连接选项日志（用户排查「连的是什么」的一手资料）：渲染纪律见
      // connect-summary（键名/打码/途径种类，绝不打值）；双落——面板日志
      // 缓冲（this.push）与宿主进程日志（log.info）
      // 刷新 ssh config 缓存：DSH 宿主长驻运行，用户编辑 ~/.ssh/config 后
      // 缓存里仍是旧值，连接日志与实际连接都会用错误的主机/跳板机信息。
      // 在此刷新一次，保证日志展示与后续 resolveSshHost 用同一份最新内容
      let jumpPlan;
      let jumpPlanError;
      if (record.transportType === 'ssh') {
        refreshConfig();
        try {
          jumpPlan = planJumpHosts(request.hostAlias, jumpHosts);
        } catch (error) {
          // 解析失败（坏条目/未知主机）：连接随后会以原错误失败，这里先留痕
          jumpPlanError = toErrorMessage(error);
        }
      }
      const summaryLines = renderConnectSummary({
        hostAlias: request.hostAlias,
        transportType: record.transportType,
        ...(request.distroName !== undefined ? { distroName: request.distroName } : {}),
        ...(jumpPlan !== undefined ? { jumpPlan } : {}),
        ...(jumpPlanError !== undefined ? { jumpPlanError } : {}),
        envKeys: Object.keys(advanced.env),
        ...(advanced.proxy !== undefined && advanced.proxy !== '' ? { proxy: advanced.proxy } : {}),
        localPort,
        ...(nodeVersion !== undefined && nodeVersion !== '' ? { nodeVersion } : {}),
        ...(dshVersion !== undefined && dshVersion !== '' ? { dshVersion } : {}),
        forceRestart,
        refreshMirrors,
        ...(localResourceDownload !== undefined ? { localResourceDownload } : {}),
        deploymentMode,
        ...(nodePath !== undefined && nodePath !== '' ? { nodePath } : {}),
        ...(npmRegistry !== undefined && npmRegistry !== '' ? { npmRegistry } : {}),
        privateKey: request.privateKey !== undefined && request.privateKey !== '',
      });
      for (const line of summaryLines) {
        this.push(record, 'info', line);
        log.info(line);
      }

      if (deploymentMode === 'offline') {
        this.push(record, 'info', '严格离线模式：不测速、不查询在线版本、不下载运行时');
      } else if (deploymentMode === 'existing') {
        this.push(record, 'info', '内网运行时模式：复用远端现有 Node，仅从指定内网 npm 源安装');
      }
      const session = await openSession({
        ...(deploymentMode === 'offline' ? { offline: true } : {}),
        deploymentMode,
        hostAlias: request.hostAlias,
        remoteCwd: record.remoteCwd,
        // 传输类型与 WSL 参数透传；缺省 'ssh' 保持向后兼容
        transportType: record.transportType,
        ...(request.distroName ? { distroName: request.distroName } : {}),
        ...(request.wslUser ? { wslUser: request.wslUser } : {}),
        // 端口：请求覆盖 > 插件配置 > 0（OS 分配）——openSession 对 0 的语义
        // 就是自动分配，直接透传
        localPort,
        forceRestart,
        refreshMirrors,
        ...(nodeVersion !== undefined && nodeVersion !== '' ? { nodeVersion } : {}),
        ...(dshVersion !== undefined && dshVersion !== '' ? { dshVersion } : {}),
        ...(nodePath !== undefined && nodePath !== '' ? { nodePath } : {}),
        ...(npmRegistry !== undefined && npmRegistry !== '' ? { npmRegistry } : {}),
        ...(request.privateKey ? { privateKey: request.privateKey } : {}),
        ...(request.password !== undefined ? { password: request.password } : {}),
        ...(Object.keys(advanced.env).length > 0 ? { extraEnv: advanced.env } : {}),
        // 代理与跳板机仅 SSH 连接传递：WSL 域读取形状即无这两项，这里再
        // 显式分流一次——WSL 连接即使请求带了也不会透传（域契约双保险）
        ...(isSsh && advanced.proxy !== undefined && advanced.proxy !== '' ? { proxy: advanced.proxy } : {}),
        ...(isSsh && jumpHosts !== undefined && jumpHosts.length > 0 ? { jumpHosts } : {}),
        // localResourceDownload 仅 SSH 连接传递（WSL 域无此字段，isSsh 为 false 时不传）
        ...(isSsh && localResourceDownload !== undefined
          ? { localResourceDownload }
          : {}),
        onStageStart: (stage) => { this.push(record, 'info', `[开始] ${stage}`); },
        onStageDone: (detail) => {
          this.push(record, 'info', `[完成] ${detail ?? ''}`);
        },
        onStageSkip: (reason) => { this.push(record, 'info', `[跳过] ${reason}`); },
        onStateChange: (state, description) => {
          record.state = state;
          this.push(record, 'state', description);
        },
        // 自动重连尝试的明细结果行（复用/重启远端、成功汇总、WSL 自检告警）
        onReconnectLog: (level, text) => { this.push(record, level, text); },
        onForwardError: (message) => { this.push(record, 'error', message); },
        // 远端 handoff 组件经反向隧道 /manage/* 回调的闭包：state/log 走本
        // 监督器的登记项，meta 带管理页地址与协议版本（版本戳供远端判级）
        manageHandlers: this.manageHandlersFor(record),
      });
      record.session = session;
      record.state = session.currentState;
      this.push(record, 'info', `会话就绪：http://127.0.0.1:${session.localPort}（远端 pid ${session.remotePid}）`);
    } catch (error) {
      // 失败时记录错误，状态机进入终态，记录保留（让前端能看到错误日志与状态）
      const errorMsg = toErrorMessage(error);
      record.connectError = errorMsg;
      this.push(record, 'error', `连接失败：${errorMsg}`);
      // 状态机进入终态 'reconnect-exhausted'（首次连接失败视为重连耗尽，不再尝试）
      record.state = transition(record.state, { type: 'fail', error: errorMsg });
      log.info(`[Supervisor] 连接失败，会话进入终态 ${record.sessionId.slice(0, 8)}…：${errorMsg}`);
    } finally {
      record.connecting = false;
    }
  }

  /**
   * 按会话 id 或主机别名找登记项。
   *
   * @param target - 会话 id（全串或 ≥8 位前缀）或主机别名
   * @returns 登记项
   * @throws SupervisorError('not_found') 无匹配
   */
  private find(target: string): SupervisedSession {
    const direct = this.sessions.get(target);
    if (direct !== undefined) return direct;
    const matches = [...this.sessions.values()].filter(record =>
      record.sessionId.startsWith(target) || record.hostAlias === target);
    const unique = matches.length === 1 ? matches[0] : undefined;
    if (unique !== undefined) return unique;
    // 多条命中时优先活跃的（连接中或已连接）
    const active = matches.filter(record => record.connecting || record.session !== undefined);
    const uniqueActive = active.length === 1 ? active[0] : undefined;
    if (uniqueActive !== undefined) return uniqueActive;
    throw new SupervisorError(
      'not_found',
      matches.length > 1
        ? `'${target}' 命中 ${matches.length} 个会话，请用完整会话 id 指定：${matches.map(record => record.sessionId).join('、')}`
        : `没有匹配 '${target}' 的会话（用 status 查看现有会话）`,
    );
  }

  /**
   * 取会话的日志流；首次访问时创建（新流 = 新 epoch）。
   *
   * @param sessionId - 会话 id
   * @returns 该 sessionId 的日志流（跨 record 重建复用）
   */
  private logStreamFor(sessionId: string): SessionLogStore {
    let stream = this.logStreams.get(sessionId);
    if (stream === undefined) {
      stream = new SessionLogStore();
      this.logStreams.set(sessionId, stream);
    }
    return stream;
  }

  /**
   * 追加一条日志（写入该 sessionId 的日志流；有界环形由 SessionLogStore 维护）。
   *
   * @param record - 登记项
   * @param kind - 类别
   * @param text - 内容（不得含密码/令牌）
   */
  private push(record: SupervisedSession, kind: LogKind, text: string): void {
    this.logStreamFor(record.sessionId).append(kind, text);
  }

  /**
   * 构造登记项的快照。
   *
   * @param record - 登记项
   * @returns 快照（就绪字段仅在会话对象存在时出现）
   */
  private snapshotOf(record: SupervisedSession): SessionSnapshot {
    const session = record.session;
    return {
      sessionId: record.sessionId,
      hostAlias: record.hostAlias,
      remoteCwd: record.remoteCwd,
      transportType: record.transportType,
      state: record.state,
      connecting: record.connecting,
      ...(record.connectError !== undefined ? { connectError: record.connectError } : {}),
      ...(session !== undefined
        ? {
          localPort: session.localPort,
          remotePort: session.remotePort,
          remotePid: session.remotePid,
          url: session.url,
          missingKeyEnvs: session.missingKeyEnvs,
        }
        : {}),
      startedAt: record.startedAt,
      logTail: this.logStreams.get(record.sessionId)?.tail(LOG_TAIL_SIZE) ?? [],
    };
  }

  /**
   * 构造一个会话的管理回调闭包（交给 openSession → 反向代理 /manage/*）。
   *
   * @param record - 登记项（meta 的管理页地址与版本戳从它取）
   * @returns 管理回调集合
   */
  private manageHandlersFor(record: SupervisedSession): ManageHandlers {
    return {
      state: (sessionId) => {
        const target = this.sessions.get(sessionId);
        if (target === undefined) {
          throw new SupervisorError('not_found', `没有会话 ${sessionId}`);
        }
        return this.manageSnapshot(target);
      },
      log: (sessionId, since, epoch) => {
        const result = this.getLog(sessionId, since, epoch);
        if (result === undefined) {
          throw new SupervisorError('not_found', `没有会话 ${sessionId}`);
        }
        return result;
      },
      meta: () => ({
        sessionId: record.sessionId,
        ...(record.managerUrl !== undefined ? { managerUrl: record.managerUrl } : {}),
        protocolVersion: HANDOFF_PROTOCOL_VERSION,
        packageVersion: __PLUGIN_VERSION__,
      }),
    };
  }

  /**
   * 管理通道的裁剪快照：去掉 logTail（日志走 log 操作增量拉）与 url
   * （远端页面本身就持有自己的访问令牌，不需要经管理通道再给一次）。
   *
   * @param record - 登记项
   * @returns 裁剪后的快照
   */
  private manageSnapshot(record: SupervisedSession): Omit<SessionSnapshot, 'logTail' | 'url'> {
    const { logTail: _tail, url: _url, ...rest } = this.snapshotOf(record);
    return rest;
  }

}
