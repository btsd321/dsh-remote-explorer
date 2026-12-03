# 经验教训与硬约束

本文档记录开发过程中实测踩坑得出的硬约束。**改相关代码前必读对应条目**。

---

## SSH 传输

**1. 主机配置来自 `~/.ssh/config`，不做持久化；也支持 `user@host[:port]` 直连。** `listHosts()` / `resolveHost(alias)` 用 `ssh-config` 库的 `compute()` 合并 `Host *` 默认值并递归解析 `ProxyJump` 跳板机链；config 里不存在的别名若匹配 `user@host[:port]` 语法则按直连处理（无 IdentityFile、无跳板机）。解析结果带模块级缓存，改了 config 文件必须调 `refreshConfig()`。认证优先级：`--private-key` > `--password` > config `IdentityFile` > 交互式密码提示（无 IdentityFile 且在交互终端时提示，不回显，最多重试 3 次；密码只存进程内存，绝不落盘/入日志）。`--password` 会打印泄露风险警告——明文出现在命令行、进程列表与 shell 历史里，是用户显式选择，工具只警告不阻止。

**5. 远端命令统一经 `sh -c` 包裹。** `SshTransport.exec()` 已做这件事。ssh exec 用的是用户登录 shell，而各 shell 行为有实质差异：zsh 遇到未匹配的 glob 会直接报 `no matches found` 并中止，bash 则保留字面量。写远端脚本时还要注意**多行命令用 `\n` 连接，不能用空格**——`head=$(...) if [ ... ]` 是语法错误，整段脚本在解析期就失败，表现为所有探测"无输出"。

**6. 拼进远端命令的任何动态值必须过 [src/util/shell-quote.ts](../src/util/shell-quote.ts) 的 `quote()`。** 不要用模板字符串直接插值，那等于命令注入。

转义会阻止 shell 展开变量，这一点有两个必须记住的后果：

- `quote('$HOME/x')` 里的 `$HOME` 不会展开。需要展开时写 `"$HOME"/${quote(名字)}`。
- **要在 PATH 前面加目录，用 `exec()` 的 `pathPrefix` 选项，不要走 `env`。** 写 `env: { PATH: '<新>:$PATH' }` 会让 `$PATH` 变成字面量，远端 PATH 只剩这一个目录，连 `rm`、`mkdir` 都找不到——表现为所有远端命令莫名失败。`pathPrefix` 与 `env` 最终由 `buildCommandWithEnv` 以 `export …; <命令>` 注入：**别改回 `env K=V <命令>`**，那只覆盖紧随的第一条命令，`&&`/`;`/换行之后的部分拿不到前缀（见第 29 条）。

**8. 停远端进程不能用 `pkill -f <模式>`。** 承载命令的 shell 其命令行也含该模式，会把自己的 SSH 会话一起杀掉（实测踩过）。用会话目录下的 pid 文件，或按监听端口定位。

**13. 内部文件传输走池化 SFTP（P2 起），printf-over-exec 只是回退。** `transport/ssh-transport.ts` 维护每连接一条的池化 SFTP 会话（占 1 个 admin 配额，会话内 4 路并发不新开通道），带每操作超时与「死连接作废重试一次」（错误特征见 `STALE_SFTP_PATTERN`）。文本写入统一走 `transport/write-text.ts` 的 `writeRemoteTextFile`（SFTP 主路径，远端没开 sftp 子系统时回退 printf；`tolerant` 区分尽力而为/严格语义）。**二进制内容（图像等资源）没有回退路径**——shell 重定向过不了二进制，只能 SFTP。凭据材料（proxy-token 600 权限）刻意保留 exec+umask 077 单命令原子写，不切换。

## WSL 传输

**W1. WSL 传输通过 `wsl.exe` CLI 交互，不走 SSH。** `WslTransport` 实现 `RemoteTransport` 接口，命令执行用 `wsl.exe -d <distro> -e bash -c <cmd>`，文件传输优先走 UNC 路径（`\\wsl.localhost\<distro>\...`）直接读写，回退到 `wsl -e cat/printf`。

**W2. WSL 进程 detach 不能用 `setsid nohup &`。** `wsl.exe -e` 退出时会杀掉 WSL 内所有子进程（WSL 实例随之关闭）。必须用 PowerShell `Start-Process -WindowStyle Hidden` 启动 `wsl.exe` 作为独立进程，runner 脚本内部 `exec` 替换自身为 dsh。Node.js spawn 的 `windowsHide` (CREATE_NO_WINDOW) 对控制台子系统程序无效。

**W3. WSL2 localhost forwarding 默认开启。** Windows `localhost:PORT` 自动转发到 WSL 内 `127.0.0.1:PORT`（NAT/mirrored 模式均有效），所以 `openChannel` 始终用 `127.0.0.1` 连接即可，不需要获取 VM IP。首次连接有约 3-5 秒冷启动延迟。反向方向（WSL → Windows）不走此路径。

**W4. WSL 仅在 Windows 平台可用。** 面板通过 `navigator.platform` 检测，非 Windows 不显示 WSL 入口。点击 WSL 卡片时通过后端 `/wsl-distros` API 检测可用性，未安装则显示安装引导。

**W5. WSL 内 dsh 需要 XDG 文档目录。** dsh 用 `xdg-user-dir DOCUMENTS` 创建默认工作区，如果返回 home 目录会报错。首次使用需执行 `xdg-user-dirs-update` 或手动创建 `~/Documents`。

**W6. WSL 反向端口会撞上「幽灵端口」：netstat 查无监听 ≠ 可绑定，分配与绑定必须同进程。** Windows 侧 47xxx 段端口会被 VS Code / WSL relay 机制**静默保留**（幽灵端口）——netstat 查无监听，bind 却报 EADDRINUSE（实测复现）。旧流程在 WSL 命名空间内探测空闲端口、到 Windows 侧绑定：探测与绑定本就跨命名空间，绑定失败又只静默降级，于是会话照常建立、反向通道从未接通——handoff meta 回调 502、状态 pill 永不渲染、LLM 凭据代理同链路全断，用户只看到「pill 不显示」而没有任何告警。修复见 [src/tunnel/reverse-listener.ts](../src/tunnel/reverse-listener.ts) 的 ReverseListener「**分配即绑定**」：真实 `listen()` 成功的端口才写进会话材料；EADDRINUSE/EACCES（幽灵端口或权限拒绝）自动换候选（47000–48999 随机抽取，上限 20 次）；换端口且远端进程仍在复用时**显式告警**——旧进程的 baseURL 停在旧端口，凭据路径在远端重启（`--force-restart`）前不可用。后续实测（0.7.8）发现幽灵占用可升级为**整段吞噬**：VS Code 的输出扫描端口转发会把**终端输出里出现过的端口号**自动转发并保持占用——测试套件在终端打印过上百个随机候选端口后，20 次候选全部 EADDRINUSE（netsh 排除区查无记录，纯静默占用）。为此候选耗尽不再报错，改为**回退 OS 分配端口**（listen 传 0，操作系统在动态区给出保证可绑定的口），绑定对区间被整段占用免疫；相关单元测试的端口断言随之改环境无关（区间只是偏好，硬编码 47xxx 的「空闲口」在这类机器上必是假空闲，取空闲口要用 bind(0)→读回→关掉的探针）。三条结论：端口探测与绑定必须**同命名空间、同进程**（谁绑定谁分配）；绑定失败必须显式告警，不允许静默降级；**候选链的最后一级必须是操作系统本身**——人肉选口永远可以被环境吞掉。

**W7. WSL2 反向通道按网络模式分流：NAT 用默认路由网关（via 地址），mirrored 只绑回环；网关解析别信 resolv.conf。** NAT（WSL2 默认）下 WSL 的 `127.0.0.1` 是自己的 loopback，连不到 Windows 侧监听（localhost forwarding 只覆盖 Windows → WSL 单向，见 W3）。网关取法必须是默认路由法：WSL 内 `ip route show default` 的 `via` 地址（Windows 宿主在 vEthernet 适配器上的地址）；**resolv.conf 的 nameserver 法在 dnsTunneling（新版本默认开启）下失效**——nameserver 指向 dnsTunneling 的虚拟转发地址而非宿主地址，勿写进网关解析。实现见 [src/transport/wsl-network.ts](../src/transport/wsl-network.ts)（探测纯函数）与 [src/session/wsl-reverse.ts](../src/session/wsl-reverse.ts)（编排）：NAT 同端口绑 `127.0.0.1` + 网关 IP、回调地址写网关；mirrored 只绑 `127.0.0.1`——**mirrored 的默认路由网关是 LAN 路由器而非本机地址**，套网关方案必失败。模式用 `wslinfo --networking-mode` 探测；老发行版无 wslinfo 时用回环连通性自检兜底（bash `/dev/tcp` 连 Windows 侧监听：连通即 mirrored/WSL1，被拒即 NAT）。网关 IP 随 WSL 重启变化：每次连接/重连重探测并重写远端 `.runtime/reverse-host` 材料（回调地址参数化，文件缺失回落 `127.0.0.1`；SSH 会话不写该文件）。防火墙：Hyper-V 防火墙**默认放行** WSL 子网，但企业 GPO 可能拦 WSL 子网入站——NAT 下反向链路自检不通时优先往这查（需管理员放行）。

## 远端安装与引导

**2. Node 按版本入名、多版本并存；dsh 单一安装点原地升级。** Node 路径形如 `~/.dsh-remote-explorer/btsd321/node/<版本>/`，多版本并存，存在性检查是直接执行 `<bin> -v` 成功即复用（Zed 的做法，完整性由发行版 tarball 自己兜底）。dsh 装在 `~/.dsh-remote-explorer/btsd321/node_modules/`（`DSH_HOME` 根，见 3），版本不一致就 npm install 新版本原地覆盖——升级语义与 Node 相反：Node 保留旧版、dsh 只留当前版。这是为了避免 Node 升级时原地覆盖——那正是"运行中的进程占着文件，写入报 Text file busy"的根因。

**3. 安装共享、会话状态隔离。** dsh 装在 `~/.dsh-remote-explorer/btsd321/node_modules/` 下所有会话共享；每个会话有独立的 `DSH_HOME=~/.dsh-remote-explorer/btsd321/sessions/<会话 id>/`。这条成立是因为 dsh 的模块解析是双锚的（bundle 名先从 dsh 安装位置解析、再从 profile 目录解析），所以"装在哪"与"`DSH_HOME` 指向哪"解耦。`DSH_HOME` 只能走 `env` 前缀传，它是 bootstrap-only，任何 `.env` 都改不了它。

**4. 所有远端路径由 [src/provision/remote-paths.ts](../src/provision/remote-paths.ts) 统一提供**，任何模块不得自己拼。构造远端路径一律用 `/` 拼字符串，**不要用 `node:path` 的 `join`**——本机可能是 Windows，会产出反斜杠。

**6b. 远端安装与 dsh 版本必须显式指定，不要依赖 dist-tag。** registry 上 `@deepseek-ai/dsh` 的 `latest` 指向 0.1.5-rc.2，比 `rc` 的 0.1.7-rc.2 旧。[src/provision/provisioner.ts](../src/provision/provisioner.ts) 会先把标签解析成具体版本，安装命令里绝不出现标签。（此为历史结论；默认策略已更新为「最大稳定版（无则最新 rc）+ 解析失败兜底地板」，见 6c）

**6c. dist-tag `latest` 滞后于已发布版本：默认 dsh 版本 = 最大稳定版（无稳定版才取最新 rc，alpha 一律不选）+ 首选装不上时沿候选链退到次新（最多 3 个）+ 解析失败兜底地板。** 二次实测（0.6.x）：`@deepseek-ai/dsh` 的 dist-tags 是 `latest: 0.1.7-rc.2`、`next: 0.2.0-rc.2`、`alpha: 0.1.7-alpha.2`，而已发布版本的最大值是 **0.2.0-rc.2**——`latest` 比已发布最大值旧了一整个 minor 段，且滞后是持续性状态（6b 时旧一个 patch 段，如今旧一个 minor 段），任何标签都不可作为「最新」的判据。默认策略改为：未显式指定版本时远端跑 `npm view @deepseek-ai/dsh versions --json --registry=<url>` 拉全量版本列表，[dsh-installer.ts](../src/provision/dsh-installer.ts) 的 `selectDshCandidates` **先取最大的稳定版（无 prerelease），再接最大 rc**（prerelease 首段为 `rc`）；首项即首选。`alpha`/`beta` 等非 rc 预发布一律不进候选——注意同 base 时 semver 本身已让 rc 胜出（`alpha < rc`），排除逻辑真正起作用的是 alpha 落在更高 minor/patch 线上的情况（如 `0.2.1-alpha.5 > 0.1.9-rc.9`，若不排除就会选中 alpha）；既无稳定版也无 rc 才返回空数组由 provisioner 回退兜底地板。解析失败（离线、registry 抖动）**不中断引导**——log.warn + 回退兜底地板 `DEFAULT_DSH_VERSION`（provisioner 维护、随已发布最大值手动抬高，当前 0.2.0-rc.2），远端 npm install 命中缓存的可能性得以保留。两个实现细节：`npm view --json` 的 stdout 可能带警告前缀行，解析先整段 JSON.parse、失败再截取首 `[` 到末 `]` 的切片重试；`next`/`alpha` 标签不代表时间序（alpha 可能比 latest 旧），「最新」只能按 semver 优先级算。显式 `--dsh-version <版本|标签>` 路径不变，安装命令里依旧绝不出现标签。面板版本下拉（`dsh-version-fetch.ts`）仍列出全部版本供手动选择，但 `latest` 字段与安装默认同源（同一个 `selectDefaultDshVersion` = 候选序列首项），不会把默认值落到 alpha。**首选装不上时的降级**（用户拍板「提高稳定性，最新的装不了就装次新的」）：`ensureDsh` 沿候选链逐个尝试——首选版本 npm install 失败或装后 `dsh --version` 与期望不符，就清空 dsh 安装树退到下一个候选；已装且可用的候选直接复用不重装。最多尝试 `MAX_DSH_INSTALL_CANDIDATES = 3` 个，避免引导退化成「逐个退到远古版本」的长尾。候选链与首选同源（同一个 `selectDshCandidates`），不会各算各的。

**9. 远端 Node 必须用 v24 系，且装完要做稳定性自检。** v22.23.2 在 aarch64 上起进程崩溃率 35%（V8 初始化 isolate 随机失败，报 OOM 但内存充足）。`npm install` 要起几十次 node，必然失败，且报错会误导到最后一个失败的包。[src/provision/probe.ts](../src/provision/probe.ts) 的 `checkNodeStability()` 强制自检，容错次数为 0。

**10. 镜像测速在远端执行，必须带 `-L` 并校验响应内容。** 测的是远端到镜像的连通性，本机测没意义。阿里源对 `index.json` 返回 302，只测时间会把重定向页当成成功并选出错误的"最快"镜像。腾讯与华为镜像已从候选移除（DNS 解析失败）。

**11. 远端落盘隔离契约（对标 VS Code 的 `~/.vscode-server` 单根自治模型）。** 本工具的安装与状态落盘都在 `~/.dsh-remote-explorer/btsd321/` 内（唯一例外是远端账号自己的 `~/.agents`，见第 22 条）；远端 `~/.dsh`（官方 dsh 的家）、`~/.npm`（远端 npm 使用者共享的缓存）**从不被本工具写入**。完全卸载 = `rm -rf ~/.dsh-remote-explorer/btsd321`（`~/.agents` 属用户数据，卸载不碰）。为此做的三件事，改相关代码时别破坏：

- 装机的 npm 命令带 `npm_config_cache=~/.dsh-remote-explorer/btsd321/npm-cache`（[src/provision/dsh-installer.ts](../src/provision/dsh-installer.ts) 的 `npmEnv`）——npm 的缓存与 `_logs` 一并收进我们的根
- runner 脚本给远端 dsh 设 `DSH_AGENTS_HOME=<远端账号真实的 ~/.agents>`——这是本工具根之外的**唯一有意共享**：dsh 的 agent-instructions 与 skill-filesystem 只读这个根，用户在同一台机器上已有的技能与 `~/.agents/AGENTS.md` 必须生效（旧版指到 `base/.agents` 导致二者全部不可见，见第 22 条）。`~/.agents` 是用户数据，本工具只在旧版迁移时写入，`clean` 与卸载都不处置
- 每会话 `DSH_HOME` 是会话实例的隔离边界：dsh 契约是「所有用户数据在一个根」，对话历史/附件/缓存/.runtime 全随之走（源码逐一核实过；唯一例外 `~/.agents` 已用 env 接管，见第 22 条）

已知低风险共享：远端 pnpm store（`~/.local/share/pnpm`）——仅当有人主动在远端跑 `dsh plugin` 才触及，内容寻址并发安全，文档说明即可，不做隔离。`doctor` 的「隔离检查」段会报告占用与官方 `~/.dsh` 的存在性。

**17. `pnpm -v` 作远端版本探针不可靠（三重陷阱），版本探针读落盘 package.json。** ensurePnpm 旧版用 PATH 前缀后的 `pnpm -v` 判断复用，在用户的 WSL 机器上实测确诊两个独立陷阱叠加：① **interop 解析渗入**——管理版未装时，`pnpm` 经 WSL 的 Windows PATH 附加段解析到 `/mnt/c/<用户>/AppData/Roaming/npm/pnpm`（宿主机 Windows pnpm 11.7.0），版本检查读到的是宿主机的 pnpm，与管理目录无关；② **CWD 钉版自动切换**——wsl.exe 继承 Windows 进程 CWD，CLI 从本仓库根启动时 bash 的 CWD = `/mnt/d/...`（仓库 checkout），仓库 package.json 有 `"packageManager": "pnpm@11.7.0"`，pnpm 10 的 managePackageManagerVersions（10 系默认开启）发现后**自动切换到 11.7.0 执行**——`pnpm -v` 报告的是切换后版本，与管理目录实际安装的 10.33.0 无关；③ **CLI 从仓库根启动必踩**——①② 是叠加关系（探针可能读到宿主机的 pnpm，也可能读到钉版切换出来的版本），`--config.manage-package-manager-versions=false` 无法在 CLI 关闭它（实测）。结论：[pnpm-installer.ts](../src/provision/pnpm-installer.ts) 的 check/verify 一律 `cat <nodeDir>/lib/node_modules/pnpm/package.json` 后 JSON.parse 读 `version`（cat 不经 PATH 解析，不受渗入影响）——check 按主版本 ∈ {10,11,12} 复用、verify 期望精确等于 pin 版。顺带记远端 pnpm 升 11.7.0（对齐 dsh 官方 packageManager 钉版）的启用前提：引导在 host profile 的 pnpm-workspace.yaml 幂等补齐两段——`allowBuilds`（11 对未决策构建脚本致命报错，**这正是历史 pin 10 的原因**）+ `minimumReleaseAge: 0`（11 默认 24h 供应链门槛会拒装发布不满 24h 的包，远端插件安装场景必踩），见 [pnpm-profile.ts](../src/provision/pnpm-profile.ts)。补齐顺带实测出 dsh 的 profile 初始化行为：`--dump-config` 对**已存在的** pnpm-workspace.yaml 不覆盖（/tmp 隔离 DSH_HOME 预写标记文件后初始化，标记原样存活）——引导预写该文件会抑制 dsh 写模板，所以「文件不存在则创建」的最小骨架必须自带模板的 `packages`/`nodeLinker: hoisted`/`autoInstallPeers: false`，否则全新主机的 profile 会退回 pnpm 默认 nodeLinker（isolated），与 dsh 官方行为漂移。

**18. Node 下载必须走镜像候选链：测速选中 ≠ 该镜像有这个版本的文件。** 实测（0.7.x）：清华 nodejs-release 镜像**缺 v24.21.0 整个版本目录**（下载 404），而它对基址 `index.json` 正常响应——测速照常把它选为最快镜像，安装却必然失败。测速探的是镜像基址，不校验具体版本文件的存在性；镜像同步缺口是持续性风险（这次缺的是整个版本目录，不是单个文件）。修复语义（用户拍板）：单一镜像失败自动换下一源，**全部镜像与官方源都失败才报错**——[node-installer.ts](../src/provision/node-installer.ts) 的 `nodeMirrorChain` 按「首选镜像（测速/缓存选中）→ 其余镜像（候选列表序）→ 官方源垫底」构造去重候选链，逐源 `curl -fL` 下载，单源失败 log.warn 留痕（地址 + 原因）换下一源，成功时若发生过回退会 log.info 记录最终命中的源；全败才汇总各源失败原因上抛。两个实现细节：curl 加 `--connect-timeout 15`——不可达源在连接期 15 秒内失败，不吃满 10 分钟下载超时（链式重试的最大成本必须由快速失败兜住）；`mirrorBaseUrl` 为空（调用方跳过了测速）不再报错，直接用默认候选链自愈重装（原语义是「探测已装但二进制损坏」的显式报错，改为 warn + 重装更实用）。

**19. 引导默认 Node 版本不再 pin 具体版本号：解析 Node 24 LTS 最新稳定版 + 解析失败回退兜底地板。** 早期默认把 `DEFAULT_NODE_VERSION` 钉死（v24.21.0），新 Node 24 补丁版发布后引导仍装旧版。默认策略改为：在线引导时由 [node-version-fetch.ts](../src/provision/node-version-fetch.ts) 的 `fetchLatestNodeStableVersion` 在 Node 24 系里按 semver 取**非预发布**的最大版本——复用面板版本探测的镜像竞速、5 分钟缓存与降级语义，纯函数 `selectLatestStableVersion` 只保留 major 匹配且 prerelease 为空的条目（排除 `-rc`/`-alpha`），且「最新 stable」不等于「最新发布」。解析失败（发行站不可达、返回脏数据、无命中）或严格离线时**不中断引导**：log.warn + 回退兜底地板 `DEFAULT_NODE_VERSION`（[node-installer.ts](../src/provision/node-installer.ts) 维护），断网机器与离线包仍能命中已装版本复用。适用范围注意：新策略只对**在线引导**生效；离线导出/导入与离线插件打包仍 pin 具体版本（离线包必须精确版本号，见 offline-bundle.ts），`--node-version` 显式指定始终优先。

**20. dsh 用「升级管理」而非 Node 的「多版本管理」：单一安装点 + 损坏/版本不符时删除重装。** Node 官方做法是「多版本并存、各自独立安装」，故 Node 继续按 `node/<版本>/` 多版本隔离、旧版保留（`clean` 手工清理）。dsh 则装在 `base/node_modules/` 的单一安装点（`DSH_HOME` 根下），版本不一致或二进制损坏时**删除安装树再重装**——npm 可能因 `package.json` 已声明该依赖而跳过实际重装、留下坏包。三个必须显式处理的点：
- **安装前清空 dsh 安装树。** [ensureDsh](../src/provision/dsh-installer.ts) 在 flock 临界区内先 `rm -rf base/node_modules base/package-lock.json` 再 `npm install`，保证从干净状态重装。
- **清理绝不碰 base 根目录。** base 是 `DSH_HOME`，还承载 Node 版本目录、profiles、sessions、旧版 `.agents`（迁移来源，见第 22 条）、credentials.yaml。历史事故就是误写 `cleanup(transport, installDir)`（`installDir === base`）把整台远端状态清空。现收口到 `buildDshCleanCommand`（带绝对路径断言）与 `cleanupDshTree`，路径形状异常时宁可不删。
- **探测要能区分「未安装」与「存在但不可运行」。** 旧探测脚本 glob 的是 0.4.0 之前的 `versions/dsh-<ver>/` 旧布局，而现行布局是 `base/node_modules/.bin/dsh`——glob 恒不命中，`doctor` 在 dsh 已装时也误报「尚未安装」。现改为：标记 `DSHBIN=`（入口存在）后跑 `dsh --version` 输出 `DSH=`；两者分开解析，`doctor` 对「入口存在但版本探测失败」单独提示「已安装但不可运行，引导会删除重装」，并新增 `parseInstalledRuntimes` 纯函数锁定该契约。

## 隧道与网络

**8b. 本机监听器必须跨重连存活。** 重连时只换传输引用（`LocalForward.swapTransport`），本机端口不变——端口一变，用户已打开的浏览器标签全部失效。这正是传输接口提供 `openChannel`（只开一条通道）而非 `forwardOut`（本机监听 + 转发一体）的原因：监听器归 [src/tunnel/forward-local.ts](../src/tunnel/forward-local.ts) 持有，传输实例可以被替换。

**8b-2. raw TCP socket 的 error 监听器必须在任何 destroy 之前挂上。** [src/tunnel/forward-local.ts](../src/tunnel/forward-local.ts) 的连接回调里第一件事就是 `socket.on('error', ...)`：无监听器的 socket 被带 error 参数 destroy 时，未处理 `error` 事件会**直接掀翻整个进程**（用户实测踩过：通道配额耗尽 → pipe 失败路径 destroy(Error) → CLI 崩溃）。失败路径只调用不带参数的 `socket.destroy()`。

**8b-3. forward 通道配额按浏览器稳态并发取，不能拍脑袋取小。** 浏览器对单一 web 主机常规保持 6 条以上 HTTP/1.1 keep-alive 连接（稳态占用，不释放），加 WebSocket 与 SSE，上限 5 在正常使用中就会耗满，之后每条新连接排队 30 秒再失败。direct-tcpip 通道没有等同于 sshd `MaxSessions` 的低值硬上限（`ssh -L` 的常规用法就是几十条并发），[src/transport/channel-pool.ts](../src/transport/channel-pool.ts) 的 forward 默认上限取 64；admin 类（受 `MaxSessions` 约束）仍是 3。

## 会话管理

**8c. 会话表主键是 `(sessionId, localPid)` 组合，不是 `sessionId` 单独。** 会话 id 是**远端**身份：同别名同目录的多个本机 CLI 会共享同一个远端 dsh（后来者探到既有进程即复用），它们是同一远端会话的多个本机视图，各自维持自己的隧道端口。只按 sessionId 去重会让后启动的 CLI 挤掉先前那条记录，于是 `status` 漏报一个仍在工作的隧道。`removeSession(id, localPid)` 删单个视图，`removeSession(id)` 删该会话全部视图（`kill` 用后者）。

**8f. 心跳是三层判据，一条命令拿全。** 进程存活（`kill -0`）+ 端口监听（`ss`/`netstat`）+ **HTTP 应用级**（带会话令牌 curl 根路径，任何非 000 状态码即健康）——第三层能发现"进程在、端口在、但 webserver 僵死"的故障，前两层探测不到。改 [src/session/heartbeat.ts](../src/session/heartbeat.ts) 时保持单命令形态：每 5 秒一次心跳，拆成三次 exec 会在高延迟链路上占配额。

**8g. 心跳超时只能「暂不计入」，不能当「健康」；活跃证据必须来自远端方向（PR #8 审查修正）。** 弱网大流量期间心跳 exec 会排在大块 CHANNEL_DATA 之后而超时，但隧道仍在传数据——为此引入的容忍规则有两个反向坑，都会把「该重连」变成「永不重连」：① 容忍时发 `heartbeat-ok` 会把 `missedHeartbeats` 清零（[lifecycle-state.ts](../src/session/lifecycle-state.ts) 的 `heartbeat-ok` 分支），真实故障与可容忍超时交替出现就永远到不了 `maxMissedHeartbeats`；容忍只应「不发事件」，既不累加也不清零。② 活跃证据若把**本机 socket 的 `data`** 也算上，就只证明浏览器发了请求（静默断链时照样发生），容忍窗口永不到期；只认 `channel.stream`（远端 → 本机）的数据。配套：`swapTransport()` 必须清零时间戳（旧连接的证据不能冒充新链路健康）；判定窗口由 `HEARTBEAT_TIMEOUT_MS + HEARTBEAT_INTERVAL_MS` 推导，写死会在调大超时后静默失效。超时用独立错误码 `EXEC_TIMEOUT` 表达，不能靠消息文案匹配——`EXEC_FAILED` 同时承担「退出码非零 / 启动失败 / 通道池等待超时」，而 WSL 传输把超时包装成「命令失败」形态，按文案判断会整条漏掉。

## 环境变量注入

**16. 远端 dsh 的代理与用户 env 是四层合并，env 键名是命令注入面。** SSH(22) 通 ≠ HTTPS(443) 通：dsh 装 `github:` 插件前用 `git ls-remote https://github.com/...` 探测连通性（探测默认 5 秒超时），无公网主机裸连必超时；dsh 的 `scrubbedParentEnv` 会保留代理变量并注入 `NODE_USE_ENV_PROXY=1`，链路本身完好，缺的只是「dsh 进程自己的环境里有代理变量」——由 `startRemoteDsh` 的 extraEnv 口注入，合并优先级**凭据占位 > 用户 env（环境变量弹窗）> 面板代理（代理弹窗，`collectProxyEnv(explicit)`）> `DSH_REMOTE_PROXY` 兜底**（[src/session/proxy-env.ts](../src/session/proxy-env.ts)）。凭据键（`DEEPSEEK_API_KEY` 等）必须最后合并，被用户 env 挤掉会导致远端报 `MISSING_CREDENTIAL`、代理根本收不到请求。三条硬约束：

- **env 键名不经 `quote()` 直接插值进启动命令**（remote-process.ts 的 `envAssignments` 是 `${key}=${quote(value)}`，只有值有转义）——用户 env 键名必须过 `/^[A-Za-z_][A-Za-z0-9_]*$/`，写入（路由+store 双拦截）、读取（防手工编辑文件）、launch（session 层最后防线）三处校验（`assertSafeEnvKeys`）；保留键 `DSH_HOME`/`DSH_AGENTS_HOME`/`PATH` 禁止用户配置——前两个在 envAssignments 里**先于** extraEnv 赋值，用户值会覆盖远端落盘隔离契约（见第 11 条），PATH 由启动器管理。校验集合单一来源在 session 层（plugin 层向下 import，不许反向）
- **注入只发生在启动远端进程时**：`probeExistingSession` 命中复用不补注入（与凭据占位同语义），要生效用 forceRestart；重连重启路径（reconnectOnce → launch）同样透传 extraEnv
- 全局高级选项（三弹窗的「上一次输入」）落盘 `~/.dsh/remote-advanced.json`（原子写、0o600——值可能含代理认证信息，Windows 上 mode 位无效靠目录 ACL）；日志与错误消息**只打键名/字段名不打值**；路由 `GET/POST /api/dsh-remote-explorer/advanced` 走 connection 已鉴权通道，POST 是部分更新语义（缺省字段保持原值——三个弹窗各管一个字段互不清除对方，教训见第 24 条）

**29. `env K=V <命令>` 只覆盖紧随其后的那一条命令，复合命令行必须改用 `export …;`。** 0.8.14 实测（用户 WSL Ubuntu22）：引导装 dsh 三个候选各 ~1 秒全失败，报「安装 dsh 失败（flock 等锁超时）」，而真实原因是 `env PATH=<node bin> mkdir -p tmp && flock … -c 'npm install'` 里 **PATH 前缀只作用于 `mkdir`**——`&&` 之后由外层 shell 执行，flock 及其子进程 PATH 里没有 node，`npm` 直接 `command not found`（退出 127）。同类受害面不止安装：`offline-transfer` 的导出/导入命令是多行脚本，`dsh --version`、`tar` 都排在第二行之后。修复：`buildCommandWithEnv` 改为 `export PATH=… K=V; <命令>`——export 改的是同一 shell 的环境，后续每条语句、每个子进程都继承。**这条也是「诊断信息别猜」的教训**：原实现用 `/flock/` 猜等锁超时，而传输层的错误消息里本来就嵌着命令预览（含 `flock -w …`），于是任何安装失败都被误报成「另一引导正在进行」，把「npm 找不到」这个真因完全掩盖。现在判据只认 `flock:` 前缀的诊断行；`flock` 等锁超时本身**不打任何 stderr**（util-linux 2.37 实测，退出码默认 1、与被锁命令自己退 1 无法区分），故用 `-E 75` 单列超时退出码，超时再由包装脚本补一行 `flock: 等锁超时`。新增用例：`tests/unit/platform.test.ts`（复合命令前缀覆盖）、`tests/unit/intranet-runtime.test.ts`（超时退出码 + 命令预览不误报）。

**30. 远端 npm 会读账号的 `~/.npmrc`：残留代理让 install 全失败，而 curl 测速看不出来；覆盖它只能用 `npm_config_*`。** 用户实测（WSL Ubuntu-22.04，引导装 dsh 失败，报「已尝试候选 0.2.2-rc.5」）：该发行版的 `~/.npmrc` 里写死 `proxy`/`https-proxy=http://127.0.0.1:19828`（指向 Windows 侧的代理客户端），而那个端口在远端根本没有进程监听（Windows 侧 `ProxyEnable=0`、19828 也无监听），于是每次 `npm install` 都在连接代理时就 `ECONNREFUSED`。同一时刻 `curl` 从远端直连 `registry.npmjs.org` 是 200/1.1s，镜像测速（[mirror-selector.ts](../src/provision/mirror-selector.ts) 走 curl）照常报「官方可达」——「测速通过」与「安装失败」同时成立，这正是口径不一致：**测速探的是 curl 直连，npm 走的是它自己的配置**。三条结论：

- 隔离契约（第 11 条）只约束「不写」`~/.npm`/`~/.dsh`；读 `~/.npmrc` 是 npm 自己的行为，工具管不了——远端账号的 npm 配置会直接参与引导，排查远端安装失败时先看它。
- npm 配置优先级实测（npm 11.21.3）：`~/.npmrc` 的 `proxy`/`https-proxy` **压过**普通 `http_proxy`/`https_proxy` 环境变量；只有 `npm_config_proxy`/`npm_config_https_proxy` 这类 npm 前缀键（env 配置层）能压过它。所以 [dsh-installer.ts](../src/provision/dsh-installer.ts) 的 `npmEnv` 注入代理时两组都给：普通八个键照顾子进程（postinstall 等），`npm_config_*` 照顾 npm 自己——只给前者时，远端一个残留代理就把 `local_resource_download` 的代理隧道整条架空（隧道建好、npm 却连另一个地址）。
- **失败诊断不能只报「已尝试候选」**：原实现把真因埋在 `cause` 里，而 CLI 与面板都只渲染 `message`，用户只能拿着「安装失败」来问。现在 `ensureDsh` 的错误带「上一次失败详情：<原文摘录>」，并对「回环地址 + 网络错误」给出定向提示——地址等于本工具注入的代理时提示隧道可能断开，否则提示远端 `~/.npmrc` 的残留代理（含「WSL 里 127.0.0.1 指发行版自身」）；非回环地址不给代理提示，避免把普通网络故障误报成代理问题。用例见 `tests/unit/dsh-installer.test.ts` 的 4 条诊断用例与代理注入键断言。排查同类问题的现成入口：远端 `~/.dsh-remote-explorer/btsd321/npm-cache/_logs/*-debug-0.log` 是 npm 自己的调试日志，里面直接有它实际连接的地址。

## 凭据与安全

**7. 远端 dsh 已内置令牌认证。** 启动输出形如 `dsh web: http://127.0.0.1:<端口>/?token=<43 字符>`，无令牌访问返回 401，令牌换 `HttpOnly` + `SameSite=Strict` cookie。**令牌不落盘**，只在启动输出首行——所以启动日志文件既是诊断来源也是令牌唯一来源，不能丢。

**8d. 凭据路径：占位令牌 + 落盘材料 + 跨重连的代理。** 三件事必须一起成立。凭据材料读写已下沉到 [src/credential/proxy-secret.ts](../src/credential/proxy-secret.ts)；会话编排见 [src/session/session-manager.ts](../src/session/session-manager.ts) 的 `open()`（已拆分为 `prepareTransport`/`probeAndReadCredentials`/`provisionAndConfigure`/`probeOrStartRemote`/`setupTunnels` 五个阶段方法）：

- 远端进程环境里的 key 变量（`DEEPSEEK_API_KEY`等）是**代理令牌**（随机值）不是真实 key——dsh 缺 key 会在请求发出前就报 `MISSING_CREDENTIAL`，代理根本收不到，所以必须有占位值。真实 key 只在本机进程（`process.env[keyEnv]` → [src/credential/tunnel-proxy.ts](../src/credential/tunnel-proxy.ts) 注入）。
- **代理是多供应商路由表**：DeepSeek 原生通道走 `/anthropic` 前缀（patch 重定向），`llm-pi-ai` 供应商走 `/r/<名>` 前缀（路由自动从本机 `~/.dsh/settings.yaml` 的 `llm-pi-ai.providers` 提取，见 [src/credential/provider-routes.ts](../src/credential/provider-routes.ts)）。转发时请求前缀替换成上游自身路径。每条路由的 keyEnv 各自检查，缺哪个只影响哪个供应商。
- **远端 settings 双写**（0.1.7 适配，**已被 23d 取代**：供应商配置改落 profile 设置文档）：本机 settings.yaml 整体复制到会话 `DSH_HOME/settings.yaml`（dsh ≤0.1.6 运行时热读；0.1.7 起只在每次进程启动时一次性导入进 profile 的 cordis.patch.yml，导入后改名 `.imported`），**同时**把 pi-ai 供应商路由写进 home patch 层 `DSH_HOME/cordis.patch.yml`（0.1.6/0.1.7 都存在且受 hmr 热监听——供应商的持续热生效靠它，见 provider-routes 的 renderProfileProviderEntry；patch `config` 是整块替换，必须携带完整 `llm-pi-ai` 段）。两份都仅重定向 provider baseURL。**只镜像 settings（凭据引用），绝不镜像 `.credentials.yaml`**（可能含真实密钥，落远端违背整个设计）。
- **代理令牌与反向端口随会话固定**，落盘远端 `.runtime/proxy-token`（600）与 `.runtime/reverse-port`。反向端口写进了 patch 的 `baseURL`，运行中的远端进程认它——复用、重连、换本机 CLI 必须读回同一组值，别在启动时重新生成。
- 代理实例（本机回环 http.Server）与正向监听器一样**跨重连存活**，重连只重挂 `forwardIn`。多视图共享会话时反向端口先到先得，挂不上是警告不是错误。

**8e. 本机 Node v24.14.0 的 fetch 拒绝一切流式请求体。** ReadableStream / 异步生成器 / `new Request` 实测全抛 `expected non-null body source`（字符串与 Buffer 正常）。所以代理的请求体整体缓冲后转发；流式要紧的响应侧（SSE）保持 pipe 直传。另：ssh2 的通道**不能**直接 `emit('connection')` 喂给 http.Server（缺 `setTimeout` 等 Socket 接口），代理走本机回环 TCP 对接。

**23. DeepSeek 账号通道是三道契约门的串联，缺一道都表现为「没登录」——但各有不同的症状。** dsh 侧（`deepseek-account-platform` 插件）对账号凭据的校验全在**请求侧**而非登录流程，本工具的占位 grant 方案（远端存代理令牌 + 本机代理换真 token）必须同时过三道门：

- **issuer 门**：`Service.init` 校验占位 grant 的 `issuer === platformOrigin`（patch 后即隧道代理地址），不匹配直接删 record。所以占位凭据的 issuer、patch 的 `platformOrigin`、patch 的 `inferenceOrigin` 三者必须同为 `http://<reverseHost>:<reversePort>`（[src/session/open-pipeline/provision.ts](../src/session/open-pipeline/provision.ts) 与 [src/credential/tunnel-proxy.ts](../src/credential/tunnel-proxy.ts) 的 remotePatches）。
- **inferenceOrigin 门**：`llm-deepseek-account` 适配器每次请求调 `resolveToken(connection.baseURL)`，要求「请求目标 origin === 插件配置的 inferenceOrigin」（默认 `https://api.deepseek.com`）。baseURL 被 patch 指向隧道而不 patch inferenceOrigin 时 origin 不匹配 → resolveToken 返回 undefined → **账号模型从远端模型选择器整组消失**（discoverModels 把 sign-in-required 折叠为空列表）。
- **认证头门**：账号通道与平台路由**只**带 `x-dsh-auth-token` 头（不带 `authorization`/`x-api-key`）。代理的 extractToken 漏认这个头 → 401 → dsh 把「带 x-dsh-auth-token 却收到 401」判定为账号认证被拒 → 删 record、发退出登录事件 → **运行中任务报「已因退出 DeepSeek 登录而停止」**。三种头（`authorization: Bearer`/`x-api-key`/`x-dsh-auth-token`）都必须认。
- 附带两条边界事实：① dsh 的账号 UI（头像 pill/登录对话框）只在官方桌面端渲染器注册（`ui-settings-account` 检测 `dshDesktop` 桥），**web 前端一律不渲染**——远端界面没有登录入口是常态不是故障；② dsh 原生支持「SSH `-L` 转发下在远端直接登录」（`loginOrigin` 接受任意转发回环端口），但那是「真实 token 落远端」的路线，与本工具「凭据不出本机」冲突，隧道代理对登录流程的未认证请求（auth_init 无认证头）一律 401——远端登录就该不可达，账号过期在本机重登再重连（重连会重写占位凭据自动恢复登录态）。

**23b. dsh 0.2.2-rc.2 给账号通道加了第四道门（通知的 harnessOrigin），并暴露了平台路由的路径换算缺陷——两者都表现为「账号信息失效」。** 用户实测：升级到 0.2.2-rc.2 后连远端 Linux，远端界面里的 DeepSeek 账号像是被登出了。逐层核对（源码 + 真实接口）后定位到两处独立问题：

- **通知通道（0.2.2-rc.2 新增，rc.1/0.2.1 均无）**：账号插件把「通知列表/内容/事件」拆到独立 `harnessOrigin`（默认 `https://harness.deepseek.com`，与 `platformOrigin` 分离），web 组合默认挂 `ui-account-notifications`——账号一呈 `credential-stored` 就**立即轮询**通知。本工具只 patch 了 `platformOrigin`/`inferenceOrigin`，于是远端拿占位 grant 直连生产 harness：该接口对无效 token 回 **HTTP 200 + 业务码 40003**（实测 `{"code":40003,"msg":"Authorization Failed (invalid token)"}`），dsh 的 `platformRequest` 把 40003 判为未授权，`getNotifications` 捕获后调 `expireCredential` **删除 grant** → 界面显示已退出登录。修复：`deepseek-account` patch 同时写 `harnessOrigin`（与其余两个 origin 同值，均为隧道），并把通知前缀 `/api/v0/users/notifications` 路由到 `https://harness.deepseek.com`。旧版 dsh 无该字段也不受影响——schemastery 非严格校验会把未知键合并保留而不报错（[src/credential/deepseek-routes.ts](../src/credential/deepseek-routes.ts)）。
- **平台路由的前缀换算缺陷（自 0.2.0 起潜伏）**：上游 URL = `upstreamOrigin + upstreamPath + (请求路径去掉 route.prefix) + query`。平台路由的 `upstreamPath` 曾写成空串，于是 `/auth-api/v0/users/current` 被换算成 `https://platform.deepseek.com/v0/users/current`、`/api/v0/users/get_user_summary` 变成 `/users/get_user_summary`——上游对缺前缀路径回落到 **SPA HTML**（实测），dsh 侧 JSON 信封解析失败，资料/余额面板加载不出来。修复：凡是「远端与上游同路径」的路由，`upstreamPath` 必须与 `prefix` 同值（DeepSeek 原生通道 `/anthropic` 一直是这样写的，平台/通知对齐它）。换算与匹配已抽成纯函数 [proxy-route-match.ts](../src/credential/proxy-route-match.ts) 并由 `tests/unit/proxy-route-match.test.ts` 钉住。

**排查提示**：账号「被登出」先看远端 `DSH_HOME` 的 `.credentials.yaml` 里 `deepseek-account-platform/default` 是否还在——被删=撞了 40003/401 路径（通知或平台/推理请求没用上真实 token）；还在但 UI 报错=路径换算错了（上游回 HTML）。不要靠「重新登录远端」掩盖：占位 grant 每次连接会重写，根因在代理路由。

**23c. dsh 的模型列表请求落 baseURL 的 origin（`/models`），不是 `${baseURL}/models`——代理必须单独给 `/models` 一条路由。** dsh 的 `modelListingURL(baseURL)` 是 `new URL('/models', new URL(baseURL).origin)`（源码核实），baseURL 被 patch 成 `<隧道>/anthropic` 后列表请求落在 `<隧道>/models`；没这条路由时代理回 404，远端日志打印 `[llm-deepseek-account] model listing from .../models failed ... answered HTTP 404; using the bundled catalog`——功能上回落内置目录仍能对话，但模型列表不会跟随账号的真实目录。上游 `https://api.deepseek.com/models` 同时接受 `x-api-key`（API key 通道）与 `x-dsh-auth-token`（账号 grant 通道），实测账号令牌 200 返回完整目录、失效 API key 401，所以路由与 `/anthropic` 同款（按请求头各自替换，不区分通道），见 [provider-routes.ts](../src/credential/provider-routes.ts) 的 `deepseekModelsRoute`。另记一个高频误判：远端报「API 密钥无效」时先分清是哪条通道——代理日志的 `route=DeepSeek` 对 `/anthropic` 下两条通道都成立（同一路径前缀，靠请求头区分），要确认走的是 API key 还是账号：本机 `~/.dsh/.credentials.yaml` 的 `refs.DEEPSEEK_API_KEY` 可能早已失效（上游 401 会给出 `api key ****xxxx is invalid`），而 `records.deepseek-account-platform/default` 的 grant 仍然有效；两者是独立凭据，别把「账号有效」当成「API key 也有效」。

**23d. 供应商配置必须落在**设置文档**（profile 的 `cordis.patch.yml`），写进命令行 `--patch` 覆盖层会让远端模型设置页看不见、改不动。** 现象（dsh 0.2.2-rc.5 实测）：远程 SSH 连上后，远端「设置 → 模型」里自定义供应商（iflytek 等）显示 0 个模型，用户手工添加的模型也不生效。逐层取证（`dsh --dump-config` + 直接调远端 `/api/settings/describe`）：

- dsh 的设置文档**就是** `profiles/<name>/cordis.patch.yml`（`dsh-settings` 的 `configEditor.documentPath` 指它）；GUI 读写的是设置视图的 `user` 层，模型卡片的「继承模型」读 `base` 层（组合基线）。
- 命令行 `--patch` 覆盖层**既不算 base 也不算 user**：它只出现在组合树里（`value`），并且对同一 `id` 是**整块替换**。实测设置视图三层的值是 `user={}`、`base={"providers":{}}`、`value=完整供应商`——所以卡片没有任何可显示的模型；而在 profile 层加一个模型后叠加覆盖层，组合结果里该模型直接消失（整块被覆盖层替换）——这就是「加不上」。
- 修复：供应商条目改写到 profile 的 `cordis.patch.yml`（[profile-writer.ts](../src/provision/profile-writer.ts) 的 `syncProviderProfileEntry` + [provider-routes.ts](../src/credential/provider-routes.ts) 的 `mergeProfileProviderPatch`），会话 `--patch` 只留标量通道（`llm-deepseek` / `deepseek-account`）。合并必须走 yaml 的 `parseDocument`（保注释/锚点/顺序，`parse`+`stringify` 会把用户批注与条目顺序清掉），只替换 `llm-pi-ai` 一条。
- 三条安全契约（都踩过或差点踩）：① 读取失败与文件不存在必须分开判定——`cat ... 2>/dev/null || true` 会把权限/IO 错误当成「新文档」，用只含 `llm-pi-ai` 的内容覆盖掉用户全部设置；② 写入必须「同目录临时文件 + rename」——SFTP/printf 都是先截断再写，中途失败会留下半截设置文档；③ 内容已等价时跳过写入，否则每次连接/重连都触发远端 dsh 配置重组合与设置页刷新。
- 已知取舍：profile 是**机器级**共享（一份设置给该主机所有会话），所以同主机并发多会话时，后连接者的隧道端点会覆盖前者；远端 GUI 里新增的 provider/model 会在下次连接时被本机配置覆盖（本工具定位是「把本机配置镜像到远端」）。另：会话关闭后 profile 里的 `baseURL` 仍指向已关闭的反向端口，原生 `dsh` 在该主机上直接跑会看到不可达的供应商端点——需要时重连一次即可刷新。

**24. 高级选项的持久化语义从 per-host 改为全局「上一次输入」，密码绝不落盘；三弹窗共写一份存储必须用部分更新。** 0.9.0 的设计拍板与依据：

- **全局单条取代 per-host**（`~/.dsh/remote-advanced.json`，取代 `remote-host-env.json` 的按主机索引）：用户诉求是「换主机沿用同一份」，per-host 索引反而要求逐主机重配。代价是丢了按主机隔离——但 env/代理这类注入项本就是用户级偏好，与主机绑定的收益撑不起维护成本。旧文件**不读不迁不删**（留置由用户处置）。
- **连接密码与跳板机密码一律不落盘**：密码只随 /connect 请求存在于进程内存（ConnectRequest → ResolvedHost.password → 传输层认证），界面掩码输入、连接尝试后清引用、日志只打「密码：有」。跳板条目的持久化子集只有 target+identityFile（私钥路径不是秘密本体）；advanced-store 写侧对带 password 的条目**显式拒绝**（程序性错误要在 400 暴露，静默剔除会掩盖 bug），读侧先剥再验（手工编辑塞进文件的密码丢弃但保留条目）。
- **部分更新是必须的，不是优化**：三弹窗（env/proxy/jump）共写一份单条存储，POST 若按「缺省=清除」语义，任一弹窗保存都会清掉另两个弹窗的字段（实现期真实踩到，env 弹窗保存即清空代理）。改为路由层合并：缺省字段沿用当前存储值，显式空值（`env:{}` / `proxy:''` / `jumpHosts:[]`）才是清除。
- **跳板机分流唯一落点在 `session/transport/factory.ts` 的 `planJumpHosts`**：config 别名主机 → config 的 ProxyJump（面板只读 + 提示改 config）；user@host 直连 → 面板条目链（`resolveJumpChain` 逐条 resolveHost 递归展平，条目级 identityFile/password 只落到该条目的链尾）。连接日志（connect-summary）也调它做只读展示，两个消费面共享同一份规则不漂移。
- **连接日志的渲染纪律**收口在纯函数 [connect-summary.ts](../src/plugin/connect-summary.ts)（可单测）：env 只打键名、代理 userinfo 打码、跳板机只打 `user@host:port` 与认证途径（私钥/密码/交互）、私钥覆盖只打有无——双落到面板日志缓冲与宿主进程日志。

## dsh 插件形态

**12. dsh 插件形态的硬约束（全部实测踩过，改 src/plugin*/ 前必读）。**

- **宿主产物必须是 ESM**（`lib/index.js`，esbuild `format: 'esm'`）。CJS 产物 `require()` ESM-only 的 `@deepseek-ai/dsh-tools` 会直接崩（Node 24 `ERR_INTERNAL_ASSERTION`）；peer 裸导入只有走 ESM 解析链才能命中 profile 的安装闭包供给位（`$DSH_HOME/profiles/node_modules`，cordis 单实例的命脉——0.1.6 是物理回退链接，0.1.7 起改为内存拦截层，位置与语义不变）。ssh2 的惰性 `require('net')` 用 createRequire banner 化解（`HOST_BANNER` 还补了 `__filename/__dirname`——ssh2 的 crypto.js 用 `__dirname` 定位资源，缺了初始化就崩）。
- **entry id 与插件名统一 `dsh-remote-explorer`，locale 命名空间 `dshRemoteExplorer`，全局面板 id `remote-sessions`**（main 槽 key 与 sidebar.panellist id 同值，branded `MainPanelId` 需断言）；cordis.patch.yml 的 entry id 不能叫 `dsh-remote`（第三方 flymysql 插件占用，同 profile 共存会被 loader 拒绝）。浏览器半的 `__ModuleLoader__.load({ id })` **必须等于包名**（graph 行以包名为键），由 build 脚本从 package.json 注入，别手写。
- **命令名必须匹配 `/^[a-z][a-z0-9_-]*$/`**——非法字符（尤其点号）会让整个 dsh 启动失败；**defineTool 的每个显式 `type:'object'` 节点必须写 `additionalProperties`**——缺失是 authorError，宿主启动即崩。这两条 `scripts/check-plugin.ts` 有静态护栏，发布前必跑。
- **面板路由只走 `connection.fetch.register` 的 `/api/dsh-remote-explorer/*` 已鉴权通道**，绝不注册裸 webServer 路由（无鉴权，宿主配 0.0.0.0 时会话元数据+写操作直接暴露）。冒烟判读：不带凭据 curl ping 得 **401** = 正常，404 = 插件没挂上，200 = 绕过了鉴权（安全回归）。
- **Config 必须用 schemastery**（zod 会被 loader 拒绝），3.18 无 enum/optional API——全字段给 default。**Config 里永远不加 password 字段**（随 patch 层落盘 = 明文写磁盘）；面板密码走 POST body → 进程内存 fixed 模式，agent 工具永不接受密码。
- 可选服务（commands/connection）一律 `ctx.get()` 或 `ctx.inject([...])` 反应式获取，绝不属性直取；一切注册走 `ctx.effect()` 返回清理函数。**dispose 语义**：宿主退出默认 `close({ stopRemote: true })`（用户拍板，对齐 CLI Ctrl-C），`keepRemoteOnDispose` 可保留。
- dev 沙箱（`scripts/dev-plugin.ts`）：Windows 上 pnpm 对 `file:` 依赖是**硬链接拷贝**（同 inode）——同步脚本按「同 inode 跳过」处理，别改成无脑 rm+cp（rm 会顺着链接删、cp 会因 src=dest 抛错）；组合脚本 URL 从 HTML 提取后要把 `&amp;` 还原成 `&`；带令牌首访首页是 **303 + set-cookie**（令牌换 Cookie），node fetch 要 `redirect:'manual'` 手动接力。
- **桌面壳（DeepSeek Harness Electron，反编译 app.asar 核实）是单 OS 窗口，网页拿不到"开新 OS 窗口"通道**：主窗口 `setWindowOpenHandler` 把一切 http/https 弹窗转 `shell.openExternal`，`will-navigate` 只放行 `dsh-app:` 协议与同 origin http——所以面板里的会话 URL 在桌面端既不能弹窗也不能当前窗口导航，两条路都落到外部浏览器。应用内承载远程页面的唯一合法通道是 **browser lease 桥**：preload 在应用文档暴露 `window.dshDesktop.browser`（`acquire(workspace)`/`release(lease)`/`onOpenRequested`），webview 必须以 `about:blank#<lease>` 创建并带 acquire 返回的 partition（主进程 `will-attach-webview` 校验，失败即 prevent），**首次 dom-ready 后才能 `loadURL`**，关闭必 `release`。整套封装在 [src/plugin-client/desktop-bridge.ts](../src/plugin-client/desktop-bridge.ts) + [src/plugin-client/remote-window.tsx](../src/plugin-client/remote-window.tsx)。浮层是 **body 级 vanilla DOM（最高 z-index）**而非 slot 内 React：浏览器半 bundle 只 external `react`、没有 react-dom（用不了 createPortal），且主窗口标题栏按钮（收起侧边栏/应用/编辑）渲染在比 `shell.overlay`（z-20）更高的层叠上下文，slot 内盖不住。**不叠加自建顶栏**：远端 web 界面铺满整窗（web 形态本就不渲染「应用/编辑」标题栏，那是桌面壳特性），返回/关闭/停止走远端 handoff pill——桌面端 managerUrl 传假意图 origin `OVERLAY_INTENT_ORIGIN`，于是「返回」的 `window.open` 被桌面壳 deny 并经 `onOpenRequested` 转发给浮层、「关闭/停止」的 `location.href` 被浮层监听 webview `will-navigate` 截获，handoff 零改动且不再只读。**webview 绝不能用 display:none 创建/attach**：guest view 隐藏时量不到真实尺寸、之后显示也不重新布局（实测只渲染顶部一条、下面全白）；加载态用不透明状态层盖在 webview 之上。环境判别 `isDesktopShell()`（网页形态无 preload 恒 false）；桌面路径**只能在真实桌面端验证**，dev-plugin 沙箱是网页形态测不到。

## 远端窗口交接与插件仓库

**14. 远端窗口交接组件（handoff）是会话级合成包，按标记幂等安装。** 0.4.0 的「远端不装插件」红线经用户拍板解除——前提是每个会话的远端 dsh 跑在独立 `DSH_HOME`（`sessions/<id>/`），与远端他人的 `~/.dsh` 零交集。引导期把合成包 `dsh-remote-handoff`（宿主半 + 浏览器半 + 空 patch，产物经 define 内联进宿主半 bundle，单文件分发形态运行期没有相邻 lib/）写进会话 profile 的 node_modules 并登记 `dsh.profile.bundles`；远端已有包目录则一条 `test -f` 跳过。老会话补装时若远端进程仍存活复用，菜单要等下一次远端重启才出现（迟到但不缺席，降级期间远端页面零感知）。通道是三段鉴权链：远端页面 → 同源 `/api/dsh-remote-handoff/*`（远端 dsh Cookie 栅栏）→ 反向隧道 `127.0.0.1:<反向端口>/manage/*`（代理令牌闸门，与 LLM 路由同纪律）→ 本机监督器闭包。manage 响应只含状态/日志/元信息，不含凭据。**「关闭/停止并返回」必须是 navigate-then-act**：断开会立刻杀死经隧道服务的远端页面，所以远端菜单先同标签导航回管理页（带 `#handoff-disconnect=` / `#handoff-stop=` intent hash），由管理页加载后确认执行——VS Code「Close Remote Connection 后窗口重载回本地」的拓扑等价物。窗口形态对环境分流：桌面端单按钮开**整窗浮动桌面**（见第 12 条的桌面壳约束）；浏览器端对齐 VS Code 双入口——面板「在当前标签页连接」（就绪后 3 秒倒计时同标签切入，可取消）与「在新标签页连接」（弹窗拦截不允许无手势开标签，会话行按钮接管）。CLI 形态没有管理页，meta 的 managerUrl 缺省，远端菜单自动降级只读（桌面端同理不传）。

**15. 远端插件仓库是用户级（host × 远程 OS 用户），对标 VS Code `~/.vscode-server/extensions/`。** store 在 `base/plugins/`（pnpm 真目录 + manifest 唯一真源，[plugin-store.ts](../src/provision/plugin-store.ts)）；**会话 profile 的 node_modules 是指向 store 的整体 symlink**——会话零包副本；profile 里同时写 `.npmrc` 把 `virtual-store-dir` 钉到 store 的 `.pnpm`（不钉则远端窗口原生 UI 在 profile 目录跑 pnpm 报 `ERR_PNPM_UNEXPECTED_VIRTUAL_STORE`，实测踩过）。peer 裸导入靠 store 内三条回退链接闭环（`@deepseek-ai/` 整目录、`cpu-features`、`nan` → dsh 安装树，走 Node 原生祖先链物理解析——插件 real path 在 store，不经 dsh 的解析干预；0.1.7 起 dsh 在 `$DSH_HOME/profiles/node_modules` 的物理回退链接已改为内存拦截层，对本布局零影响，也不删外部链接——`.dsh-module-fallback` 清理只认 0.1.5 遗留目录）；**不要改成按包 symlink 或 per-session 拷贝**（peer 父 walk 与占盘都退化）。生效语义（Reload 语义，不自动重启远端）：store 写操作后本机活会话立即合并 manifest（dsh hmr 热加载/卸载 bundle 层），其他用户的活会话下次连接同步；hmr 不可用的老远端 dsh 回退为重连/重启生效。manifest 合并是**双向自愈**（[plugin-store.ts](../src/provision/plugin-store.ts) `syncSessionManifest`）：deps 从 store nm 扫描收编；**bundles 从「会话 manifest 里、store nm 中真实存在」的项收编进 store**——远端原生 UI 启用插件只写会话 bundles，不收编则下次 sync 用 store bundles 整体覆盖会话时会把它关掉、面板列表也显示未启用；收编只增不删（handoff/TEMPLATE 不在扫描集内，不会误删）。并发：pnpm 对同目录自带锁 + 引导临界区另有 flock（[install-lock.ts](../src/provision/install-lock.ts)）。引导期给远端装 pin 版 pnpm（[pnpm-installer.ts](../src/provision/pnpm-installer.ts)，pin 10 系——11 系对未决策的 allowBuilds 致命报错而远端无人交互决策；此为历史事实，策略已更新：pin 11.7.0 对齐 dsh + 主版本 10/11/12 兼容复用，11 系前提由引导在 profile 的 pnpm-workspace.yaml 幂等补齐——见第 17 条），远端窗口自己的 Settings 插件 UI 由此完全可用——**它与远端终端的 `dsh plugin` 是插件管理的全部入口**。本地面板曾有一个「远端插件」区（经会话既有 SSH 通道本地编排 store 内的 pnpm add/remove 与 manifest 改写），已删除：连接成功后浏览器就切到远端 dsh 界面，本地管理页不在用户视野内，那个区实际上没人看得见；留着它等于多维护一条远端写路径。别再加回来——要管插件就在远端那边管。handoff 合成包也在 store（用户级，所有会话共享）。多用户：不同远程 OS 账号 = 完全隔离；**同远端账号 = 共享会话根与 store**（同 (host,目录) 即同会话、会话互见、凭据代理先到者——共享是预期行为，文档建议每人独立远程账号）。破坏性操作按 owner 指纹 scope（[owner-fingerprint.ts](../src/util/owner-fingerprint.ts)，会话启动写 `.runtime/owner`，`DSH_OWNER_TAG` 可覆盖供测试）：`kill --all`/`clean` 默认只动自己指纹 + 死会话，`--include-others` 恢复旧全量行为；**store 永不被 clean 触碰**（用户级数据）。tmp 目录名含本机主机名段（异机 pid 可撞）。

**15b. manifest 自愈的「收编」只能认真插件——`nodeLinker: hoisted` 下把顶层包名当插件会把整棵传递依赖树写进 deps。** 历史实现在 `syncHostProfileManifest` 里扫描 `profiles/<platform>/node_modules` 顶层，把未声明的包一律补成 `"*"`。profile 用 hoisted 布局后所有传递依赖都摊在顶层，于是 161 个非插件包（`@standard-schema/spec`、`@codemirror/*`、`@antfu/install-pkg` …）被收编成直接依赖：dshmarket 的「已安装插件」列表直接读 manifest dependencies，用户看到一堆假插件；在列表里卸载其中任何一个会拆掉真插件的传递依赖；`"*"` 还会让这些包在后续 `pnpm update` 时漂移越界。现在的判据是包自己的 `dsh` 元数据（用一点内联 node 脚本解析 package.json，**不能用 grep**：`dsh` 字段可能跨行，grep 误判会把真插件当污染删掉——profile 模板初始 `dependencies: {}`、dsh 插件管理只写插件包，所以“非插件直接依赖”本身就是异常状态）：真插件按 `^<已装版本>` 收编；**非插件直接依赖一律删除**——无论 spec 是 `"*"` 还是后来被 dshmarket 的 update 改写成具体版本（实测同一批污染会以 `@lydell/node-pty: 1.2.0-beta.15`、`undici: ^8.11.2` 这类形态残留）。不接管的条目继续排除：`@deepseek-ai/*`（回退链接）、`cpu-features`、`nan`、handoff 合成包。**改 manifest 必须同时收敛 `pnpm-lock.yaml`**（同一函数里跑 `pnpm install --lockfile-only --no-frozen-lockfile`，pnpm 经调用方 `transportIo` 的 `pathPrefix` 找到）：manifest 与锁文件的 specifier 对不上时，dsh 插件管理的 `--frozen-lockfile` 修复路径会直接拒绝（dshmarket #808 记录过这个状态）。因此收敛失败要回滚 manifest（先读原始文本）、宁可下次连接重试，也不能留下不一致。另两条安全线：manifest 解析失败/扫描失败（缺 `ALL` 分段或非零退出）一律放弃本次自愈——空扫描结果会让「回收」把所有依赖删光；整个自愈用 try/catch 兜底，异常降级为 debug/warn，绝不让会话打不开。

**16. pnpm 11 构建审批门撞上 dsh CLI 的半提交重试坑（本地装插件三连环，0.1.7-rc.1/rc.2 同行为）。** 第 15 条只挡了**远端**（pin pnpm 10），本地侧同坑在 0.1.7-rc.2 冒烟时炸出来：① `dsh plugin add`（对 pnpm 的原样转发）在 pnpm 11.7 下对未决策构建脚本**退出 1**（`ERR_PNPM_IGNORED_BUILDS`），本包依赖树自带三个（ssh2、cpu-features、经 tsx 的 esbuild）——与安装源无关，README 旧注解「无 prepare 即免配置」只覆盖了**本包自身**脚本，盖不住**依赖**的；插件运行期不需要它们的构建产物（lib/ 预构建、ssh2 纯 JS 回落），决策一律 `false`。② dsh CLI 的 add 失败路径**不回滚 profile package.json**——pnpm 退出 1 前已把依赖写进 manifest，而激活进 `dsh.profile.bundles` 的 reconcile 只在成功路径跑；直接重试时 dsh 按「before 已有该依赖」判旧跳过激活，**重试退出 0 但插件根本没进组合**（宿主半路由带 Cookie 404、引导图缺行）。Web UI 的 installBundle 有 spec 名兜底没有此坑，CLI 没有——[dev-plugin.ts](../scripts/dev-plugin.ts) 的解法：审批（占位值→false）+ 撤掉半提交依赖 + 重试，即官方 Web UI approve-and-retry 的 CLI 等价物。③ 探针盲区：**无凭据 401 不是注册证据**——/api 鉴权门对未注册路由同样 401（实测），带会话 Cookie 的 200 才是；组合脚本 URL 在首页里是**文档相对形式（无前导斜杠）**且分多批，验证要取**含本包**的那条 URL。0.1.7-rc.2 兼容性结论一并记录：`llm-deepseek` 拆包（entry id 不变、指向 dsh-llm-deepseek-api-key，Config 继承 baseURL + apiKeyEnv 默认 DEEPSEEK_API_KEY，解析顺序 credentials 服务优先且 credentials-local 是「继承环境 > 凭据库」）——baseURL patch + 远端 env 令牌注入的凭据闭环原样成立，无需改代码。

## agent 能力（技能）

**22. agent 能力根指向远端账号真实的 `~/.agents`，不隔离进本工具根（对前两代做法的最终修订）。** 演进：`sessions/<id>/agents`（会话级隔离，代价是「换个工作目录就要重装技能」）→ `base/.agents`（机器级共享，但仍是本工具私有根）→ **`~/.agents`（当前，dsh 默认值）**。最后一步的判据是三处实测：

- dsh 只有两个用户级全局根：`$DSH_HOME` 与 `$DSH_AGENTS_HOME`。`dsh-agent-instructions` 从 `<agentsHome>/AGENTS.md` 读全局指令、`dsh-skill-filesystem` 从 `<agentsHome>/skills` 读 `user-agents` 根（rank 500）。把根钉在私有目录 = 用户 `~/.agents` 里已有的技能和全局规则在远端会话里**全部不可见**（用户机器实测：5 个技能 + 一段全局 AGENTS.md 规则都没生效，会话落盘数据里搜不到那段规则）。
- 反过来，远端窗口里装的技能落进私有根，同一台机器上的原生 dsh 又看不到——双向割裂。
- 旧版 `clean` 会把私有根整个删掉，而那里面是用户装过的技能。

共享边界 = 远端账号：同账号的原生 dsh、本工具会话、会话根、凭据代理本就共享；「不读同一账号下别人的 skills」这点收益只对**多人共用一个账号**成立，而文档已建议每人独立远程账号——共享账号下互相可见与直接在那台机器跑 dsh 一致。项目级 `.dsh/skills`（100）与 `.agents/skills`（200）仍随仓库走、优先级更高，不受影响。

配套（改相关代码时别破坏）：

- **启动前预建 `<agentsHome>/skills`**（[remote-process.ts](../src/session/remote-process.ts)）：skill-filesystem 对**不存在**的根只能用 `fs.watchFile` 逐个路径段轮询等它出现，预建好则 Chokidar 直接附加，装完技能当即进入下一次目录。
- **旧版私有根一次性迁移**（[agents-migrate.ts](../src/provision/agents-migrate.ts)）：首连把 `<base>/.agents` 的技能与 `AGENTS.md` 并入 `~/.agents`，**同名冲突不迁移**（保留新版、旧副本原地不动），**不搬 `.skill-lock.json`**（第三方安装器的版本化元数据，dsh 发现只看目录，本工具不伪造来源/hash）；幂等，失败降级为阶段跳过。写入经 [agents-lock.ts](../src/provision/agents-lock.ts) 的 flock（`base/tmp/agents.lock`）串行化；锁文件留在本工具根内，不写进用户 `~/.agents`。
- **`clean` 不处置任何 agent 目录**（[clean.ts](../src/cli/commands/clean.ts)）：`~/.agents` 是用户数据；旧 `base/.agents` 里可能还有未迁移的同名冲突项，删掉等于擅自处置没迁走的部分。
- **不要用 symlink 把 `~/.agents` 接进 base**：`resolveDshHome` 不解析软链而 `canonicalizeWatchPath` 取 realpath，两者可能对不上（表现为「装完技能要重开会话才可见」）；直接指真实路径。

**仍然不自动迁移更早的 `sessions/<id>/agents/`（旧决策不变）。** 那是上一代会话级技能副本、无人维护；用户否决过迁移（搬过来是一批陈旧副本，不如重装）。需要就手工 `mv`，否则随 `clean` 清理死会话目录消失。与本次 `base/.agents` 迁移的区别：后者是本工具旧版的**机器级私有根**，里面是用户经远端窗口实际装的技能，值得自动并入。

保留键 `DSH_AGENTS_HOME` 仍然禁止用户配置：被改走会让会话看不到账号里已装的技能，还会把新技能装到下次就找不到的地方。

## 构建产物与离线分发

**25. `lib/` 产物与构建机的 ssh2 原生件状态耦合（PR #2 审查实测踩过）。** `.node: 'empty'` loader 只在 esbuild **能解析到** `sshcrypto.node` 时才产出空桩模块（`require_sshcrypto() {}`）；构建机没跑过 allowBuilds（`node_modules/.pnpm/ssh2*/.../sshcrypto.node` 不存在）时，esbuild 把这个相对 require 留成运行时 `__require("./crypto/build/Release/sshcrypto.node")`。两种形态运行期等价（后者解析失败抛错 → ssh2 的 try/catch 回落纯 JS），但提交进版本库的 `lib/index.js` 会因此随构建环境漂移，diff 里混入环境噪声。**规范**：提交 lib 前确保 `pnpm install` 后原生件已构建（allowBuilds 生效）；复核方法是在干净环境重建后 `git diff -- lib` 应为零。

**26. 测试的平台边界必须显式声明，不能靠「碰巧都能跑」。** `tests/unit/` 名义上是纯函数套件（CLAUDE.md 的标准命令在任意平台都该绿），但离线迁移回归（`offline-transfer.test.ts`）需要真实 `/bin/sh` + `flock` + POSIX 路径（`createRemotePaths` 拒绝 `C:\` 盘符），链接攻击用例需要 symlink 特权（Windows 无开发者模式报 EPERM）。不守卫的后果是标准命令在 Windows 常年 3 红，信号被稀释。**规范**：POSIX-only 用例用 `test(name, { skip: process.platform === 'win32' ? '原因' : false })`；symlink 用例先做能力探测（`symlinkSync` 探针）再决定 skip。

**27. 「现有 Node + 内网 npm 源」不能复用系统 Node 的安装 prefix。** 远端已有 Node/npm 时，直接 `npm install -g` 会写系统 prefix；企业环境通常无权限，也会污染系统 Node。existing 模式在 `base/existing/` 下建私有 bin（node/npm 符号链接）与私有 npm prefix，pnpm 落在这里；dsh 仍装 `base/node_modules/`。同时 npm 源必须是唯一入口——内网模式禁止回退公网、禁止调用 Node 镜像测速；`DSH_REMOTE_OFFLINE=1` 是硬开关，不能与 existing 同时放行。registry URL 禁止 userinfo/query/hash，因为它会进入日志与远端 `.npmrc`。参考实现：[intranet-runtime.ts](../src/provision/intranet-runtime.ts)。

**28. DeepSeek API key 和账号 token 必须按认证类型隔离。** `llm-deepseek` 可自定义 baseURL/apiKeyEnv；`llm-deepseek-account` 的账号 token 只能发往固定官方推理、平台与通知路由，不能复用自定义网关路由。模型发现使用 origin + `/models`，所以仅改 baseURL 路径不足以隔离：代理按认证类型选择独立路由表，混合认证直接拒绝。远端始终只收到默认变量名下的占位令牌，真实 key 由本机路由的 apiKeyEnv 解析，缺失时不回退其它 key。远端配置只镜像 DSH `catalogModel` schema 内的模型字段（id/name/description/contextWindow/maxTokens/inputModalities/imagePixelBudget/imageMaxBytes/systemPromptUpdate/toolUpdate）与 reasoningEffort，headers、明文 key 和未知扩展不得原样落盘；缺 id 或非对象的条目直接丢弃（替换成 `{}` 会让远端配置校验失败）。白名单必须对照 DSH 源码的 schema 维护，不能照搬 pi-ai 的字段名；增加字段时必须审查其是否可携带认证材料。
