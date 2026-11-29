export interface ClientGuideTable {
  headers: string[];
  rows: string[][];
}

export interface ClientGuideCodeBlock {
  label: string;
  code: string;
}

export interface ClientGuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: ClientGuideTable;
  codeBlock?: ClientGuideCodeBlock;
}

export interface ClientFaqItem {
  q: string;
  a: string;
}

export interface ClientDeepGuide {
  directAnswer: string;
  sections: ClientGuideSection[];
  extraFaq: ClientFaqItem[];
}

export const CLIENT_DEEP_GUIDES: Record<string, ClientDeepGuide> = {
  'clash-verge-rev': {
    directAnswer:
      '**Clash Verge Rev** 是当前 [Windows](/clients/windows/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/) 桌面端综合平衡性最高的 **Mihomo（Clash.Meta）** 开源图形客户端：基于 Tauri 构建，内存占用远低于老旧 Electron 方案，同时完整提供订阅覆写（Merge / Script）、DNS 策略微调与系统服务级 TUN 虚拟网卡接管。如果你习惯多机场订阅切换、需要给不走系统代理的桌面软件（如终端、Steam 客户端、游戏启动器）分流，Clash Verge Rev 是桌面首选；但如果你的核心诉求是手机与电脑共用同一套极简界面，或者只使用原生 `sing-box` JSON 订阅，则更适合看 FlClash、Hiddify 或 v2rayN。安全底线：**仅从 `clash-verge-rev/clash-verge-rev` 官方 GitHub Releases 下载**，且 Clash Verge Rev 本身不含节点线路，也不等同于[专用游戏加速器](/accelerators/game-accelerator-vs-vpn/)。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '内核架构与定位差异：为何成为桌面端 Mihomo 首选',
        paragraphs: [
          'Clash Verge Rev 承接了原 Clash Verge 的前端交互脉络，由社区持续维护并全面转向 **Mihomo（原 Clash.Meta）** 内核。底层 UI 采用 Rust + WebView 的 Tauri 框架，常驻托盘时内存开销通常控制在几十 MB 级别，相比传统 Electron 套壳客户端在低配轻薄本或长时间游戏挂机场景下对 CPU 与内存抢占更克制。',
          '它的核心工程价值不在“能连上节点”，而在于**非侵入式配置覆写（Profiles Override）**与**系统服务分离架构**。当你导入第三方机场下发的标准 Clash YAML 订阅后，每次远端更新都会覆盖原始文件；通过 Clash Verge Rev 的全局扩展配置（Merge）或 JavaScript 脚本扩展，你可以在不破坏机场定时拉取的前提下，稳定叠加自定义规则集、修正 `dns.fake-ip-filter` 放行列表，或强行锁定特定域名的出口策略组。',
          '与同平台主流工具相比，选型应严格围绕“订阅格式”与“桌面深度控制需求”做取舍，而不是盲目跟风安装多个客户端造成端口冲突。你可以结合[自研客户端与第三方订阅对比](/compare/proprietary-client-vs-third-party-subscription/)进一步厘清订阅体系边界。'
        ],
        table: {
          headers: ['对比维度', 'Clash Verge Rev', 'v2rayN', 'FlClash', 'Clash Nyanpasu'],
          rows: [
            ['核心引擎', 'Mihomo（支持稳定版/Alpha 切换）', '多内核（Xray / sing-box / Mihomo）', 'Mihomo（内置打包）', '多内核（Mihomo / Clash RS 等）'],
            ['UI 与技术栈', 'Tauri（轻量原生 WebView）', '.NET / Avalonia（偏向工程列表）', 'Flutter（桌面与安卓一致）', 'Tauri（强调链式增强与主题）'],
            ['配置覆写能力', '**强**（可视化 Merge + JS Script）', '以自定义路由规则集与分流模板为主', '轻量覆写，适合开箱即用', '**很强**（Chain 链式脚本合并）'],
            ['TUN 权限机制', 'Windows 独立 Service Mode 服务', '支持管理员提权或内置提权', '内置虚拟网卡开关，流程精简', '支持服务模式，需核对内核匹配'],
            ['最适合人群', '日常主力与精细分流的桌面用户', '多协议自建节点与批量测速玩家', 'Win/Mac/Android 统一界面用户', '喜欢深度自定义配置合并脚本的用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方安全下载与三平台 CPU 架构核验清单',
        paragraphs: [
          '搜索“Clash Verge 下载”时，搜索引擎前排常混杂伪装成“中文官网”的镜像站或捆绑木马的第三方压缩包。**唯一可信分发源是 GitHub 仓库 `clash-verge-rev/clash-verge-rev` 的 Releases 页面**。下载后建议比对发布页提供的 SHA256 校验值，确认安装包未被篡改。',
          '三大桌面平台的 CPU 架构与运行依赖差异极大，选错安装包轻则无法启动，重则提示“文件已损坏”或反复报 WebView 缺失。请严格对照下表核验系统环境：'
        ],
        bullets: [
          '**Windows（x64 vs arm64）**：绝大多数 Intel/AMD 台式机与笔记本选择 `x64-setup.exe`；Surface Pro X / Snapdragon X Elite 等 ARM 笔记本选 `arm64-setup.exe`。若提示缺少 WebView2，需先安装微软官方 Edge WebView2 Runtime。',
          '**macOS（Apple Silicon vs Intel）**：M1/M2/M3/M4 芯片务必下载 `aarch64.dmg`；旧款 Intel Mac 下载 `x64.dmg`。首次打开若遭系统 Gatekeeper 拦截，在「系统设置 → 隐私与安全性」放行，或在终端确认来源后移除隔离属性，切勿盲目关闭全系统 SIP。',
          '**Linux（DEB / RPM / AppImage）**：Ubuntu/Debian 优先 `.deb`，Fedora/openSUSE 选 `.rpm`，Arch 系可通过社区规范包或 `.AppImage` 运行。注意无桌面环境的纯命令行服务器不适合装 Clash Verge Rev，应改用 [v2rayA](/clients/linux/)。',
          '**安全红线**：不要在网盘或陌生 Telegram 频道下载所谓“内置永久免费节点整合版”，这类改包极易内置恶意根证书或劫持本地混合端口流量。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入、规则覆写与 TUN 服务模式实操',
        paragraphs: [
          '完成安装后，首先进入「设置 → Clash 内核」确认当前运行状态为绿色且内核为 `Mihomo`（推荐正式版，除非服务商明确要求新特性再切 Alpha）。默认混合监听端口一般为 `7897`（早期教程常见 `7890`），在「设置 → 系统代理」可查看实际端口。详细分步排错亦可延伸阅读[Clash Verge Rev 安装与 TUN 配置专题](/guides/clash-verge-rev-setup-and-tun-guide/)。',
          '在「订阅 / Profiles」顶部粘贴服务商提供的 Clash YAML 订阅链接点击导入。若拉取失败，优先检查是否误开了旧代理客户端、本机系统时间是否偏移，或尝试在右键编辑该订阅的设置中打开「使用系统代理更新」/ 更换 User-Agent。导入成功后务必在「代理 / Proxies」顶部切换为 **规则（Rule）** 模式，避免全局（Global）导致国内网站与银行 App 绕路减速。',
          '当你需要让不遵循系统代理环境变量的程序（如 WSL2、Git SSH、Discord 语音、游戏平台更新）走分流时，才需要开启 **TUN 模式**。Windows 下直接拨动 TUN 开关通常会提示权限不足，必须先在「设置 → 服务模式（Service Mode）」点击安装并重启内核，随后再开启 TUN。为防止开启 TUN 后国内局域网、联机大厅或 STUN 探测异常，推荐在全局扩展覆写（Merge）中加入常用直连与 Fake-IP 豁免项：'
        ],
        codeBlock: {
          label: 'Clash Verge Rev 全局扩展配置（Merge YAML）防断网参考片段',
          code: [
            'dns:',
            '  enable: true',
            '  enhanced-mode: fake-ip',
            '  fake-ip-range: 198.18.0.1/16',
            '  fake-ip-filter:',
            '    - "+.lan"',
            '    - "+.local"',
            '    - "time.*.com"',
            '    - "ntp.*.com"',
            '    - "+.stun.*.*"',
            '    - "xbox.*.microsoft.com"',
            '    - "localhost.ptlogin2.qq.com"',
            'tun:',
            '  enable: true',
            '  stack: mixed',
            '  auto-route: true',
            '  auto-detect-interface: true',
            '  strict-route: false'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '生效验证与高频故障排查速查表',
        paragraphs: [
          '配置完毕后，不要只看节点右侧的延迟数字就判定可用。正确验证顺序应为：**先测国内直连网站（确认规则命中 `DIRECT` 且不绕路）→ 再测海外目标网站（确认日志面板「连接 / Connections」显示命中预期策略组）→ 最后在「日志 / Logs」观察是否存在大量 DNS 超时或 TLS 握手报错**。若遇到订阅全空或节点全部超时，请对照[节点全超时与订阅拉取失败排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 解析异常处理](/troubleshooting/dns-error/)逐项定位。',
          '对于联机玩家要特别强调：**单通道冲突铁律**。开启商业游戏加速器（如 UU、雷神等）时，必须先关闭 Clash Verge Rev 的 TUN 模式，否则两个虚拟网卡驱动会抢夺 Windows 路由表默认出口，引发游戏高丢包、反作弊拦截甚至全机断网。'
        ],
        table: {
          headers: ['典型故障现象', '高频根因定位', '标准化修复动作'],
          rows: [
            ['开启 TUN 后网页能开，但公司内网或 NAS 失联', '`strict-route` 过严或局域网域名被 Fake-IP 接管', '将 `strict-route` 设为 `false`，把内网后缀与 `+.lan` 加入 `fake-ip-filter` 并放行私网 CIDR 直连'],
            ['软件启动报错“端口被占用”或内核无法拉起', '残留旧版 Clash 进程、Hyper-V 保留端口或安全软件隔离内核', '在设置中更换混合端口（如改为 `17897`），并在杀毒软件中将 Mihomo 核心目录加入白名单'],
            ['所有 VLESS / Trojan 节点全红超时，手机同网络却正常', 'Windows 系统时间偏差超过 60 秒或订阅机场域名被污染', '在系统时间设置执行「立即同步」，确认时区准确后再重新拉取订阅'],
            ['关闭软件后浏览器全网无法访问', '异常退出未清理 Windows 系统代理残留值', '进入「Windows 设置 → 网络和 Internet → 代理」手动关闭“使用代理服务器”开关'],
            ['开启 TUN 玩竞技网游 NAT 严格或掉线', '通用代理线路缺少 UDP FullCone 且虚拟网卡与反作弊/游戏加速器冲突', '竞技游戏请关闭 TUN，改用专用合规加速器；仅将商店下载或网页流量留在系统代理']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Clash Verge Rev 的「系统代理」和「TUN 模式」日常该开哪一个？',
        a: '90% 的日常网页浏览、浏览器插件与常规办公只需开启「系统代理」，对本地网络侵入最小且不干扰网游；仅当终端 CLI、独立桌面客户端或 UWP 应用无视系统代理设置时，再按需开启「TUN 模式」。'
      },
      {
        q: 'Windows 安装 Service Mode 服务失败或一直转圈怎么办？',
        a: '通常由旧版本残留服务、第三方杀毒软件拦截系统服务注册，或非管理员权限引起。先完全退出客户端，以管理员身份重新运行并在设置中执行「卸载服务 → 重启电脑 → 重新安装服务」，同时检查 Defender 隔离记录。'
      },
      {
        q: '为什么在 Clash Verge Rev 里导入 V2Ray 通用订阅会提示格式错误？',
        a: 'Clash Verge Rev 底层为 Mihomo 内核，原生只解析标准 Clash YAML 配置。如果服务商只给了 Base64 通用节点链接，需向服务商后台索取专用 Clash 订阅地址，或改用支持多格式自动识别的 Karing、Hiddify 或 v2rayN。'
      },
      {
        q: '升级 Clash Verge Rev 新版本会丢失我已导入的订阅和覆写脚本吗？',
        a: '正常覆盖安装不会清空用户配置目录，但大版本跨内核升级前仍强烈建议点击设置中的「导出备份（WebDAV 或本地 ZIP）」留存配置副本，防止旧语法字段被新版内核废弃后无法快速回滚。'
      }
    ]
  },

  v2rayn: {
    directAnswer:
      '**v2rayN** 是由 2dust 长期维护的经典开源桌面多核心代理客户端，原生支持在 **Xray-core、sing-box 与 Mihomo** 等内核之间灵活切换，覆盖 [Windows](/clients/windows/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/)（新版已基于 Avalonia 实现跨平台）。如果你手头有自建 VLESS-Reality 节点、多协议单节点分享链接，或需要批量真连接测速与精细路由调试，v2rayN 几乎无可替代；但如果你只用标准 Clash YAML 订阅并偏爱可视化策略组卡片，Clash Verge Rev 或 FlClash 会更省心。**务必仅从 `2dust/v2rayN` 官方 GitHub Releases 下载完整包**，拒绝第三方魔改整合版。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '多内核调度架构与桌面端定位取舍',
        paragraphs: [
          '与绑定单一内核的 Clash 系图形壳不同，v2rayN 本质上是一个**面向多内核的桌面调度台**。用户可以在同一个界面内管理不同协议的服务器节点：VLESS-Reality、VMess、Trojan 默认由 `Xray-core` 承载，Hysteria2、TUIC 与部分 TUN 场景则可按配置自动调用 `sing-box` 内核，甚至兼容导入自定义配置调用 `Mihomo`。',
          '这种架构让 v2rayN 在新协议适配速度上始终处于第一梯队。每当上游 Xray-core 修复 TLS 指纹特征或发布新传输层参数时，技术用户无需等待漫长的 UI 重构，只需在客户端内更新对应核心二进制文件即可第一时间启用。同时，v2rayN 内置的**批量真连接延迟测试（Real Ping）与并发下载测速**，使其成为筛选多线路池中低抖动节点的实用工具。',
          '不过，v2rayN 的列表式界面偏工程化，初次接触的新手容易在“路由规则集（Routing）”、“系统代理状态（清除/自动配置/不改变）”与“核心类型选择”之间混淆。对比同平台常见工具如下：'
        ],
        table: {
          headers: ['对比维度', 'v2rayN', 'Clash Verge Rev', 'Hiddify', 'Karing'],
          rows: [
            ['内核灵活度', '**极高**（Xray / sing-box 等独立切换）', '单一 Mihomo 内核', '单一 sing-box 内核', '单一 sing-box 内核'],
            ['节点导入形态', '单节点链接、Base64 订阅、自定义配置全支持', '以标准 Clash YAML 订阅为主', '自动识别多种订阅链接', '支持 Clash/V2Ray/sing-box 混合导入'],
            ['路由配置方式', '内置绕过大陆/全局/自定义路由规则编辑器', '依赖订阅策略组与 YAML Merge', '按 Region 预设一键分流', '内置规则集 + 图形化分流管理'],
            ['批量测速与排障', '**强**（支持单选/多选真连接与速度测试）', '支持分组 URL-Test 延迟检测', '以自动选点为主', '支持分流测速与连接日志'],
            ['学习曲线', '中等偏技术，需理解代理模式与核心概念', '中等，熟悉策略组后直观', '低，开箱即用', '低至中等']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方发行包区别（含 Core vs 精简包）与系统运行环境核验',
        paragraphs: [
          '在 `2dust/v2rayN` 官方 GitHub Releases 页面，新手最常踩的坑是下错压缩包变体。v2rayN 针对 Windows 与跨平台提供了“带全部核心的完整包”和“不含核心的纯壳包”，如果误下纯壳包，启动后会提示找不到 `xray.exe` 或 `sing-box.exe` 而无法连接。',
          '各平台下载与部署核验要点如下，请逐项核对：'
        ],
        bullets: [
          '**Windows 选包原则**：普通 64 位电脑直接下载 `v2rayN-windows-64-With-Core.zip`（含 Xray/sing-box 核心及常规依赖）或 `v2rayN-windows-64-SelfContained.zip`（自带 .NET 运行时，免额外装框架）。ARM64 设备选 `arm64` 对应包。',
          '**解压路径规范**：v2rayN 为绿色便携架构，**切忌解压到 `C:\\Program Files\\` 受保护目录或含中文空格/特殊符号的嵌套路径**，否则保存 `guiConfigs` 配置与更新 GeoIP/GeoSite 数据文件时会触发权限拒绝；建议直接解压到 `D:\\Tools\\v2rayN\\`。',
          '**macOS 与 Linux 跨平台版**：新版 v2rayN 提供 `v2rayN-macos-arm64.dmg`（Apple Silicon）、`v2rayN-macos-64.dmg`（Intel）以及 Linux `.deb`/`.AppImage`。下载前务必核对芯片架构。',
          '**拒绝来路不明的整合包**：部分教程站点会二次打包所谓“已内置节点绿色版”，可能暗藏木马或替换伪造核心；永远以 `github.com/2dust/v2rayN` 为唯一来源。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅分组、绕过大陆路由与 TUN 模式正确配置流程',
        paragraphs: [
          '启动 v2rayN 后，先不要急着点连接，按“导入 → 分流 → 代理模式”三步完成初始化。更完整的电脑与安卓端协同操作，可同步参阅[v2rayN 与 v2rayNG 订阅与分流实战指南](/guides/v2rayn-and-v2rayng-subscription-guide/)。',
          '第一步导入节点：如果你拿到的是服务商订阅链接，点击顶部「订阅分组 → 订阅分组设置 → 添加」，填入备注与 URL 后保存，再点击「订阅分组 → 更新全部订阅（不通过代理）」。如果只有单条 `vless://` 或 `hy2://` 分享链接，直接复制后在主界面按 `Ctrl+V` 即可导入。',
          '第二步设定路由与本地端口：点击底部状态栏或「设置 → 路由设置」，优先启用 **V4 绕过大陆（Bypass mainland）** 规则集，并定期在「检查更新」中同步 `geoip.dat` 与 `geosite.dat`，避免国内域名识别滞后。随后在底部状态栏将「系统代理」设为 **自动配置系统代理**（图标变红或显示生效状态）。',
          '第三步按需开启 TUN：v2rayN 的 TUN 模式由内置 `sing-box` 接管，开启前必须在 Windows 中以**管理员身份运行 v2rayN**，并在「设置 → Tun 模式设置」核对接口栈与 MTU。如需排查国内直连规则，可参考以下路由直连自定义片段：'
        ],
        codeBlock: {
          label: 'v2rayN 自定义路由直连补充规则示例（路由规则编辑器）',
          code: [
            '# 强制直连（outboundTag: direct）补充域名与网段',
            'domain:',
            '  geosite:cn',
            '  geosite:private',
            '  domain:ntp.aliyun.com',
            'ip:',
            '  geoip:cn',
            '  geoip:private',
            '  192.168.0.0/16',
            '  10.0.0.0/8'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '真连接检测与高频故障排障对照表',
        paragraphs: [
          'v2rayN 中常见的“有延迟数字但网页打不开”，多半是因为用户只跑了 `Tcping` 而非 **测试服务器真连接延迟（Ctrl+R）**。`Tcping` 只能证明服务器端口可达，无法验证 UUID、Reality 公钥、时间同步或 TLS 握手是否合法；排障时必须以 `Real Ping` 结果与底部信息栏的实时日志为准。',
          '若出现批量节点全红超时，可联合检查[节点全超时与空订阅排障手册](/troubleshooting/all-nodes-timeout-and-empty-subscription/)；若仅网页打不开而 IP 能通，请检查[DNS 解析故障排查](/troubleshooting/dns-error/)。同样提醒：玩竞技网游使用专业加速器时，请将 v2rayN 切回「清除系统代理」并关闭 TUN，避免双虚拟网卡冲突。'
        ],
        table: {
          headers: ['故障表现', '核心成因', '解决步骤'],
          rows: [
            ['双击无反应或启动瞬间闪退', '缺少对应版本 .NET 桌面运行时，或解压目录缺少写入权限', '改用官方 `SelfContained` 完整包，或安装对应版本 .NET Desktop Runtime，并移至非系统盘英文目录'],
            ['日志提示 `failed to find core`', '下载了不含 Core 的精简版或核心被杀毒软件误删', '重新下载 `With-Core` 完整包，并将 v2rayN 文件夹加入 Windows Defender 排除项'],
            ['真连接返回 `-1ms`，同节点手机端正常', '本机系统时间偏差、订阅中某节点使用了旧核心不支持的新协议', '校准系统时钟；点击「检查更新 → 检查更新 Xray/sing-box」升级内核版本'],
            ['勾选「开启 Tun」后立刻报错或全机断网', '未以管理员身份启动，或与游戏加速器 / Hyper-V 虚拟网卡冲突', '右键“以管理员身份运行”，关闭其他 VPN/加速器，并在 Tun 设置中检查路由排除项'],
            ['国内网站打开缓慢、视频加载卡顿', '路由误选「全局（Global）」或本地 `geosite` 数据库过旧', '将路由切回「绕过大陆」，并执行一次 Geo 文件更新后重启核心']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'v2rayN 导入 Clash 订阅链接后节点全部空白怎么办？',
        a: '传统 Clash YAML 订阅不是 v2rayN 的原生节点列表格式。你可以先在服务商后台复制通用（V2Ray / Base64）订阅链接，或者在 v2rayN 订阅设置中确认是否需要通过兼容核心解析，避免直接把含复杂策略组的 Clash 配置当作普通节点订阅导入。'
      },
      {
        q: 'v2rayN 里的「自动配置系统代理」和「不改变系统代理」有什么区别？',
        a: '「自动配置系统代理」会自动修改 Windows/macOS 系统代理指向本地混合端口（默认常见 `10808`），浏览器开箱即用；「不改变系统代理」仅在本地开启 SOCKS5/HTTP 监听端口，适合配合 SwitchyOmega 等浏览器插件或单软件手动指定代理端口。'
      },
      {
        q: '为什么开启 v2rayN 的绕过大陆后，部分海外网站仍然打不开？',
        a: '常见原因有两点：一是浏览器开启了自带 DoH（安全 DNS）导致域名解析结果绕过客户端分流判断；二是节点的出站 DNS 解析异常。可尝试关闭浏览器自带加密 DNS，并在 v2rayN 的 DNS 设置中切换远程解析服务器测试。'
      },
      {
        q: 'v2rayN 可以和 Clash Verge Rev 装在同一台电脑上吗？',
        a: '可以安装在同一台电脑作为备用，但**严禁同时开启两者的系统代理或 TUN 模式**，且建议错开本地监听端口（例如 v2rayN 用 `10808`，Clash Verge Rev 用 `7897`），切换使用时务必先彻底退出另一个客户端。'
      }
    ]
  },

  flclash: {
    directAnswer:
      '**FlClash** 是基于 Flutter 与 **Mihomo（Clash.Meta）** 内核构建的新一代开源跨平台客户端，一套极简现代 UI 同时覆盖 [Windows](/clients/windows/)、[Android](/clients/android/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/)。如果你最看重“电脑和安卓手机操作习惯完全一致、导入 Clash 订阅就能直接用、界面清爽少折腾”，FlClash 是极高性价比的选择；但如果你依赖复杂的 JavaScript 覆写脚本或需要极深度的桌面内核调试，仍建议桌面主力用 Clash Verge Rev。下载时务必认准 `chen08209/FlClash` 官方 Releases，并仔细核对各平台 CPU 架构后缀。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'Flutter 跨端统一架构与同内核客户端对比',
        paragraphs: [
          '在 Clash 生态向 Mihomo 演进后，很多同时使用 Windows 笔记本和 Android 手机的用户面临一个痛点：桌面端用 Clash Verge Rev，手机端用 Clash Meta for Android，两套界面逻辑、菜单命名和导入步骤完全割裂。FlClash 正是为解决这一割裂而生——它采用 Flutter 渲染统一界面，底层直接集成 Mihomo 内核，让桌面端和移动端拥有高度一致的仪表盘、配置页、代理策略组卡片与流量统计视图。',
          '因为省去了冗杂的脚本编辑器和实验性开关，FlClash 在日常启动速度、节点切换流畅度以及移动端自适应布局上表现出色，非常适合不愿研究 YAML 语法、只需稳定使用机场标准 Clash 订阅的跨设备用户。但在高阶覆写和企业级排障维度，它与兄弟项目的定位差异非常清晰：'
        ],
        table: {
          headers: ['对比维度', 'FlClash', 'Clash Verge Rev', 'Clash Meta for Android', 'Clash Mi'],
          rows: [
            ['覆盖平台', 'Win / Android / macOS / Linux', 'Win / macOS / Linux（无安卓）', '仅 Android', 'Win / Android / iOS / macOS / Linux'],
            ['底层内核', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）'],
            ['UI 一致性', '**极高**（Material 风格四端统一）', '桌面端精致，无移动端对应', '传统原生安卓卡片布局', '五端统一，偏简洁工具风'],
            ['配置覆写深度', '支持基础覆写与预设微调', '**最强**（Merge + JS 脚本扩展）', '基础覆写，手机编辑不便', '中等，强调标准配置即开即用'],
            ['核心推荐场景', '电脑+安卓主力、低门槛日用', '桌面重度规则定制与多机场管理', '老 Clash for Android 习惯延续', '需要兼顾 iPhone 的纯 Clash 用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '四平台安装包命名规律与官方源核验指南',
        paragraphs: [
          'FlClash 单次版本发布往往同时挂载十余个安装文件，涵盖四种操作系统与多种 CPU 架构。新手在 `chen08209/FlClash` 的 GitHub Releases 列表中最容易选错版本，导致安卓提示“应用未安装”或 macOS 无法打开。',
          '下载前请按以下架构清单精准匹配，切勿从国内第三方应用市场或搬运网盘下载未知重打包 APK/EXE：'
        ],
        bullets: [
          '**Android 手机/平板**：2019 年之后的主流安卓设备统一选 `arm64-v8a.apk`；老旧 32 位安卓设备才选 `armeabi-v7a.apk`；若完全不清楚芯片型号，可下载体积稍大的通用包（universal）。',
          '**Windows 桌面端**：常规 Intel/AMD 处理器选 `windows-amd64-setup.exe`（安装版）或 `windows-amd64.zip`（便携压缩包）；ARM 架构 Windows 本选 `windows-arm64`。',
          '**macOS 电脑**：M 系列芯片（Apple Silicon）选 `macos-arm64.dmg`；老款 Intel Mac 选 `macos-amd64.dmg`。安装后拖入 Applications 文件夹即可。',
          '**Linux 桌面端**：Debian/Ubuntu 选 `.deb`，Fedora/RHEL 选 `.rpm`，跨发行版免安装选 `.AppImage`（赋予 `chmod +x` 权限后运行）。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅同步、规则模式与桌面 TUN / 安卓分应用代理实操',
        paragraphs: [
          '导入配置非常直接：打开左侧（手机端在底部）的「配置 / Profiles」，点击右下角 `+` 号，选择「URL 导入」粘贴服务商提供的 Clash 订阅链接，保存后点击卡片将其设为当前激活配置。你可以点击配置项右侧菜单设定自动更新间隔（如每 24 小时），避免节点 IP 变更后手动反复刷新。',
          '切记在「代理 / Proxies」页面确认顶部或仪表盘上的模式处于 **Rule（规则）**，而非 Global（全局）或 Direct（直连）。在策略组列表中，建议先点击测速图标对延迟进行排序，再选择延迟稳定且丢包率低的地区节点。',
          '针对不同端的高级接管需求，FlClash 提供了对应能力：Windows/macOS 端可在仪表盘按需开启「系统代理」，遇到终端或游戏启动器不走代理时再打开「TUN 模式」（Windows 需授予管理员/服务权限）；Android 端则应在「工具 → 访问控制（Access Control）」中开启**分应用代理**，把国产银行、外卖导航以及国服手游加入绕过名单，大幅减少误代理与验证码风控。'
        ],
        codeBlock: {
          label: 'FlClash 适配检查：确保导入的 Clash 订阅包含正确分流与直连段',
          code: [
            '# 验证标准 Mihomo 订阅关键字段是否完整',
            'mode: rule',
            'ipv6: false',
            'mixed-port: 7890',
            'dns:',
            '  enable: true',
            '  enhanced-mode: fake-ip',
            '  default-nameserver: [223.5.5.5, 119.29.29.29]',
            'rules:',
            '  - GEOIP,LAN,DIRECT',
            '  - GEOIP,CN,DIRECT',
            '  - MATCH,PROXY'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '多端运行验证与常见问题速查',
        paragraphs: [
          '启动连接后，可在 FlClash 首页仪表盘直接观察实时上下行速率曲线与连接数变化。如果打开海外网页时速率始终为 `0 B/s`，说明流量未进入 FlClash 接管链路（桌面端多为未开启系统代理/TUN，安卓端多为 VPN 权限被系统收回或与其他加速器冲突）。',
          '遇到全节点无法连接或订阅拉取报错，可结合[节点全超时排查指南](/troubleshooting/all-nodes-timeout-and-empty-subscription/)排查上游订阅状态；如果是手游玩家，请务必留意[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)，不要指望开启 FlClash 的全局模式来替代专线手游加速器降低跨国竞技延迟。'
        ],
        table: {
          headers: ['端侧与现象', '常见诱因', '针对性处理方案'],
          rows: [
            ['Android 息屏几分钟后断连', '国产定制系统（MIUI/ColorOS/OriginOS 等）强杀后台进程', '关闭 FlClash 电池优化、允许自启动与后台高耗电，并在多任务视图中加锁固定'],
            ['Windows 开启 TUN 无效或报错', '未以管理员权限运行或缺少虚拟网卡权限', '退出后右键以管理员身份启动 FlClash，并确认未同时运行其他 VPN 或游戏加速器'],
            ['导入订阅提示解析失败', '粘贴了非 Clash 格式的纯 Base64 链接，或配置含已废弃旧字段', '前往服务商后台复制“Clash / Mihomo 专用订阅”，若拉取受阻可先检查本机网络与时间'],
            ['macOS 升级后提示“已损坏无法打开”', '下载了错误的芯片架构包，或未通过系统 Gatekeeper 校验', '核对 M 芯片选 `arm64` / Intel 选 `amd64`，并在系统隐私与安全性中核准官方 Releases 安装包'],
            ['部分国产 App 提示网络异常', '开启了全局代理或未将该 App 排除出 VPN 隧道', '确保模式为 Rule，并在安卓访问控制白名单/黑名单中排除对应国内应用']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'FlClash 支持在 iPhone / iPad 上安装吗？',
        a: '目前 FlClash 主力覆盖 Windows、Android、macOS 与 Linux 四端，不主打 iOS。如果你需要苹果手机端且沿用 Clash YAML 订阅，建议在 iOS 上搭配 Clash Mi、Stash 或 Shadowrocket 使用。'
      },
      {
        q: 'FlClash 和 Clash Verge Rev 的配置文件可以互相通用吗？',
        a: '订阅链接本身完全通用，因为两者底层均运行 Mihomo（Clash.Meta）内核；但客户端各自的界面偏好设置与扩展覆写脚本格式不互通，切换客户端时重新导入服务商订阅 URL 即可。'
      },
      {
        q: '为什么在 FlClash 中开启 WebDAV 同步配置后，手机和电脑节点还是不一样？',
        a: 'WebDAV 主要用于备份和恢复配置快照，不会像云盘实时热同步那样每秒推送变更。修改完订阅或覆写后，需在源设备手动执行一次备份，再到目标设备点击恢复并更新订阅。'
      },
      {
        q: 'FlClash 耗电高吗，安卓上长期挂后台需要注意什么？',
        a: 'Flutter 界面退到后台后基本不消耗 GPU，后台开销主要来自 Mihomo 内核的并发连接与 DNS 查询。建议关闭不必要的健康检查高频轮询，并将不需代理的国产视频/社交软件通过访问控制排除，可明显降低手机发热与耗电。'
      }
    ]
  },

  'clash-nyanpasu': {
    directAnswer:
      '**Clash Nyanpasu** 是主打**多内核切换与链式配置增强（Profiles Chain）**的开源桌面端 Clash 图形客户端，支持 [Windows](/clients/windows/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/)。如果你习惯同时维护多份订阅、需要用 JavaScript / Lua / YAML 合并链对不同机场配置做精细化加工，或者想在同一客户端里自由切换 Mihomo、Clash Premium 兼容形态或 Clash RS 内核，Clash Nyanpasu 能提供极高的自由度；但若你是刚接触代理的新手，只求稳定省心，优先选择 Clash Verge Rev 或 FlClash 会少踩很多版本与语法坑。**务必密切关注 `libnyanpasu/clash-nyanpasu` 官方 Releases 的发布节奏与迁移说明。**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '多内核框架与链式配置合并的独特价值',
        paragraphs: [
          'Clash Nyanpasu 同样诞生于 Tauri 桌面生态，但在架构演进上走出了与 Clash Verge Rev 明显不同的技术路线：它不只是单内核外壳，而是将**内核管理解耦**，允许用户在客户端内分别拉取、切换不同分支的核心二进制文件（包括 Mihomo 正式版/Alpha 以及 Rust 编写的 Clash RS 等实验或演进方向），并围绕配置处理构建了模块化的 **Chain（处理链）** 体系。',
          '对于手头握有多个跨境服务商订阅、同时还自建了几台落地 VPS 的进阶玩家，手动修改原始 YAML 既容易在刷新订阅时丢失，又难以复用公共分流规则。Clash Nyanpasu 允许你把“公共 DNS 模板”、“AI/流媒体分流规则集”、“自定义落地链式代理脚本”拆分成独立组件，像流水线一样按顺序挂接到单份或全部订阅上。',
          '当然，更高的可定制性意味着更严格的配置语法要求。与桌面端另外三款热门客户端的取舍对照如下：'
        ],
        table: {
          headers: ['对比维度', 'Clash Nyanpasu', 'Clash Verge Rev', 'v2rayN', 'FlClash'],
          rows: [
            ['内核架构', '多内核可切换（Mihomo / Clash RS 等）', '专注 Mihomo 深耕', '多核心（Xray / sing-box / Mihomo）', '内置 Mihomo'],
            ['配置加工机制', '**模块化 Chain 链式 Merge / Script**', '全局与单订阅 Merge / Script', '独立路由规则编辑器', '轻量化基础覆写'],
            ['版本演进节奏', '特性迭代激进，需留意 Releases 破坏性变更', '节奏稳健，社区文档最全', '长期稳健，更新频繁', '四端同步迭代，偏简洁稳定'],
            ['新手容错率', '偏低（混用内核语法易报错）', '高', '中等', '很高'],
            ['目标用户画像', '熟悉 YAML/JS、爱折腾配置流水线的极客', '绝大多数桌面端 Clash 主力用户', '多协议自建与测速技术玩家', '跨桌面与安卓的极简用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方渠道核验、内核切换红线与三平台安装要点',
        paragraphs: [
          '请严格通过 **`github.com/libnyanpasu/clash-nyanpasu` 的 Releases 页面**下载安装包。由于该项目同时提供稳定版（Stable）和预发布版（Pre-release / Nightly），非测试人员切勿盲目下载带 `alpha` 或 `nightly` 标签的构建，以免遇到 UI 崩溃或服务模式协议变动。',
          '不同操作系统安装与内核部署的核验重点如下：'
        ],
        bullets: [
          '**Windows 架构选择**：主流 PC 下载 `x64-setup.exe`（或便携包）；若使用系统服务模式（Service Mode）驱动 TUN，建议选用标准安装版，避免便携目录权限不完整导致服务注册失败。',
          '**macOS 芯片区分**：Apple Silicon 选 `aarch64.dmg`，Intel Mac 选 `x64.dmg`。首次启动若遇系统安全提示，按官方仓库说明核验后授权。',
          '**Linux 发行包**：对应选择 `.deb`、`.rpm` 或 `.AppImage`。在 Wayland 桌面环境下如出现界面渲染白屏，可尝试通过环境变量切换渲染参数或改用官方最新稳定版。',
          '**切忌混用不兼容内核语法**：切换至不同内核（如从 Mihomo 切向 Clash RS）前，必须确认当前订阅与 Chain 脚本中不包含目标内核不支持的字段（例如特定 `dialer-proxy`、`sniffer` 或 `geox-url` 扩展参数），否则内核会直接拒绝启动。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '配置链（Chain）实战：订阅导入、规则覆写与 TUN 接管',
        paragraphs: [
          '完成安装后，第一步进入「设置 → Clash 核心」确认已选定 **Mihomo（Clash.Meta）** 并显示有效版本号；如果初次运行未自带目标内核，可在当前网络允许条件下点击在线拉取，或手动将官方 Mihomo 二进制文件放入指定内核目录。',
          '第二步进入「配置 / Profiles」导入机场的标准 Clash YAML 订阅。导入完成后，建议新建一个专门的 Merge 链节点，用于统一接管本地 DNS 策略、关闭潜在冲突的 IPv6 解析或补充局域网直连规则，然后把该 Merge 节点绑定到对应订阅上。这样做的好处是即使你以后更换服务商，整套分流与防漏配置仍可一键复用。',
          '第三步根据使用场景启用系统代理或 TUN 模式。与所有桌面 Mihomo 客户端一致，Windows 开启 TUN 必须先在设置中安装并启动系统服务，避免每回弹出 UAC 提权框。下面是一个安全且兼容 Mihomo 内核的 Chain Merge 覆写示例：'
        ],
        codeBlock: {
          label: 'Clash Nyanpasu Chain Merge 配置增强示例（兼容 Mihomo）',
          code: [
            '# 挂载到指定订阅的 Merge 规则，保留机场原有节点与策略组',
            'prepend-rules:',
            '  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve',
            '  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve',
            '  - DOMAIN-SUFFIX,local,DIRECT',
            'dns:',
            '  enable: true',
            '  ipv6: false',
            '  enhanced-mode: fake-ip',
            '  fake-ip-filter:',
            '    - "*.lan"',
            '    - "time.*.com"',
            '    - "ntp.*.com"'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '运行状态校验与脚本报错排查速查表',
        paragraphs: [
          '使用链式覆写最大的排障利器是查看**合并后的最终运行时配置（Runtime Config）**。当节点导入正常但启动核心失败时，不要盯着原始订阅反复刷新，直接打开运行配置预览和核心日志，90% 的问题都会精确指向某一行 YAML 缩进错误或废弃关键字。',
          '常规连通性异常可进一步对照[节点全超时排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)与[DNS 解析错误排查](/troubleshooting/dns-error/)；同时牢记桌面网络边界：开启专业网游加速器前务必关闭 Nyanpasu 的 TUN 模式，防止路由冲突影响游戏联机（详见[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['异常症状', '常见根因', '精准修复办法'],
          rows: [
            ['导入老旧机场订阅直接报错无法启动', '早期 Clash 原版字段（如旧式 `redir-host` 或非法 cipher）与新版 Mihomo 不兼容', '在服务商后台切换“Clash Meta / Mihomo 专用订阅”，或用 Merge 脚本覆写不兼容字段'],
            ['启用 Chain 脚本后所有节点消失', 'JavaScript 覆写脚本未正确返回 `config` 对象或误覆盖 `proxies` 数组', '先暂时解绑自定义脚本验证原订阅可用性，再逐步检查脚本返回值与缩进'],
            ['切换内核后 TUN 开关灰色或无法开启', '当前所选内核版本未编译 TUN 支持，或 Windows 服务模式版本不匹配', '切回 Mihomo 稳定版内核，并在设置中重装对应版本的 Service Mode 服务'],
            ['客户端更新后出现白屏或配置无法读取', '大版本升级引发本地旧配置结构变更或 WebView 缓存异常', '先备份配置目录，清理应用缓存或按官方 Releases 迁移公告回滚至上一稳定版'],
            ['连接显示正常但终端 CLI 不走代理', '仅启用了系统代理，终端未读取环境变量且未开启 TUN', '在终端手动导出代理端口变量，或直接安装服务模式并开启 TUN 虚拟网卡']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Clash Nyanpasu 和 Clash Verge Rev 都是 Tauri 开发的，核心差异在哪？',
        a: '两者同源演化但侧重点不同：Clash Verge Rev 聚焦 Mihomo 单一内核的极致稳定、主流教程覆盖率最高；Clash Nyanpasu 主打多内核切换与 Chain 链式脚本合并架构，适合喜欢折腾多内核与自定义配置管线的进阶玩家。'
      },
      {
        q: '在 Clash Nyanpasu 里应该选 Mihomo 还是 Clash RS 内核？',
        a: '绝大多数用户请无脑选择 **Mihomo（Clash.Meta）正式版**，因为市面 95% 以上的机场订阅（含 VLESS、Hysteria2、TUIC 与现代规则集）均以 Mihomo 为基准；Clash RS 仅适合熟悉其当前协议支持范围的测试玩家。'
      },
      {
        q: '为什么我在脚本里改了配置，点保存后似乎没有生效？',
        a: '新建完 Chain 脚本或 Merge 文件后，必须在目标订阅卡片上明确将其**关联挂载**（或设为全局 Chain），并点击一次“重新加载配置 / 重启核心”，变更才会写入最终运行时 YAML。'
      },
      {
        q: '如果 Clash Nyanpasu 某个版本更新间隔变长，迁移到其他客户端麻烦吗？',
        a: '完全不麻烦。只要保留好原始服务商订阅链接与自定义直连规则片段，随时可以无缝导入 Clash Verge Rev 或 FlClash，核心分流体验几乎零迁移成本。'
      }
    ]
  },

  hiddify: {
    directAnswer:
      '**Hiddify（Hiddify App）** 是基于 **sing-box** 内核打造的全平台开源免费客户端，一口气打通 [Windows](/clients/windows/)、[Android](/clients/android/)、[iOS](/clients/ios/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/) 五大系统。Hiddify 最大的亮点在于**自动识别多种订阅格式 + 一键区域分流（Region）+ 自动延迟选点**，非常适合手里有多台不同系统设备、不想折腾规则文件的新手用户。需要注意两点边界：第一，Hiddify iOS 端在不同地区 App Store 的上架状态可能波动，需实时核实；第二，Hiddify 的精细手工分流自由度不如 Clash Verge Rev 或 Shadowrocket，深度玩家会觉得可调参数偏少。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'sing-box 全栈引擎与“零配置”设计定位',
        paragraphs: [
          'Hiddify 底层直接驱动现代高性能通用代理平台 **sing-box**，原生覆盖 VLESS、VLESS-Reality、VMess、Trojan、Shadowsocks、Hysteria2、TUIC、WireGuard 等几乎全部主流与新一代协议。与传统需要用户自己分辨“机场给的是 Clash 链接还是 V2Ray 链接”的客户端不同，Hiddify 内置了多格式订阅解析器，能够将常见订阅自动转译为 `sing-box` 内部配置并接管路由。',
          '在交互理念上，Hiddify 刻意弱化了复杂的策略组嵌套，用首页一颗巨大的连接开关搭配**自动选择最低延迟节点（Auto）**和全局「配置选项 → 区域（Region）」分流预设，把新手的上手步骤压到了三步以内。但这种高度封装也带来取舍：当你需要给某个特定域名单独指定冷门地区节点，或编写复杂自定义覆写时，它不如专业 Clash 系或 iOS 老牌工具灵活。'
        ],
        table: {
          headers: ['对比维度', 'Hiddify', 'Karing', 'sing-box 官方客户端', 'Clash Verge Rev'],
          rows: [
            ['底层核心', 'sing-box', 'sing-box', 'sing-box 官方上游', 'Mihomo（Clash.Meta）'],
            ['支持平台', '**五大平台全覆盖**', '**五大平台全覆盖**', 'Android/iOS/macOS/Linux', '仅桌面三端'],
            ['订阅兼容能力', '自动兼容多种主流订阅格式', '**极强**（支持多订阅合并去重）', '仅认原生 sing-box JSON', '仅认标准 Clash YAML'],
            ['分流设置门槛', '**极低**（选对 Region 即可）', '低（内置可视化分流规则）', '高（需手写或定制 JSON）', '中等（依赖 YAML 规则组）'],
            ['最适合人群', '跨五端新手、不想学复杂配置的用户', '多订阅合并与稳定跨端管理用户', '自建且维护标准 JSON 的极客', '桌面端精细规则分流主力']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '五大系统官方获取渠道与安全核实要点',
        paragraphs: [
          '由于 Hiddify 知名度高，应用商店和搜索引擎里存在仿冒同名壳应用。桌面端与安卓端请认准 **`github.com/hiddify/hiddify-app` 官方 GitHub Releases**，移动端商店安装时务必核对开发者名称与更新记录。',
          '各平台下载核验清单如下：'
        ],
        bullets: [
          '**Windows**：在 GitHub Releases 下载 `Hiddify-Windows-Setup-x64.exe`（安装版）或便携 ZIP 包；注意首次开启 VPN/TUN 模式时需授予管理员权限以安装 Wintun 虚拟网卡驱动。',
          '**Android**：优先从 GitHub Releases 下载 `Hiddify-Android-universal.apk` 或匹配 `arm64-v8a` 架构的版本，也可通过官方页面指向的 Google Play / F-Droid 核验链接获取。',
          '**iOS / iPadOS**：需使用非国区 App Store 账号搜索核验官方上架页面；**切勿为了省事在系统 iCloud 登录陌生共享 Apple ID**，以免设备被远程锁定。若所在区暂时下架或不可见，可转向 [iOS 客户端栏目](/clients/ios/)核查 Karing、Clash Mi 或 Shadowrocket。',
          '**macOS 与 Linux**：macOS 核对 `Hiddify-MacOS.dmg`（通用或对应芯片版本）；Linux 对应选用 `.AppImage`、`.deb` 或 `.rpm` 包。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入、Region 区域分流与服务模式选择实操',
        paragraphs: [
          '很多新手安装 Hiddify 后第一反应是“连上后怎么国内网站全变慢了”，九成原因都是**漏掉了最关键的一步：设置区域（Region）**。Hiddify 面向全球用户开发，默认往往不启用中国大陆直连分流，导致所有国产 App 和国内网站都绕道海外节点。',
          '标准化初始化流程只需四步：第一，点击首页「+ 新的配置文件」，选择「从剪贴板添加」导入你的服务商订阅链接；第二，立刻进入左侧菜单「配置选项（Config Options）→ 区域（Region）」，将其切换为 **中国（zh / China）**，系统会自动加载国内域名与 IP 绕过规则；第三，按设备形态选择「服务模式（Service Mode）」——桌面端日常网页浏览推荐 **系统代理（System Proxy）**，仅在需要全局软件或命令行接管时切到 **VPN 模式（TUN）**；第四，回到首页点击连接，并在「代理（Proxies）」页确认是否保留自动选点或手动锁定特定地区节点。',
          '如果你需要针对局域网或特定内网做补充放行，或者用 Hiddify 验证远程 sing-box 规则选项，可核对以下关键配置项：'
        ],
        codeBlock: {
          label: 'Hiddify 关键配置选项核对清单（Config Options）',
          code: [
            '# 建议中国大陆日常上网用户的标准参数组合',
            'Region (区域):            China (cn)   # 必须开启，确保国内流量直连',
            'Service Mode (桌面端):    System Proxy # 避免无故接管网游，需全接管再切 VPN',
            'Strict Route:             Off          # 防止内网 NAS / 局域网打印机断连',
            'Bypass LAN:               On           # 放行 192.168.x.x / 10.x.x.x 私网段',
            'Enable FakeDNS / DNS:     按网络环境开启，遇游戏 STUN 异常可关闭验证',
            'Auto Connect / URL Test:  https://www.gstatic.com/generate_204'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '连通性核验与高频故障排查表',
        paragraphs: [
          '连接建立后，点击主页下方的“点击测试延迟”按钮，若返回绿色毫秒数（如 `180ms`），说明至少一条出站链路握手成功。接着分别打开国内测速页与海外目标网页，核对国内请求是否直出、海外请求是否走预期出口。',
          '若导入订阅直接失败或全部节点超时，可参考[订阅拉取失败与节点全超时排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)；若仅部分 App 或网页域名打不开，请结合[DNS 故障排查指南](/troubleshooting/dns-error/)检查 Hiddify 的远程/直连 DNS 配置。同样提醒：**玩竞技游戏切勿用 Hiddify 的 VPN 模式硬扛**，详见[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)。'
        ],
        table: {
          headers: ['故障现象', '根因分析', '修复方案'],
          rows: [
            ['连接后微信、淘宝、B站等国内应用变慢或定位偏移', '未将「配置选项 → 区域（Region）」设为中国（cn）', '进入配置选项将 Region 改为 China，断开并重新连接即可生效'],
            ['Windows 开启 VPN（TUN）模式提示失败', '未获取管理员权限，或 Wintun 驱动与现有安全软件/游戏加速器冲突', '关闭其他 VPN 与加速器，右键以管理员身份启动 Hiddify 后再切回 VPN 模式'],
            ['导入含复杂策略组的 Clash 订阅后部分自定义规则丢失', '自动转译为 sing-box 时仅保留核心节点与基础分流，忽略部分 Clash 专有脚本', '如需严格保留原 Clash 策略组，桌面改用 Clash Verge Rev，iOS 改用 Stash 或 Clash Mi'],
            ['点击测试延迟始终显示超时或 `0ms`', '订阅过期、本机时间偏差，或服务商节点协议参数与当前内核版本不兼容', '同步系统时间、手动更新订阅，并在代理页逐个切换不同地区的节点做对照测试'],
            ['Android 锁屏后连接自动断开', '手机系统后台省电策略杀死 Hiddify 进程', '在系统电池设置中设为“无限制”，开启允许后台运行并锁定多任务卡片']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Hiddify 里的「自动选择（Auto）」和手动选节点哪个更好？',
        a: '日常轻度浏览可以直接用 Auto 自动选低延迟节点；但如果你在登录固定地区账号、访问对出口 IP 变动敏感的金融或流媒体服务，强烈建议手动固定单一国家/地区节点，避免自动切点触发风控验证。'
      },
      {
        q: 'Hiddify 和 Karing 都是基于 sing-box 的五端客户端，该怎么选？',
        a: '两者底层引擎一致。Hiddify 更偏向极简开箱、自动选点和完全开源免费；Karing 则在**多订阅合并管理、分流规则细粒度自定义以及 iOS App Store 适配体验**上更胜一筹。'
      },
      {
        q: '为什么我在 Windows 关掉 Hiddify 窗口后，网速还是受它控制？',
        a: '默认点击右上角关闭按钮只会最小化到系统托盘继续在后台代理。需要彻底断开时，应先点击主界面关闭连接按钮，再右键托盘图标选择完全退出（Exit）。'
      },
      {
        q: 'Hiddify 能直接给 PS5 或 Switch 加速吗？',
        a: '主机本身无法安装 Hiddify。虽可通过局域网共享代理让主机走商店下载，但主机联机对战受 UDP FullCone 与 NAT 类型制约，游戏对战体验仍取决于线路质量或专用主机加速方案。'
      }
    ]
  },

  karing: {
    directAnswer:
      '**Karing** 是面向跨设备与多订阅用户的 **sing-box** 系全平台客户端，完整支持 [Windows](/clients/windows/)、[Android](/clients/android/)、[iOS](/clients/ios/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/)。Karing 最突出的工程优势在于**免转换直读 Clash / V2Ray / sing-box / Shadowrocket 等多种常见订阅格式，并支持把多家服务商的订阅合并在同一套分流规则下统一管理**。如果你手里同时有备用订阅、又想在手机和电脑上用一致逻辑轻松切换，Karing 非常契合；但若你的机场订阅依赖重度自定义 Clash JavaScript 覆写脚本，桌面端仍以原生 Mihomo 客户端（如 Clash Verge Rev）兼容度最高。下载请认准 `KaringX/karing` 官方 GitHub 或官方 App Store 通道。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '多格式兼容与多订阅聚合架构解析',
        paragraphs: [
          '跨平台用户经常面临一种尴尬局面：主用服务商给的是 Clash YAML 订阅，备用节点是自建 VLESS-Reality 分享链接，而朋友分享的测试节点又是 sing-box JSON 格式。以前你不得不在同一台设备上安装两三个客户端轮流开关，不仅容易端口冲突，还要重复维护分流规则。',
          'Karing 基于高性能 **sing-box** 内核，在前端抽象出了一层统一的**配置解析与分流规则引擎**。无论你导入的是 Clash、V2Ray（Base64）、sing-box 还是单条协议链接，Karing 都能自动解析出底层节点池，并允许你用内置的“分流规则（Diversion Rules）”统一控制国内外流量、流媒体、AI 服务或自定义域名的走向。',
          '同时，Karing 与同团队的 Clash Mi 形成了清晰分工：Karing 走 sing-box + 多格式大一统路线，Clash Mi 走 Mihomo + 原生 Clash 配置路线。以下对比帮你快速落位：'
        ],
        table: {
          headers: ['对比维度', 'Karing', 'Clash Mi', 'Hiddify', 'Shadowrocket'],
          rows: [
            ['底层内核', 'sing-box', 'Mihomo（Clash.Meta）', 'sing-box', '自研 iOS 引擎'],
            ['支持平台', '**Win/Mac/Linux/Android/iOS**', '**Win/Mac/Linux/Android/iOS**', 'Win/Mac/Linux/Android/iOS', '仅 iOS / iPadOS'],
            ['多格式免转换', '**极强**（支持多订阅合并）', '专注标准 Clash YAML', '强（单配置切换为主）', '强（iOS 端广泛支持）'],
            ['分流管理方式', '内置图形化规则集 + 国家/地区向导', '沿用订阅内 Clash 策略组', '按 Region 一键预设', '配置文件 + 规则模块'],
            ['上手门槛', '低（首次启动带完整新手向导）', '低至中等', '极低', '中等（iOS 需付费买断）']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方渠道核验、App Store 区域与架构选择说明',
        paragraphs: [
          'Karing 的桌面与安卓版本通过官方 GitHub 仓库 `github.com/KaringX/karing` 发布，iOS 版本通过 App Store 官方渠道分发。请注意：**App Store 的区域可见性、下载条件及内购政策以用户 Apple ID 所属地区页面实时展示为准**，切忌使用陌生共享账号登录系统 iCloud。',
          '各系统下载安装前请逐项核验：'
        ],
        bullets: [
          '**Windows**：下载官方 Releases 中对应 `x64`（主流电脑）或 `arm64` 的安装程序；若计划启用 TUN 虚拟网卡，安装完成后按提示授予管理员权限或安装配套服务。',
          '**Android**：现代手机选 `arm64-v8a` APK，务必核对安装包来自 `KaringX/karing` 官方仓库，不从不明论坛下载二次签名包。',
          '**iOS / iPadOS**：在对应非国区 App Store 认准官方开发者发布的 Karing 页面下载安装，首次开启会请求添加系统 VPN 配置描述文件，点击允许即可。',
          '**macOS 与 Linux**：macOS 明确区分 Apple Silicon（`arm64`）与 Intel（`x64`）包；Linux 按发行版选用 `.deb`、`.rpm` 或通用压缩包。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '初始化向导、多订阅合并与分流规则实操',
        paragraphs: [
          'Karing 的首次启动向导非常友好，**切勿跳过**！在向导中选择“所在国家或地区（如中国大陆）”与“默认分流模式（规则模式）”，系统会自动下发并启用国内直连规则集，这一步直接决定了国内网站会不会绕路。',
          '添加订阅的操作路径为：「添加配置（Add Profile）→ 添加配置链接」，粘贴订阅 URL 后点击右上角保存。如果你有多家服务商的订阅，可以继续重复添加；之后在首页的节点选择栏，你既可以按单家订阅的延迟自动选点，也可以在「分流」设置中为特定规则组（例如流媒体或办公域名）绑定某家专属稳定线路。',
          '在桌面端使用时，Karing 默认提供“系统代理”和“TUN 模式”切换：日常浏览器上网推荐只开系统代理，避免干扰国内局域网工具与网游；仅当终端命令行、Docker 拉取或游戏平台客户端不走系统代理时，再按需开启 TUN。下面是核查 Karing 分流与直连是否就绪的检查项：'
        ],
        codeBlock: {
          label: 'Karing 日常分流与防冲突核查清单',
          code: [
            '# 1. 首次向导核对',
            '所在地区:          中国大陆（自动启用 CN 直连规则）',
            '代理模式:          Rule（规则分流），切勿长期停留在 Global',
            '# 2. 订阅更新设置',
            '自动更新周期:      建议设为 24h，避免节点变更失联',
            '仅更新配置不重置:  保留自定义分流规则与直连白名单',
            '# 3. 移动端与桌面端边界',
            'Android 分应用:    绕过银行、支付与国服游戏 App',
            'Windows/macOS:     启动专用网游加速器前务必关闭 TUN 与系统代理'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '规则命中验证与高频故障排查表',
        paragraphs: [
          '连接启动后，建议打开 Karing 内置的「连接 / 实时日志」界面，分别访问一个国内站点和一个海外站点：确认国内域名显示 `DIRECT` 出站、海外域名走预期节点出站。这一步比单纯看“连上了”可靠得多，能提前暴露规则集未下载完成或 DNS 污染问题。',
          '当遭遇整组订阅更新失败或全部节点超时时，请结合[全节点超时与空订阅排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 解析故障手册](/troubleshooting/dns-error/)逐一排查；游戏玩家请同步了解[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)，合理规划联机出口。'
        ],
        table: {
          headers: ['典型问题', '可能原因', '解决措施'],
          rows: [
            ['导入 Clash 订阅后原有自定义策略组结构变了', 'Karing 将外部配置转换为统一的 sing-box 规则引擎管理', '直接在 Karing 内置「分流」页绑定目标规则组，或改用原生 Mihomo 客户端 Clash Mi / Clash Verge Rev'],
            ['更新规则集（Rule Set）时提示超时或下载失败', 'GitHub 规则源直连受限，导致初始地理规则未拉取完整', '先临时连上一个可用节点，再点击「重新下载/更新规则集」，完成后恢复规则模式'],
            ['开启代理后国内网站变慢甚至定位到海外', '误选全局模式，或首次向导未设置中国大陆直连区域', '检查首页模式是否为 Rule，并在设置中确认已启用 CN 绕过规则'],
            ['iOS 端锁屏或切后台后偶发断流', 'iOS 系统对 Network Extension 有严格内存上限，过大规则集触发 OOM 重启', '精简不必要的超大规模广告过滤规则集，保留核心国内外分流规则即可'],
            ['桌面端关闭 Karing 后浏览器仍提示代理错误', '程序非正常退出导致系统代理地址残留', '重新打开并正常断开一次连接，或手动在操作系统网络设置中关闭手动代理']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Karing 把两个机场的订阅合并后，怎么防止自动选点跑到流量贵或限速的备用线路？',
        a: '在 Karing 的节点选择或测速分组中，你可以为特定分组指定只参与主力订阅的节点，或把备用订阅单独设为手动选择，仅在主线路维护时切过去，避免自动延迟测试无意耗尽备用流量包。'
      },
      {
        q: 'Karing 的多设备同步功能怎么用？',
        a: 'Karing 支持通过 iCloud（苹果生态）或 WebDAV / 局域网扫码导入导出配置与订阅列表。换机或新增设备时，备份一次配置文件即可快速还原，无需逐条重贴订阅和规则。'
      },
      {
        q: '在 iOS 上已经有 Shadowrocket 了，还有必要装 Karing 吗？',
        a: '如果你手头只有 iPhone 且 Shadowrocket 已经顺手，完全不必重复折腾；但如果你同时用 Windows、Android 和 iPhone，想用同一套分流界面管理多家混合格式订阅，Karing 的跨端一致性优势会非常明显。'
      },
      {
        q: 'Karing 支持 Hysteria2 和 VLESS-Reality 这类新协议吗？',
        a: '支持。由于底层采用活跃维护的 sing-box 内核，主流的 VLESS-Reality、Hysteria2、TUIC、Trojan、VMess 与 Shadowsocks 均可原生解析运行，只需保证客户端保持近期稳定版本更新。'
      }
    ]
  }
};

const CLIENT_DEEP_GUIDES_BATCH_2: Record<string, ClientDeepGuide> = {
  'clash-mi': {
    directAnswer:
      '**Clash Mi** 是由 Karing 同一开发团队（`KaringX`）打造的 **Mihomo（Clash.Meta）** 全平台图形客户端，打通 [Windows](/clients/windows/)、[Android](/clients/android/)、[iOS](/clients/ios/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/) 五大系统。Clash Mi 的精准定位非常清晰：**既想要五端一致的轻量化界面（含 iOS App Store 官方渠道），又想 100% 原汁原味保留机场的标准 Clash YAML 策略组与规则逻辑**，不想像 sing-box 系那样做格式转译。如果你的订阅来源杂乱（同时含 V2Ray/sing-box/单节点链接），请选同厂兄弟 Karing；如果你只在桌面端重度折腾 YAML 覆写脚本，Clash Verge Rev 仍更有优势。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '原生 Mihomo 五端架构与 Karing / Stash 的精准差异',
        paragraphs: [
          '长期以来，重度 Clash YAML 用户面临一个跨端痛点：Windows 与 macOS 上有成熟的 Clash Verge Rev，Android 上有 FlClash 与 Clash Meta for Android，唯独在 iPhone / iPad 上，传统高完成度的 Clash 兼容客户端（如 Stash）属于 App Store 付费商业软件，且与桌面端 UI 逻辑不同。Clash Mi 的出现补齐了“五端统一 + 原生 Mihomo 内核”这块拼图。',
          '因为直接内置 Mihomo（Clash.Meta）核心，Clash Mi 无需把你的 Clash 订阅二次转换格式，机场维护好的 `proxy-groups`、`rule-providers`、`url-test` 自动测速组与自定义流媒体分组都能原样生效。相比同团队的 Karing，两者的选型界限一目了然：'
        ],
        table: {
          headers: ['对比维度', 'Clash Mi', 'Karing', 'FlClash', 'Stash'],
          rows: [
            ['底层核心', '**Mihomo（Clash.Meta）**', 'sing-box', 'Mihomo（Clash.Meta）', '自研 Clash 兼容引擎'],
            ['支持平台', '**五大平台全覆盖（含 iOS）**', '五大平台全覆盖（含 iOS）', 'Win/Mac/Linux/Android（无 iOS）', '仅 iOS / macOS 苹果生态'],
            ['Clash 策略组保真度', '**极高（原生直接解析）**', '经内部规则引擎转换', '极高（原生直接解析）', '极高（支持高级覆写与脚本）'],
            ['多格式订阅兼容', '以标准 Clash YAML 为主', '**极强**（通吃主流格式）', '以标准 Clash YAML 为主', '以 Clash YAML 为主'],
            ['最佳适用人群', '用 Clash 订阅且含 iPhone 的跨端用户', '多格式多订阅合并用户', 'Win/Mac + Android 极简用户', '愿付费追求苹果端深度定制的用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方 GitHub 与 App Store 渠道核验清单',
        paragraphs: [
          '获取 Clash Mi 时务必确认官方开发者身份，避免下载到借“Clash”字样导流的仿冒广告应用。桌面端与安卓端唯一官方源码发布页为 **`github.com/KaringX/clashmi`**，iOS 端请认准官方认证的 App Store 开发者账号页面。',
          '跨平台架构与系统核验注意点如下：'
        ],
        bullets: [
          '**Windows**：在 Releases 页面下载匹配 `x64`（主流 PC）或 `arm64` 的安装包；首次启用 TUN 接管时需按提示确认系统提权。',
          '**Android**：现代手机选择 `arm64-v8a` APK，安装前核对版本号与官方仓库一致，避免使用第三方搬运合集包。',
          '**iOS / iPadOS**：不同地区 App Store 的可见性与上架条件以当前账号所属商店实时页面为准。再次提醒：**严禁把陌生人共享的 Apple ID 登录到系统「设置 → iCloud」**，防止设备被远程锁定。',
          '**macOS 与 Linux**：macOS 严格区分 Apple Silicon（`arm64`）与 Intel（`x64`）；Linux 按发行版选择 `.deb`、`.rpm` 或压缩包。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '标准 Clash 订阅导入、规则分流与跨端 TUN 实操',
        paragraphs: [
          '使用 Clash Mi 的前提是向服务商获取**兼容 Mihomo（Clash.Meta）的标准 YAML 订阅链接**。打开应用后进入「配置 / Profiles」，点击添加并粘贴订阅 URL，建议开启自动更新并勾选合适的 User-Agent（部分服务商根据 UA 判断是否下发 Mihomo 协议节点，如 VLESS 或 Hysteria2）。',
          '导入激活后，返回主界面确认代理模式处于 **Rule（规则分流）**，点开策略组即可看到机场原生的地区分组、流媒体分组和自动故障转移组。你还可以利用内置覆写开关调整 DNS 解析策略、关闭容易引发异常的 IPv6 路由，或开启仅代理指定应用。',
          '在桌面端使用时，同样遵循“日常开系统代理、特殊软件才开 TUN”的稳妥原则；在 iOS 端开启连接时需批准系统 VPN 配置权限，并在复杂规则集下留意内存占用。以下是检验订阅是否适配 Clash Mi 的核心字段对照：'
        ],
        codeBlock: {
          label: 'Clash Mi 原生订阅与覆写核查参考（Mihomo YAML）',
          code: [
            '# 确认订阅头部与 DNS 基础配置兼容 Mihomo 内核',
            'mode: rule',
            'allow-lan: false',
            'ipv6: false',
            'dns:',
            '  enable: true',
            '  enhanced-mode: fake-ip',
            '  fake-ip-range: 198.18.0.1/16',
            '  fake-ip-filter:',
            '    - "*.lan"',
            '    - "time.*.com"',
            '    - "ntp.*.com"',
            '    - "+.stun.*.*"'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '分流命中验证与常见异常排查表',
        paragraphs: [
          '启动后进入「连接 / 日志」视图，打开国内主流站点和海外目标网站，确认国内流量稳定命中 `DIRECT`、海外流量进入指定代理策略组。如果全部节点延迟测试超时或配置根本拉不下来，优先排查[全节点超时与空订阅问题](/troubleshooting/all-nodes-timeout-and-empty-subscription/)及[DNS 解析异常](/troubleshooting/dns-error/)。',
          '针对跨平台游戏玩家：无论你在电脑端开 TUN 还是在手机端挂 VPN，Clash Mi 依然是通用代理客户端，不是专用游戏加速器（详见[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)），开启专用加速器前请务必断开 Clash Mi 防止通道互抢。'
        ],
        table: {
          headers: ['常见问题', '核心诱因', '处理办法'],
          rows: [
            ['导入订阅提示 YAML 解析错误', '粘贴了非 Clash 格式的 Base64 链接，或老机场配置含已弃用字段', '去服务商面板复制「Clash Meta / Mihomo」专用订阅，勿用通用 V2Ray 链接'],
            ['iOS 端刚连上几分钟就自动断开', '订阅引入了数十万条超大规模去广告规则集，撑爆 iOS 扩展内存限制', '切换机场提供的“精简分流规则订阅”，或关闭冗余的大体积规则集'],
            ['订阅里明明有 Hysteria2 / VLESS 节点却没显示出来', '拉取订阅时 User-Agent 未被服务端识别为 Mihomo 客户端', '在订阅编辑页调整 User-Agent 为 Clash Meta / Mihomo 标识后重新刷新'],
            ['Windows 开启 TUN 后内网或联机大厅连不上', '私网段被接管或 `fake-ip-filter` 未放行 STUN / 局域网域名', '检查是否放行 `GEOIP,LAN,DIRECT`，或先切回「系统代理」模式做对照排查'],
            ['同一电脑切换使用 Clash Verge Rev 时报错', '默认混合端口冲突或系统代理未清理', '错开端口且每次只运行一款客户端，切换前彻底退出另一方进程']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Clash Mi 和同作者的 Karing，新手到底选哪一个更好？',
        a: '如果你手里的订阅全都是标准 Clash YAML 且希望完整保留机场设计好的策略组，选 **Clash Mi**；如果你手里混杂了 V2Ray、sing-box、Clash 多种订阅链接并想合并使用，选 **Karing**。'
      },
      {
        q: 'Clash Mi 在 iOS 上和 Stash 相比少了哪些功能？',
        a: 'Stash 面向苹果重度用户，在 HTTP 抓包、高级重写（Rewrite）、MITM 调试与复杂脚本扩展上更深；Clash Mi 则聚焦跨五端轻量一致的 Mihomo 订阅代理体验，满足 95% 用户的日常分流需求。'
      },
      {
        q: '为什么 Clash Mi 更新订阅后，之前手动选的节点重置了？',
        a: '部分服务商在远程配置中改变了策略组名称或节点命名，导致客户端无法匹配上次记录。建议开启配置中的“记忆节点选择”选项，并在非必要时减少高频自动强制覆写。'
      },
      {
        q: '在 Android 上用 Clash Mi 怎么避免国内软件走代理？',
        a: '一方面确认代理模式处于 `Rule`（规则分流），另一方面在设置中开启「分应用代理」，将国产银行、导航、支付及国服手游列入排除名单。'
      }
    ]
  },

  'mihomo-party': {
    directAnswer:
      '**重要核实结论**：**Mihomo Party**（仓库曾经历向 `mihomo-party-org/clash-party` 迁移与命名变动）在历史上曾因开箱美观的 Electron 界面在 [Windows](/clients/windows/) 与桌面端教程中广泛出现，但**根据当前安全核实原则，本项目处于「Pending Verification（需单独核实维护状态）」状态，绝不宜未经核实就直接作为新用户的默认首选客户端**。如果你是新装机用户，请直接优先选择维护记录清晰、轻量稳定的 **Clash Verge Rev** 或 **FlClash**；如果你是正在看旧教程或电脑里仍装着 Mihomo Party 的存量用户，本文为你提供安全核查清单与零损失平滑迁移方案。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '定位背景与维护现状核查：为何不再建议作为默认首选',
        paragraphs: [
          '代理客户端直接接管本机的全部或核心网络流量、DNS 解析甚至系统级 TUN 虚拟网卡权限，其**安全基线高度依赖上游仓库的持续透明维护、及时同步 Mihomo 内核漏洞补丁以及清晰的签名发布记录**。一旦项目出现仓库迁移、更名或维护者变动，普通用户极易在搜索引擎中误入仿冒站点或下载到过时、无人审计的二进制包。',
          '从技术架构看，Mihomo Party 早期基于 Electron + Mihomo 内核构建，主打“免装复杂依赖、内置覆写商店与图形化 DNS/TUN 开关”，因此在大量 2024–2025 年的存量图文与视频教程中频频露面。相比 Tauri（Clash Verge Rev）或 Flutter（FlClash），Electron 框架在常驻内存占用与安装包体积上本就偏大；在维护状态尚需逐次单独核实的背景下，继续向新用户推荐它的性价比与安全性都明显不及活跃主力项目。'
        ],
        table: {
          headers: ['对比维度', 'Mihomo Party（历史/迁移态）', 'Clash Verge Rev（推荐主力）', 'FlClash（推荐跨端）', 'v2rayN（多核推荐）'],
          rows: [
            ['维护可核实度', '**Pending Verification（需自行核验最新状态）**', 'Active（高活跃度开源社区）', 'Active（四端高频维护）', 'Active（长期稳定维护）'],
            ['桌面技术栈', 'Electron（内存与体积偏大）', 'Tauri（轻量低开销）', 'Flutter（简洁流畅）', '.NET / Avalonia'],
            ['核心引擎', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'Xray / sing-box / Mihomo'],
            ['与现网教程关系', '常见于历史旧教程与存量环境', '当前主流推荐与排障教程最全', '桌面+安卓统一推荐', '多协议自建教程最全'],
            ['本站明确建议', '**仅限存量核验或迁移，新装跳过**', 'Windows/macOS/Linux 主力首选', '跨电脑与安卓用户首选', '自建与多协议测试首选']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '存量用户安全核查红线与防假冒指南',
        paragraphs: [
          '如果你因历史环境或旧工作流暂时无法立刻切换，**切勿在搜索引擎随便搜“Mihomo Party 官网下载”**——名字变更（如涉及 `clash-party` 迁移仓库）期间正是仿冒钓鱼站最猖獗的窗口期。任何打着“中文高速下载站”旗号的 EXE/DMG 安装包都存在极高投毒风险。',
          '存量用户打开或核验前，务必逐条执行以下安全检查：'
        ],
        bullets: [
          '**核实 GitHub 仓库归属与提交时间**：手动访问 `github.com/mihomo-party-org/clash-party` 查看最近一次 Commit、Release 发布时间、Issues 社区动态与安全公告，确认项目是否处于正常透明维护中。',
          '**核验内置 Mihomo 内核版本**：打开客户端内核信息页，若内置 Mihomo 内核长期停留在陈旧版本，不仅无法兼容最新 VLESS/Hysteria2 参数，还可能遗留已知内存或路由缺陷。',
          '**检查系统服务残留**：若曾安装其虚拟网卡/提权核心服务，在准备迁移卸载前，务必先在应用内部关闭 TUN 并点击**卸载核心服务**，避免卸载主程序后留下僵尸系统服务与 Wintun 路由冲突。',
          '**绝对禁止使用来路不明的第三方“复活魔改版”**：网络上流传的所谓“免更新破解修复版”无代码审计保障，应立刻卸载并全面更换订阅链接。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '零损失平滑迁移实战：从 Mihomo Party 迁移到 Clash Verge Rev / FlClash',
        paragraphs: [
          '存量用户最担心的往往是“换客户端会不会丢节点和分流规则”。实际上，**你的节点资产完全掌握在服务商的订阅 URL 中，而不是锁死在客户端软件里**。因为 Mihomo Party、Clash Verge Rev 与 FlClash 底层都运行同一套 Mihomo（Clash.Meta）内核，迁移全过程通常只需要 3 分钟。',
          '标准迁移步骤如下：第一，打开现有的 Mihomo Party，进入「订阅管理」复制你正在使用的每一条远程订阅 URL（若有自定义覆写规则或直连白名单，将其文本复制到记事本备份）；第二，关闭「系统代理」与「虚拟网卡（TUN）」开关，若曾安装内核权限服务则在设置中先卸载服务，随后彻底退出并卸载旧程序；第三，从官方 GitHub Releases 安装 [Clash Verge Rev](/clients/clash-verge-rev/) 或 [FlClash](/clients/flclash/)；第四，粘贴原订阅 URL 并刷新，把备份的直连/Fake-IP 放行片段填入新客户端的全局扩展配置即可恢复如初。',
          '为避免卸载旧客户端后出现系统代理残留断网，迁移后建议在 Windows PowerShell 中执行以下核查命令确认环境干净：'
        ],
        codeBlock: {
          label: '迁移前卸载清理与网络状态核查命令（Windows PowerShell）',
          code: [
            '# 1. 检查是否残留旧系统代理设置（ProxyEnable 应为 0）',
            'Get-ItemProperty -Path "HKCU:\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings" | Select-Object ProxyEnable, ProxyServer',
            '',
            '# 2. 检查常用混合代理端口（如 7890 / 7897）是否仍有僵尸进程占用',
            'netstat -ano | findstr ":7890"',
            'netstat -ano | findstr ":7897"',
            '',
            '# 3. 核查虚拟网卡列表，确保无旧 TUN 适配器残留',
            'Get-NetAdapter | Where-Object { $_.InterfaceDescription -match "Wintun|Meta|Mihomo" }'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '存量排障与迁移后常见问题速查表',
        paragraphs: [
          '如果你在旧版 Mihomo Party 上突然遇到大面积断连、订阅拉取报错或网页打不开，往往是陈旧内核与机场最新下发参数失配所致。此时与其花几小时翻旧版 Issue 修补，不如直接完成向活跃客户端的迁移，并结合[全节点超时排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)与[DNS 故障排查](/troubleshooting/dns-error/)一次根治。',
          '迁移到新客户端后，也请同步检查游戏加速器冲突问题（详见[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)），确保日常浏览与游戏联机各行其道。'
        ],
        table: {
          headers: ['存量或迁移故障', '根因定位', '处理建议'],
          rows: [
            ['卸载 Mihomo Party 后浏览器完全无法上网', '未先关闭系统代理开关，注册表残留 `127.0.0.1:7890`', '打开「Windows 设置 → 网络和 Internet → 代理」手动关闭“使用代理服务器”'],
            ['安装 Clash Verge Rev 后提示端口冲突或 TUN 启动失败', '旧版 Mihomo Party 后台进程或提权服务未彻底卸载', '在任务管理器结束残留 `mihomo` 进程，重启电脑后再安装新客户端的 Service Mode'],
            ['旧版 Mihomo Party 无法导入机场最新订阅', '内置老旧内核不支持新字段（如新版 VLESS/Hysteria2 或规则集语法）', '不要强行魔改配置，直接将订阅 URL 迁入最新版 Clash Verge Rev 或 FlClash'],
            ['原覆写脚本（Override）贴进新客户端报错', '不同前端暴露的 JS 覆写钩子函数签名略有差异', '提取原脚本中的核心 YAML 规则段，按目标客户端的标准 Merge 模板粘贴即可'],
            ['找不到原来保存的订阅链接', '未记录原始订阅 URL，仅存本地缓存 YAML', '重新登录服务商官网用户面板复制最新订阅链接，同时顺手重置旧订阅令牌保安全']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: '我电脑上现在装的 Mihomo Party 还能正常用，必须马上卸载吗？',
        a: '如果不急着换，短期内至少应先去官方仓库核查其最新版本、维护动态与安全公告，确认所用安装包来源可信且内核未严重过期。从长期安全与教程生态看，仍建议择机平滑迁往 Clash Verge Rev 或 FlClash。'
      },
      {
        q: 'Mihomo Party 和 Clash Party 是同一个软件吗？',
        a: '历史仓库曾涉及更名与组织迁移至 `mihomo-party-org/clash-party`。正因存在名称和归属变化，搜索结果极易混入非官方搬运包，任何操作前都必须直接核验 GitHub 仓库记录。'
      },
      {
        q: '把订阅迁移到 Clash Verge Rev 后，我的流量和套餐时间会受影响吗？',
        a: '完全不受影响。套餐流量与到期时间绑定在你的服务商账号下，换用第三方开源客户端不会产生任何额外扣费，但请记得卸载旧客户端避免两套程序同时后台轮询订阅。'
      },
      {
        q: '如果服务商后台只有“一键导入 Mihomo Party”按钮怎么办？',
        a: '一键导入按钮本质只是把标准 Clash YAML 订阅链接传给本地协议头。你只需点击旁边的「复制 Clash 订阅链接」，然后手动粘贴到 Clash Verge Rev 或 FlClash 的订阅导入框即可完全等效。'
      }
    ]
  },

  v2rayng: {
    directAnswer:
      '**v2rayNG** 是 [Android](/clients/android/) 平台上装机量最高、最轻量稳定的 **Xray-core** 开源客户端，原生支持 VLESS-Reality、VMess、Trojan、Shadowsocks、Hysteria2 与 WireGuard，且具备非常成熟的**分应用代理（Per-App Proxy）**与绕过大陆路由能力。如果你的手机需要低内存占用、快速跟进最新自建协议、或精细排除国产银行与手游 App，v2rayNG 是安卓端毫无争议的常青主力；但如果你只用机场复杂的 Clash YAML 策略组，想一键在可视化卡片里切流媒体分组，则更推荐搭配 FlClash 或 Clash Meta for Android。**请务必从 `2dust/v2rayNG` 官方 GitHub Releases 下载匹配 `arm64-v8a` 架构的 APK**。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'Xray-core 轻量原生架构与安卓端主流客户端对照',
        paragraphs: [
          'v2rayNG 与桌面端的 v2rayN 同出 2dust 维护体系，底层直接封装上游 **Xray-core**（并在新版本中辅以 `sing-box` 等辅助能力覆盖 Hysteria2 等传输协议）。它的设计哲学极其克制：没有花哨的动画渲染、不强依赖庞大的第三方规则订阅，安装包体积小、后台常驻内存极低，在中低端安卓机或折叠屏多任务切换场景下依然稳定省电。',
          '对于同时维护自建节点与服务商订阅的用户，v2rayNG 支持剪贴板秒导入单条分享链接、扫码导入以及多订阅分组管理，并允许用户自由替换第三方增强版 `geoip.dat` 与 `geosite.dat` 规则库。在安卓四大常见选项中，它的定位边界非常清晰：'
        ],
        table: {
          headers: ['对比维度', 'v2rayNG', 'FlClash', 'Clash Meta for Android', 'Hiddify'],
          rows: [
            ['核心引擎', '**Xray-core**（新协议跟进最快）', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'sing-box'],
            ['资源占用与省电', '**极轻量，低端机也流畅**', '中等（Flutter 渲染）', '轻量原生安卓 UI', '中等'],
            ['原生订阅格式', 'Base64 通用订阅、单节点链接、自定义 JSON', '标准 Clash YAML 订阅', '标准 Clash YAML 订阅', '多格式自动识别'],
            ['分应用代理控制', '**非常完善**（黑名单/白名单快速勾选）', '支持访问控制', '支持访问控制', '支持基础分应用排除'],
            ['最佳适用人群', '绝大多数安卓用户、自建与通用订阅用户', '电脑与安卓界面统一的 Clash 用户', '习惯老 Clash 卡片操作的用户', '不想调路由的纯新手']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方 APK 架构识别（arm64-v8a）与防二次打包警示',
        paragraphs: [
          '安卓生态最大的安全风险来自搜索引擎下载站和来路不明的“搬运分享群”。许多盗版站会篡改 v2rayNG 的 APK 注入开屏广告甚至窃取剪贴板加密货币地址。**请坚持仅从 `github.com/2dust/v2rayNG` 的 Releases 页面（或经官方主页指向的 F-Droid / Google Play 正版链接）获取安装包**。',
          '在 GitHub Releases 展开 Assets 列表时，你会看到多个不同后缀的 `.apk` 文件，按手机芯片精准选择能省去不必要的体积浪费：'
        ],
        bullets: [
          '**`v2rayNG_x.x.x_arm64-v8a.apk`（首选）**：适配近 7–8 年内几乎所有主流 64 位安卓手机与平板（骁龙 8/7/6 系、天玑、麒麟 64 位芯片），体积最小且运行效率最高。',
          '**`v2rayNG_x.x.x_armeabi-v7a.apk`**：仅用于极其老旧的 32 位安卓备用机或部分旧款安卓电视盒子。',
          '**`v2rayNG_x.x.x_x86_64.apk`**：仅用于电脑端安卓模拟器或 x86 架构安卓平板。',
          '**`v2rayNG_x.x.x_universal.apk`**：全架构通用包，如果你实在无法判断设备芯片，直接选它一定能装上，只是文件稍大。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅分组、绕过大陆路由、分应用代理与防杀后台全流程',
        paragraphs: [
          '装好 v2rayNG 后，按以下顺序一次配置到位（也可配合[v2rayN 与 v2rayNG 订阅实战教程](/guides/v2rayn-and-v2rayng-subscription-guide/)操作电脑安卓协同）：',
          '第一步导入订阅：点击左上角三横杠 →「订阅分组设置」→ 右上角 `+`，输入备注并粘贴服务商提供的 **V2Ray / 通用订阅链接**，保存返回主界面，再点击右上角三点菜单选择 **更新当前分组订阅**。注意不要把原始 Clash YAML 链接直接塞进这里，否则会解析为空列表。',
          '第二步配置核心分流与分应用代理：进入左侧菜单「设置 → 路由设置」，将预定义规则切为 **绕过局域网及中国大陆地址**，并在「自定义规则/资产文件」中定期点击更新 `geoip.dat` 与 `geosite.dat`。接着打开「分应用代理」开关，勾选“绕过模式（Bypass）”，把支付宝、云闪付、各大银行 App、网约车、外卖以及所有国服手游勾入绕过名单，彻底告别定位漂移与支付风控。',
          '第三步防国产 ROM 杀后台：安卓手游玩家和日常重度用户最痛恨锁屏几分钟就断连。请在手机系统设置中对 v2rayNG 执行完整的保活配置：'
        ],
        codeBlock: {
          label: 'Android 系统防杀后台与路由核验清单（MIUI / ColorOS / OriginOS / HarmonyOS）',
          code: [
            '1. 应用详情 → 省电策略/耗电管理 → 设为「无限制」或关闭智能省电优化',
            '2. 应用权限 → 开启「允许自启动」与「允许后台关联启动」',
            '3. 多任务最近应用界面 → 下拉或点击右上角锁定 v2rayNG 卡片（加小锁图标）',
            '4. v2rayNG 设置 → 勾选「启用本地 DNS」与「启用流量探测 (Sniffing)」',
            '5. 路由模式 → 确认处于「绕过局域网及中国大陆地址」而非全局代理'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '真连接测速验证与安卓高频故障排查表',
        paragraphs: [
          '返回主界面，先不要盲目随便选一个节点就点连接。点击右上角三点菜单执行 **测试全部配置真连接**，等待列表右侧出现绿色毫秒数（如 `215ms`），然后优先点击右上角「按测试结果排序」，挑选延迟稳定且所在地区符合需求的节点，再点右下角“V”形按钮授予系统 VPN 权限启动。',
          '连接后点击底部状态栏可实时执行单次真连接检测。若全部节点测试返回 `-1` 或导入为空，请对照[节点全超时与空订阅排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 解析排障](/troubleshooting/dns-error/)。同时牢记：**安卓系统同一时刻只允许一个 VPN 服务运行**，打开手游专用加速器时系统会自动顶掉 v2rayNG，请参考[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)分开使用。'
        ],
        table: {
          headers: ['常见安卓异常', '核心原因', '标准化修复步骤'],
          rows: [
            ['更新订阅后节点列表完全空白', '粘贴了 Clash YAML 格式链接，或订阅地址直连被干扰', '前往服务商后台复制“V2Ray / 通用 Base64 订阅”；若直连拉取失败，可先连备用节点再点“通过代理更新订阅”'],
            ['真连接显示 `-1ms`，但换流量/Wi-Fi 偶发恢复', '手机时间未自动同步、路由器开启 IPv6 干扰，或版本过旧不支持新协议', '打开系统「自动确定日期和时间」，在 v2rayNG 设置中关闭 IPv6 路由，并升级至官方最新 APK'],
            ['连上后微信发图转圈、国内 App 极慢', '路由停留在「全局」或未启用分应用绕过', '将路由设为「绕过局域网及大陆地址」，并在分应用代理绕过名单勾选常用国内应用'],
            ['切换进手游或锁屏 3 分钟就自动断开', '国产系统内存清理机制强杀后台，或打开了手游加速器抢占 VPN 槽位', '按上方清单完成无限制省电与多任务加锁；玩竞技手游时请改用专用加速器而非双开'],
            ['开启代理后部分网页提示证书/DNS 错乱', '旧版 `geoip/geosite` 规则过期或浏览器开启了独立安全 DNS', '在 v2rayNG 资产管理更新 Geo 数据库，并关闭手机浏览器自带 DoH 测试']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'v2rayNG 的「启用流量探测（Sniffing）」应该打开还是关闭？',
        a: '推荐保持**开启**。流量探测能够识别客户端发出的 HTTP/TLS 目标域名，弥补仅靠 IP 分流的盲区，显著提升“绕过大陆”规则的准确度，防止国内网站因 DNS 缓存被误判走代理。'
      },
      {
        q: '为什么在华为/小米/OPPO 手机上安装官方 GitHub 的 v2rayNG 会弹出风险提示？',
        a: '国产手机系统对非自带应用商店渠道安装的开源 APK 普遍会弹出“未经应用市场安全审核”的常规警示。只要你确认文件确实下载自 `github.com/2dust/v2rayNG` 官方 Releases 且校验无误，按系统提示授权单次安装即可；但若来源是陌生网盘或百度搜索站点，则应立刻放弃安装。'
      },
      {
        q: 'v2rayNG 支持直接把手机网络热点共享给电脑或游戏机吗？',
        a: '原生安卓系统默认不会把普通共享热点的流量自动转入 VPN 隧道。即使在 v2rayNG 中开启了「允许来自局域网的连接」，电脑或主机也需要在 Wi-Fi 设置中手动填写手机局域网 IP 和 HTTP 代理端口（默认如 `10809`），且仅支持 TCP 网页/下载，不能直接改善主机 UDP 联机 NAT。'
      },
      {
        q: 'v2rayNG 里可以同时存多个服务商的订阅吗？',
        a: '完全可以。在「订阅分组设置」里为每个服务商新建独立分组，主界面顶部会出现分组标签栏，日常只需左右滑动或点击标签即可在不同服务商之间快速切换与独立测速。'
      }
    ]
  },

  'clash-meta-for-android': {
    directAnswer:
      '**Clash Meta for Android**（官方仓库 `MetaCubeX/ClashMetaForAndroid`）是 [Android](/clients/android/) 端最经典的 **Mihomo（Clash.Meta）** 原生界面客户端，完整承袭了早期 Clash for Android 的操作习惯，对标准 Clash YAML 订阅、策略组、规则提供器（Rule Providers）和分应用代理提供高还原度支持。如果你本来就熟悉老版 Clash for Android 的交互布局，且希望安卓端轻量原生、无跨端渲染冗余，Clash Meta for Android 是极佳选择；如果你希望电脑与安卓界面完全统一，则改选 FlClash；若只用通用 V2Ray 链接，选 v2rayNG。**务必认准 `MetaCubeX` 官方仓库，坚决杜绝下载已停更的旧版 Clash for Android 或不明来源 APK！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'Mihomo 官方直属分支与经典交互传承',
        paragraphs: [
          '原版 Clash for Android 早已停止维护，其旧核心不支持 VLESS-Reality、Hysteria2、TUIC 等现代主流协议，继续沿用不仅大量节点无法导入，还存在安全隐患。**Clash Meta for Android** 由 Mihomo（原 Clash.Meta）核心团队 MetaCubeX 接力维护，在保留原汁原味原生 Android Material 卡片交互的同时，将底层核心全面替换为现代 Mihomo。',
          '它的强项在于对复杂 Clash YAML 配置的“零失真”执行——只要你的服务商下发了规范的 Clash Meta 订阅，包括多层嵌套策略组、延迟自动回退（Fallback）、负载均衡、以及复杂的分流规则集，它都能原样呈现并稳定调度。相比安卓端其他三款主流软件的取舍关系如下：'
        ],
        table: {
          headers: ['对比维度', 'Clash Meta for Android', 'FlClash', 'v2rayNG', 'Karing'],
          rows: [
            ['底层引擎', '**Mihomo（Clash.Meta）**', 'Mihomo（Clash.Meta）', 'Xray-core', 'sing-box'],
            ['UI 与性能风格', '安卓原生卡片，极简轻快', 'Flutter 跨端统一美观', '列表工程风，极低内存', '跨端统一带向导'],
            ['Clash 策略组支持', '**100% 原生完整支持**', '100% 原生完整支持', '不支持原生 Clash YAML', '转换后使用内置规则'],
            ['覆盖设置与覆写', '内置覆写（Override）基础开关', '支持轻量覆写与 WebDAV', '自定义路由规则集', '可视化分流规则'],
            ['最适合用户', '熟悉老 CFA 手感的 Mihomo 用户', '电脑+手机同界面用户', '通用订阅与自建节点用户', '多格式订阅聚合用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: 'MetaCubeX 官方源识别与 APK 变体避坑指南',
        paragraphs: [
          '在中文搜索引擎检索“Clash 安卓下载”时，极高比例的结果指向早已停更数年的旧版 Clash for Android，甚至是捆绑恶意广告 SDK 的李鬼安装包。**唯一可信地址是 `github.com/MetaCubeX/ClashMetaForAndroid` 的 Releases 页面**，请核实仓库归属者确为 `MetaCubeX`。',
          '下载 APK 时同样需要注意版本类型与 CPU 架构后缀：'
        ],
        bullets: [
          '**区分 `meta` 与 `alpha` 版本**：日常求稳请下载带有稳定版标签（Release）的正式包，除非测试最新内核特性，否则不建议日常主力机安装 `alpha` 测试构建。',
          '**CPU 架构精准匹配**：主流现代 64 位安卓手机选 **`arm64-v8a`**；极老旧 32 位设备选 `armeabi-v7a`；拿不准芯片型号时选 `universal` 通用包。',
          '**不要与旧版 Clash for Android 混装并存**：若手机里还装有古老的旧版 Clash，请先导出订阅链接、彻底卸载旧版后再安装 Clash Meta for Android，避免包名冲突或通知栏混淆。',
          '**关注官方仓库更新节奏**：作为活跃维护项目，若遇到服务商升级新协议导致解析报错，优先回官方 Releases 检查是否有新内核同步版本。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入、覆写优化与访问控制（分应用）实操',
        paragraphs: [
          '安装打开后，主界面非常干净。第一步点击「配置」→ 右上角 `+` →「从 URL 导入」：填写名称、粘贴服务商的 Clash YAML 订阅地址，建议将「自动更新（分钟）」设为 `1440`（每 24 小时自动同步一次），然后点击右上角保存图标。**新手最容易漏掉的一步**：保存返回「配置」列表后，必须**点选该配置左侧的单选圆点**将其激活，否则回首页启动会报错无配置！',
          '第二步开启「覆写」与「网络 → 访问控制」优化体验：进入「设置 → 覆写」，保持模式为「未修改（跟随配置 Rule）」，若遇到局域网或部分国内域名异常，可检查 DNS 与 IPv6 开关（部分移动蜂窝网络下开启 IPv6 代理反而引发网页转圈，建议按实测关闭或开启）。紧接着进入「设置 → 网络 → 访问控制模式」，选择 **仅不允许已选择的应用（黑名单模式）**，在「访问控制应用包列表」中勾选银行、支付、外卖打车和国服手游，保证核心生活与国服游戏直连零干扰。',
          '第三步回到首页，点击顶部灰色「已停止」卡片，批准安卓系统 VPN 权限提示后卡片变蓝显示「运行中」，随后点进「代理」页即可测速和切换策略组节点。以下为你整理了推荐的移动端设置核查基准：'
        ],
        codeBlock: {
          label: 'Clash Meta for Android 推荐设置基准（Settings）',
          code: [
            '设置 → 网络 → 路由系统流量:         开启（接管常规 App 流量）',
            '设置 → 网络 → 绕过私有网络:         开启（确保局域网路由器/NAS 可达）',
            '设置 → 网络 → 绕过中国大陆:         若订阅自带完善分流则按需，防止冲突',
            '设置 → 网络 → 访问控制模式:         仅不允许已选择的应用（排除银行/国服手游）',
            '设置 → 覆写 → DNS → 覆写名称服务器: 保持默认，仅在 DNS 污染排障时微调'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '节点测速、日志观察与常见安卓报错速查',
        paragraphs: [
          '点击「代理」页右上角的闪电图标可对当前策略组批量测速，延迟正常后，可进入首页「日志」查看实时请求分流走向，确认国内域名走 `DIRECT`、海外域名命中预期节点。',
          '遇到无法导入订阅或启动秒退时，建议同步查阅[全节点超时与订阅拉取失败排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 解析排障](/troubleshooting/dns-error/)；同时提醒手游玩家，开启专用加速器前需手动停止 Clash Meta for Android，避免安卓单一 VPN 通道被抢占或引发网络波动（详见[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['典型报错/现象', '根因分析', '精准解决方法'],
          rows: [
            ['首页点击启动弹出“无有效配置文件”', '导入订阅保存后忘记在「配置」列表中勾选激活单选框', '进入「配置」页点击刚导入的配置左侧圆点激活，再回首页启动'],
            ['导入 URL 时提示解析失败或超时', '复制了非 Clash 格式的通用订阅，或订阅域名在本地网络直连超时', '确认链接为 Clash/Mihomo 专用订阅；若直连受阻，可切换蜂窝数据/Wi-Fi 后重试'],
            ['策略组里全是 `Timeout` 但电脑同订阅正常', '手机系统时间不准确、节点不支持当前 IPv6 环境或测速地址被干扰', '核对手机自动时间同步，关闭覆写中的 IPv6 选项，并手动选一个节点直接打开网页实测'],
            ['切回桌面或锁屏一会 VPN 钥匙图标消失', '国产手机 ROM 后台清理机制杀死了前台服务', '在系统电池设置中允许无限制后台、开启自启动，并在最近任务锁定应用'],
            ['开启后国内网站打开极慢', '「代理」页顶部模式误切为 Global，或订阅自带规则陈旧', '点击「代理」右上角切换为 Rule 模式，并检查配置是否已更新至服务商最新订阅']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Clash Meta for Android 和原版 Clash for Android 有什么本质区别？',
        a: '原版 Clash for Android 已停更且不支持 Mihomo 新特性（如 VLESS-Reality、Hysteria2、TUIC 等）；Clash Meta for Android 延续了相似的经典安卓原生界面，但底层替换为持续维护的 Mihomo 核心，能兼容绝大多数现代服务商订阅。'
      },
      {
        q: '为什么 Clash Meta for Android 里开启了“自动更新”，几天后节点还是老的？',
        a: '因为安卓系统在应用长期后台休眠时会限制定时任务触发。如果发现节点大面积失效，建议直接进入「配置」页手动点击配置右侧的三点菜单执行「更新」。'
      },
      {
        q: '在「设置 → 网络」里要不要同时把“绕过中国大陆”和机场订阅里的规则都打开？',
        a: '如果机场订阅本身已经具备完善的 `GEOIP,CN,DIRECT` 与国内域名直连规则，通常无需重复强行开启系统级绕过，以免导致某些海外 CDN 的国内节点分流异常；只有当你使用的是无分流裸配置时再启用该开关。'
      },
      {
        q: 'Clash Meta for Android 能导出配置给电脑的 Clash Verge Rev 用吗？',
        a: '无需繁琐导出本地文件，直接在「配置」页点击目标配置的「编辑」复制原始订阅 URL，粘贴到电脑端 Clash Verge Rev 即可同步使用同一套订阅体系。'
      }
    ]
  },

  nekobox: {
    directAnswer:
      '**高危安全警示先行**：**NekoBox for Android**（官方仓库 `MatsuriDayo/NekoBoxForAndroid`）是一款基于 **sing-box** 的高阶安卓多协议客户端，功能确实强大（支持链式代理与深度 JSON 路由定制），但**官方项目已明确公告“维护资源有限（Limited Maintenance）”，并严正警告：切勿使用 Google Play 上以该名称上架、已被第三方控制的版本！**因此，对于 95% 的安卓新手与日常主力用户，本站明确建议直接选用持续高活跃维护的 **[v2rayNG](/clients/v2rayng/)、[FlClash](/clients/flclash/)、[Hiddify](/clients/hiddify/) 或 [Karing](/clients/karing/)**；仅当你是熟悉 `sing-box` 底层配置、且有能力从官方 GitHub Releases 自行核验哈希值的进阶用户时，再审慎考虑。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '功能定位与风险评估：为何不再推荐作为安卓常规首选',
        paragraphs: [
          'NekoBox for Android 在早期以“安卓端全能瑞士军刀”闻名：它基于 `sing-box` 内核，不仅原生通吃 VLESS、Hysteria2、TUIC、WireGuard、SSH 等多类协议，还罕见地在移动端提供了**链式代理（前置落地双跳）**、自定义出站 JSON 片段以及细粒度路由控制能力。',
          '然而，代理工具的安全性永远高于功能堆砌。随着官方明确提示项目维护人力有限，叠加 **Google Play 同名包遭第三方控制**这一重大供应链风险事件，普通用户只要稍不留神在应用商店直接搜名安装，就可能把整机网络流量暴露在不可控的第三方改包之下。对比当下安卓端四大活跃主力，风险与收益权衡非常明确：'
        ],
        table: {
          headers: ['对比维度', 'NekoBox for Android', 'v2rayNG（推荐主力）', 'FlClash（推荐主力）', 'Karing / Hiddify（推荐主力）'],
          rows: [
            ['维护与安全现状', '**Limited Maintenance + Play 版劫持警示**', 'Active（高频活跃维护）', 'Active（四端活跃维护）', 'Active（五端活跃维护）'],
            ['底层核心', 'sing-box（内核同步依赖更新）', 'Xray-core', 'Mihomo（Clash.Meta）', 'sing-box（紧跟上游）'],
            ['进阶特性', '支持移动端链式代理与自定义路由', '轻量稳定、分应用极佳', '原生 Clash 策略组与四端统一', '多格式订阅免转换'],
            ['新手踩坑概率', '**高**（误下商店版风险 + 配置复杂）', '低', '极低', '极低'],
            ['本站明确建议', '**严禁 Play 下载；新手请直接跳过**', '通用与自建用户首选', 'Clash 订阅用户首选', '跨设备多格式首选']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: 'Google Play 劫持红线与唯一合法来源核验步骤',
        paragraphs: [
          '本节是所有阅读 NekoBox 资料的用户必须牢记的安全底线。很多旧论坛贴文曾贴过 Google Play 下载链接，如今点击跳转安装极度危险。',
          '请严格遵守以下四条硬性安全红线：'
        ],
        bullets: [
          '**绝对禁止从 Google Play 安装任何名为 NekoBox 的应用**：官方仓库已明确声明其名称在 Google Play 上的版本已被第三方控制，若您手机中已通过 Play 商店安装，请**立刻断开并彻底卸载**，同时建议重置你的服务商订阅链接密码/令牌。',
          '**唯一可核实源**：如确有特定进阶需求，只能手动访问 **`github.com/MatsuriDayo/NekoBoxForAndroid`** 官方 GitHub Releases，仔细核对仓库用户名拼写（谨防高仿账号）。',
          '**核验安装包架构与最新更新日期**：匹配手机架构（现代机为 `arm64-v8a`），同时检查该 Release 内置的 `sing-box` 版本是否过旧，避免与现代服务商协议参数不兼容。',
          '**普通用户的更优替代路径**：如果你只是想在安卓上稳定连接 VLESS / Hysteria2 / Trojan 节点，完全不需要冒着有限维护风险折腾 NekoBox，直接前往 [Android 客户端安全导航](/clients/android/)选择 v2rayNG、FlClash、Hiddify 或 Karing 即可。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '进阶配置边界：订阅导入、路由分流与向活跃客户端迁移方案',
        paragraphs: [
          '对于确因链式代理或自建测试保留官方 GitHub 版 NekoBox 的进阶用户，导入与配置应保持极简克制：在左侧「分组」新建订阅组，填入通用订阅 URL 更新后，务必进入「路由」设置启用绕过局域网与中国大陆规则，并在「设置 → VPN 设置」中开启分应用绕过，排除金融支付与国产高频应用。',
          '如果你发现旧版 NekoBox 频繁报内核解析错、或者因担心长期维护停滞希望迁出，迁移流程同样无痛：打开分组设置复制原始订阅链接，或将单条自建节点以标准分享 URI（如 `vless://`、`hy2://`）导出，直接剪贴板导入 [v2rayNG](/clients/v2rayng/) 或 [Karing](/clients/karing/) 即可在 2 分钟内无缝接管。以下清单供存量用户自检风险与平滑迁出：'
        ],
        codeBlock: {
          label: 'NekoBox 存量自检与安全迁出操作清单',
          code: [
            '# 第一步：核验当前已装版本来源',
            '检查 Android 系统「应用信息 → 应用详情」底部安装来源：',
            '  - 若显示 "来自 Google Play 商店" -> 立即停止使用、卸载、并去机场面板重置订阅链接！',
            '  - 若显示手工安装（GitHub Releases）-> 核对版本号与 MatsuriDayo 官方签名',
            '',
            '# 第二步：安全导出并迁移至活跃主力客户端',
            '1. 在「分组」设置复制服务商订阅 URL（不要导出含旧缓存的整库备份）',
            '2. 卸载 NekoBox，安装官方版 v2rayNG / FlClash / Karing',
            '3. 导入订阅并重新配置「绕过大陆」+「分应用排除银行与国服手游」'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '典型故障排查与安全迁移对照表',
        paragraphs: [
          '由于维护节奏受限，NekoBox 在面对上游协议微调（如新版 Hysteria2 端口跳跃、VLESS 新扩展字段或新版 Android 系统权限收紧）时，报错概率会高于活跃主力项目。遇到连通性异常时，建议结合[节点全超时排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)判断是线路问题还是客户端内核陈旧所致；若涉及联机游戏，请认清[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)，切勿用单通道代理强行替代手游加速器。'
        ],
        table: {
          headers: ['异常或安全场景', '根因判断', '建议处置动作'],
          rows: [
            ['发现手机里的 NekoBox 是从 Google Play 下载的', '命中第三方控制版本高危风险', '**立刻卸载**，修改相关服务商订阅地址，改从官方 GitHub 安装 v2rayNG 或 FlClash'],
            ['导入新版 Hysteria2 / VLESS 订阅后提示不支持或启动失败', '客户端内置 `sing-box` 核心版本滞后于服务商参数', '不必强行降级节点，直接改用持续同步上游内核的 v2rayNG、Karing 或 Hiddify'],
            ['链式代理（双跳）连通后延迟暴涨或断流', '前置与落地节点间跨境路由抖动，或 UDP 转发未逐跳打通', '先单独测试落地节点直连状态，仅在固定 IP 刚需下启用链式代理，日常浏览请直连单跳'],
            ['Android 14/15 升级后开启 VPN 闪退或杀后台', '系统前台服务权限策略收紧，旧版本未及时适配', '检查电池无限制设置；若持续闪退请直接迁移至已适配最新安卓版本的主力客户端'],
            ['开启代理后国内网站变慢', '路由未启用中国大陆直连规则或 Geo 资源过期', '在路由设置开启绕过局域网及大陆，并在资产设置核验规则文件状态']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Google Play 上的 NekoBox 既然有风险，为什么还没下架？',
        a: '应用商店的包名归属和争议处理周期长，且非原开源作者直接掌控。用户在客户端选型时绝不能仅凭“能搜到、下载量高”判断安全性，必须以开源项目官方仓库的置顶公告为准。'
      },
      {
        q: '如果我确实需要手机端的链式代理（前置机场 + 自建干净落地 IP），还有别的活跃替代品吗？',
        a: '可以关注维护活跃的 Mihomo 系（如支持 `dialer-proxy` 的 Clash Meta for Android / FlClash 配合自定义订阅）或原生 `sing-box`（SFA）的 `detour` 出站配置，既满足链式落地需求又保持内核同步更新。'
      },
      {
        q: '我已经卸载了非官方商店版 NekoBox，为什么还建议重置机场订阅链接？',
        a: '因为一旦订阅 URL 曾被粘贴进不受信任的第三方应用，理论上该链接存在被同步或泄露的可能。在服务商后台一键“重置订阅地址”只需几秒钟，即可彻底作废旧链接，把风险清零。'
      },
      {
        q: 'NekoBox 和电脑端的 Nekoray 是一回事吗？',
        a: '两者历史上出自同一关联生态，但属于不同平台的独立项目，且桌面端同样需要留意维护分支演变。桌面端目前更建议直接使用活跃度与社区支持度更高的 v2rayN 或 Clash Verge Rev。'
      }
    ]
  },

  'sing-box': {
    directAnswer:
      '**sing-box 官方客户端系列**（含 Android 端 **SFA**、iOS 端 **SFI**、macOS 端 **SFM** 及 Linux/桌面命令行与图形构建）是上游核心项目直接维护的原生客户端，覆盖 [Android](/clients/android/)、[iOS](/clients/ios/)、[macOS](/clients/macos/) 与 [Linux](/clients/linux/)。sing-box 官方客户端能够**第一时间支持最新协议（VLESS、Hysteria2、TUIC、WireGuard、AnyTLS 等）且性能与内存开销控制处于行业顶尖水平**。但必须提前泼一盆冷水：**sing-box 官方客户端只吃标准 `sing-box` JSON 配置，不直接兼容原始 Clash YAML 订阅，且大版本迭代常伴随配置字段废弃（Breaking Changes）**。因此 sing-box 官方系列专为熟悉 JSON 语法或服务商明确提供原生 sing-box 订阅的技术用户准备；普通用户请直接使用前端更友好的 Hiddify 或 Karing。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '上游原生内核架构：SFA / SFI / SFM 与第三方封装客户端对比',
        paragraphs: [
          '如今市面上大量跨平台新锐客户端（Hiddify、Karing、HomeProxy、部分 v2rayN 模式）底层都在调用 `sing-box` 内核，而 **SFA（sing-box for Android）/ SFI（sing-box for iOS）/ SFM（sing-box for macOS）** 则是官方团队亲自编写的原生壳。它们没有任何多余的中间配置转译层，直接把你编写或拉取的 JSON 送入内核运行，并完整开放官方最新的路由规则集（`.srs` 二进制规则集）、DNS 策略、TUN 栈与新协议特性。',
          '这种“零封装”带来的双刃剑效应非常明显：一方面，内存占用极低（尤其在 iOS 内存高压的 Network Extension 下，使用编译后的 `.srs` 规则集远比传统大文本规则省内存、更稳）；另一方面，官方不妥协向后兼容陈旧语法，大版本升级后（如 1.10 → 1.11 → 1.12 演进）旧格式配置字段经常直接报错拒启。与周边客户端对照如下：'
        ],
        table: {
          headers: ['对比维度', 'sing-box 官方（SFA/SFI/SFM）', 'Hiddify', 'Karing', 'Clash Verge Rev'],
          rows: [
            ['新协议首发速度', '**最快（上游零延迟跟进）**', '滞后上游数周至数月', '滞后上游数周', '跟随 Mihomo 节奏'],
            ['配置文件格式', '**严格原生 sing-box JSON**', '自动转译多种订阅', '自动转译并支持多订阅合并', '标准 Clash YAML'],
            ['iOS 内存表现', '**极佳（原生 `.srs` 二进制规则集）**', '良好', '良好', '不支持 iOS'],
            ['大版本升级兼容', '**偏严格（旧字段常被弃用报错）**', '前端自动平滑适配', '前端自动平滑适配', '相对平滑'],
            ['适合人群', '自建玩家、原生 JSON 订阅技术用户', '跨端省心新手', '多订阅跨端用户', '桌面 Clash 主力用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方文档渠道、四端安装包与版本对齐铁律',
        paragraphs: [
          '访问 sing-box 必须以官方主页 **`https://sing-box.sagernet.org/`** 及其指向的 GitHub `SagerNet/sing-box` Releases 和官方应用商店链接为准。由于苹果与谷歌商店的审核要求，官方客户端在不同渠道的分发形态有所不同：'
        ],
        bullets: [
          '**Android（SFA）**：可从 GitHub Releases 下载官方 `SFA-x.x.x-arm64-v8a.apk`（或通用包），也可通过官方指引的 Google Play / F-Droid 渠道安装。',
          '**iOS（SFI）与 macOS（SFM）**：通过非国区 App Store 搜索官方发布的 `sing-box VT`（以官网文档最新标注为准），macOS 亦提供独立签名包（支持系统级 TUN 需核对官网安装方式）。切勿使用来路不明的共享 Apple ID 登录系统 iCloud。',
          '**Linux 桌面与无头服务器**：官方提供完善的 DEB / RPM 软件源仓库，支持通过 `apt` / `dnf` 安装并交由 `systemd` 托管守护进程运行，比手动扔二进制文件更利于持续安全升级。',
          '**版本号对齐铁律**：导入远程订阅前，先查看当前客户端的 `sing-box` 主次版本号（如 `1.11.x` 或 `1.12.x`），并确认你的服务商或转换模板确实面向该主版本生成 JSON，这是避免“刚更新就全报错”的唯一秘诀。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '原生 JSON 订阅导入、`.srs` 规则集与跨端 TUN 实操',
        paragraphs: [
          '在 SFA / SFI / SFM 中，进入「Profiles → New Profile」：如果服务商直接提供原生 sing-box 订阅链接，选择 `Type: Remote` 粘贴 URL 并设定自动更新间隔；若是自建节点手写配置，可选择 `Type: Local` 导入本地 JSON 文件。',
          '需要特别强调的是现代 sing-box 路由的核心变化：**官方已全面推进 `rule_set`（二进制 `.srs` 远程或本地规则集）替代笨重的老旧 GeoIP / GeoSite 整包**，并要求在 `route` 中显式配置 `default_domain_resolver` 或合理的 DNS 规则结构。如果你仍照搬几年前网上的老教程把 `geoip` / `geosite` 字段硬塞进新版 sing-box，启动校验会立刻报 `deprecated` 或直接失败。',
          '下面是一个精简的现代 sing-box JSON 路由与规则集结构骨架，帮助你快速理解官方配置校验重点：'
        ],
        codeBlock: {
          label: '现代 sing-box JSON 配置核心骨架参考（以当前官方 Schema 为准）',
          code: [
            '{',
            '  "dns": {',
            '    "servers": [',
            '      { "tag": "dns_remote", "address": "https://1.1.1.1/dns-query", "detour": "proxy" },',
            '      { "tag": "dns_direct", "address": "223.5.5.5", "detour": "direct" }',
            '    ],',
            '    "rules": [',
            '      { "rule_set": "geosite-cn", "server": "dns_direct" }',
            '    ],',
            '    "final": "dns_remote"',
            '  },',
            '  "inbounds": [',
            '    { "type": "tun", "tag": "tun-in", "address": ["172.19.0.1/30"], "auto_route": true }',
            '  ],',
            '  "route": {',
            '    "rules": [',
            '      { "ip_is_private": true, "outbound": "direct" },',
            '      { "rule_set": ["geosite-cn", "geoip-cn"], "outbound": "direct" }',
            '    ],',
            '    "final": "proxy",',
            '    "auto_detect_interface": true',
            '  }',
            '}'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '启动前语法校验与高频故障排查速查表',
        paragraphs: [
          '使用官方 sing-box 最大的排障技巧就是**先看「Logs（实时日志）」首行报错信息**。sing-box 的错误提示非常精准，通常会直接写出 `decode config: unknown field ...` 或 `rule_set download failed`，对照官方文档 Changelog 往往十秒就能定位症结。',
          '如果配置语法完全通过但连接后所有节点超时，请进一步查阅[节点全超时与空订阅排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)与[DNS 错误排障](/troubleshooting/dns-error/)；同时牢记，即使 sing-box 自身转发性能再强，通用代理节点也不等同于专线游戏加速器（详见[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['典型报错与现象', '根因定位', '处理方式'],
          rows: [
            ['导入 Clash 订阅后直接提示 `invalid character`', 'sing-box 官方客户端不解析 YAML，只接受合法 JSON', '向服务商索取原生 sing-box JSON 订阅，或改用支持自动转译的 Karing / Hiddify'],
            ['App 自动升级后旧配置突然无法启动', '新主版本移除了已弃用字段（如旧式 `geoip`/`geosite` 或旧入站参数）', '查看日志报错行，在服务商后台切换新版 sing-box 订阅模板，或按官方迁移文档更新 JSON 字段'],
            ['首次启动卡在下载远程 `.srs` 规则集', '远程规则集托管在 GitHub，直连超时导致内核等待', '为规则集配置镜像源、或给 `download_detour` 指向可用代理出站（或先用本地预置 `.srs`）'],
            ['iOS 端 SFI 切换 Wi-Fi 与 5G 后短暂断网', '网络接口变更时旧连接状态未及时重置或 DNS 缓存滞留', '确保配置开启 `auto_detect_interface: true` 并检查 DNS 策略是否避免了环路解析'],
            ['Linux 服务器运行 `sing-box` 后 SSH 断连', '开启 TUN 全局路由时未放行局域网或 SSH 管理网段', '务必先在 `route.rules` 中置顶 `ip_is_private: true -> direct` 并预留本地控制台回滚通道']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: '为什么很多人说 iOS 上用官方 SFI 比其他客户端更省电、更不易崩溃？',
        a: '因为 iOS 限制 VPN 网络扩展进程的内存上限非常严格（通常仅几十 MB）。官方 SFI 配合编译后的二进制 `.srs` 规则集，相比加载海量明文域名列表能省下大量内存，极少触发系统 OOM 强杀重启。'
      },
      {
        q: 'Windows 上有官方图形版 sing-box 吗？',
        a: '官方图形重点在 Android（SFA）、iOS（SFI）与 macOS（SFM）；Windows 上官方主要提供 CLI 核心二进制文件，因此 Windows 桌面日常使用建议搭配调用 sing-box 内核的 Karing、Hiddify 或 v2rayN。'
      },
      {
        q: '如何避免 App Store / Google Play 自动把 SFA/SFI 升级到大版本导致旧订阅瞬间报错？',
        a: '如果你依赖固定版本的自写 JSON 配置，建议在手机商店关闭自动更新，每次升级前先看一眼 `sing-box` 官方 Release Notes 里的 `Migration` 章节，确认配置兼容后再升级。'
      },
      {
        q: 'sing-box 支持 AnyTLS 或最新协议需要什么条件？',
        a: '需要客户端版本与服务端核心版本号同时满足该协议引入的最低版本要求，且 JSON 配置中出站参数拼写完全符合官方对应版本的文档规范。'
      }
    ]
  }
};

const CLIENT_DEEP_GUIDES_BATCH_3: Record<string, ClientDeepGuide> = {
  shadowrocket: {
    directAnswer:
      '**Shadowrocket（俗称小火箭）** 是 [iOS / iPadOS](/clients/ios/) 端生态覆盖最广、教程最全的商业规则代理客户端：单次买断、极省电、几乎通吃 VLESS / VMess / Trojan / Shadowsocks / Hysteria2 / TUIC / WireGuard 等全部主流协议，且 99% 的跨境服务商都原生提供一键适配订阅与分流配置。如果你的 iPhone 需要一款稳定、轻巧、不折腾且协议覆盖最全的主力工具，Shadowrocket 是稳妥首选；如果你重度依赖桌面端同款 Clash YAML 策略组覆写，可看 Stash 或 Clash Mi；若只需极简免费备用，可看 Karing 或 Hiddify。**安全与合规红线：Shadowrocket 在美国等非国区 App Store 显示为付费应用（非免费软件），请务必使用本人合法注册的外区 Apple ID 购买，绝不可把陌生共享账号登录到系统「设置 → iCloud」，谨防远程锁机勒索！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '自研 iOS 网络扩展引擎与苹果端主流工具取舍',
        paragraphs: [
          '在 iOS 严格的沙盒与 `NEPacketTunnelProvider` 网络扩展内存红线下，客户端能否“后台不崩、切换 Wi-Fi/5G 不卡死、待机不掉电”比界面花哨更重要。Shadowrocket 由 Shadow Launch Technology Limited 长期高频维护，采用自研轻量化网络引擎，内存占用控制极其克制，同时内置了延迟测试、按域名分流、按需自动连接（On Demand）与实时请求抓包日志，兼顾了新手易用性与日常排障效率。',
          '更重要的是它的**协议迭代速度与服务商兼容广度**：无论是传统 Shadowsocks/Trojan，还是新一代 VLESS-Reality、Hysteria2 与 TUIC，Shadowrocket 都在早期迅速跟进支持，免去了许多苹果用户因机场切换协议而被迫重买软件的烦恼。对比 iOS 端其他四款热门工具：'
        ],
        table: {
          headers: ['对比维度', 'Shadowrocket（小火箭）', 'Stash', 'Quantumult X（圈 X）', 'Karing / Clash Mi'],
          rows: [
            ['定价模式', 'App Store 付费买断（以商店实时为准）', 'App Store 付费应用（单价偏高）', 'App Store 付费应用', '开源 / 商店分发（以官方为准）'],
            ['协议覆盖面', '**极全**（VLESS / Hy2 / TUIC / WG 等）', '全（Clash 生态主流协议）', '传统强，部分新协议需核实版本', '全（sing-box / Mihomo 内核）'],
            ['配置体系', '通用节点订阅 + 独立 `.conf` 规则配置', '原生 Clash YAML + 策略组覆写', '独立节点/分流/重写/脚本体系', '内置分流或标准 Clash 配置'],
            ['进阶调试能力', '内置基础请求日志与重写模块', '可视化仪表盘、覆写与脚本强', '**重写、JS 脚本与 MITM 极强**', '聚焦稳定日常分流'],
            ['最适合人群', '90% iPhone/iPad 主力用户首选', '重度 Clash 生态与规则玩家', '有深度重写/调试需求的资深用户', '追求五端一致或低门槛跨端用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: 'App Store 正版核验与“防共享 ID 锁机”安全铁律',
        paragraphs: [
          'iOS 端获取 Shadowrocket 最大的隐患不是软件本身，而是**账号获取渠道与假冒同名 App**。中国大陆区 App Store 无法直接检索到正版 Shadowrocket，因此搜索结果里充斥着图标高度相似的收费山寨应用；此外，部分黑产会用“免费提供已购小火箭共享 Apple ID”为诱饵，一旦你把该账号登录到手机系统 iCloud，对方即可通过「查找我的 iPhone」远程锁定整台设备并勒索赎金。',
          '下载前请务必严格执行以下四条安全核验铁律：'
        ],
        bullets: [
          '**核对唯一正版信息**：在美区等非国区 App Store 搜索 `Shadowrocket`，**务必核验开发者名称为 `Shadow Launch Technology Limited`**、App ID 为 `id932747118`；任何个人开发者或拼写略有差异的“Shadowrockets / 小火箭极速版”一律是假冒付费陷阱。',
          '**严禁登录陌生共享 ID 到系统设置（iCloud）**：强烈建议自行注册本人名下的美区等非国区 Apple ID 并通过正规礼品卡充值购买（具体价格与区域上架状态以您所属 App Store 实时页面为准）。即使切换商店账号，也**只允许在 App Store 应用内部右上角切换**，绝对不能碰系统顶层的「设置 → Apple 账户 / iCloud」。',
          '**拒绝非正规企业签名证书版**：不要通过网页安装来路不明的描述文件或企业签破解版，不仅几天就会掉签闪退，还可能被植入恶意配置。',
          '**iPad 与 Mac（Apple Silicon）复用**：同一本人 Apple ID 买断后，在关联的 iPad 上通常可直接下载，无需重复购买（以商店页实际支持设备为准）。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入、全局路由「配置」模式与按需连接实操',
        paragraphs: [
          '首次打开 Shadowrocket 后，按“导入订阅 → 设置分流 → 测速连接”三步走即可稳定使用，更多细节图文排查可参阅[Shadowrocket iOS 配置与常见故障排查专题](/guides/shadowrocket-ios-setup-troubleshooting/)。',
          '第一步导入订阅：点击首页右上角 `+` 号 →「类型」改为 **`Subscribe`（订阅）** → 在「URL」框粘贴服务商提供的通用或小火箭专用订阅链接 → 填写备注后点击右上角「完成」。随后进入底部「设置 → 订阅」，开启 **打开时更新** 与 **自动后台更新**，确保节点变动后手机自动同步。',
          '第二步设定正确分流模式（最关键）：在首页找到「全局路由（Global Routing）」，务必设为 **配置（Config）**，切勿长期放在「代理（Proxy）」以免国内 App 绕路减速。如果你希望精细分流流媒体或广告，可在底部「配置」标签导入社区或服务商提供的标准规则 `.conf` 文件并设为“使用配置”。',
          '第三步连通性测试与进阶优化：点击首页「连通性测试」，默认采用 TCP 或改在设置中切换为 **CONNECT / ICMP（建议在「设置 → 延迟测试方法」设为 `CONNECT` 更贴近真实握手延迟）**，勾选绿色低延迟节点并拨动顶部连接开关批准系统 VPN 权限。以下参数组合能大幅提升移动网络切换稳定性：'
        ],
        codeBlock: {
          label: 'Shadowrocket 高稳定日常推荐设置项（Settings）',
          code: [
            '首页 → 全局路由:              配置 (Config)   # 严禁日常常开“代理(全局)”',
            '设置 → 延迟测试方法:          CONNECT         # 比纯 TCP 更接近真实可用性',
            '设置 → 订阅 → 打开时更新:     开启',
            '设置 → 按需连接 (On Demand):  按需开启（切 Wi-Fi/5G 时可自动保活重连）',
            '设置 → 隧道 → 回退行为:       默认（若遇局域网设备失联检查本地直连段）',
            '设置 → UDP 转发:              开启（语音/DNS/部分联机需要，视线路支持情况）'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '实时日志验证与 iOS 高频故障排查速查表',
        paragraphs: [
          '开启连接后，点击底部「数据 → 代理日志」或「节点日志」，打开一个国内 App 和一个海外网页，观察匹配规则是否准确标注为 `DIRECT` 与 `PROXY`。这种基于真实日志的核验，能立刻揪出“节点其实不通但图标还亮着 VPN”的假连接状态。',
          '如果遇到全部节点超时或订阅拉取空白，请结合[全节点超时与空订阅排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 解析故障处理](/troubleshooting/dns-error/)逐一排查；手游玩家同时注意：iOS 同一时间仅允许一个 VPN 描述文件活跃，玩外服手游开启专业手游加速器时系统会自动断开 Shadowrocket，两者功能定位不同（详见[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['iOS 常见故障', '核心成因', '修复步骤'],
          rows: [
            ['粘贴订阅后节点列表空白或提示格式错误', '误把“类型”留在了默认节点而非 `Subscribe`，或粘贴了不兼容的纯 YAML 文本', '删除重来，确保类型选 `Subscribe`，并从服务商后台复制通用/Shadowrocket 订阅地址'],
            ['连通性测试全是「超时」，但同网络电脑正常', '延迟测试方法被拦截、手机时间不准，或服务商订阅已失效', '在「设置 → 延迟测试方法」切为 `CONNECT`，校准系统自动时间，更新订阅并直接打开网页实测'],
            ['打开微信/支付宝/国内视频很慢甚至显示海外 IP', '全局路由误选了「代理（Proxy）」或未启用含 CN 绕过的 `.conf` 配置', '将全局路由切回「配置（Config）」，并在底部「配置」页恢复或更新默认直连规则'],
            ['从 Wi-Fi 走到室外切 5G 后直接断网转圈', '底层网络接口切换时旧会话卡死或 DNS 缓存未刷新', '在设置中开启「按需连接」或手动重新拨动一次首页连接开关刷新隧道'],
            ['开启代理后局部 App 提示“无网络连接”', '使用了过期或过激的第三方去广告/MITM 规则误杀业务域名', '先切回 Shadowrocket 默认 `default.conf` 验证，再逐条放行被拦截域名']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Shadowrocket 买完之后，节点也是免费自带的吗？',
        a: '不是！Shadowrocket 只是纯净的第三方网络代理客户端工具，本身不包含任何服务器或跨境节点线路。购买安装后，仍需另行准备合规的网络订阅或自建节点导入才能使用。'
      },
      {
        q: '为什么我开启了 Shadowrocket，顶部显示 VPN，但 Safari 完全打不开网页？',
        a: 'iOS 顶部出现 `VPN` 标志只说明本地虚拟隧道已建立，不代表远程节点连通。请依次检查：是否选到了过期/故障节点、全局路由是否误选了“场景/拦截”、以及当前节点在「日志」中是否报 TLS 握手超时或 DNS 解析失败。'
      },
      {
        q: 'Shadowrocket 的「场景（Scene）」功能有什么用？',
        a: '你可以用它设置基于 Wi-Fi 名称（SSID）的自动化策略，例如连接家里已部署软路由（OpenClash/PassWall2）的 Wi-Fi 时自动切换为直连或暂停接管，出门切回 5G 蜂窝数据时自动开启代理，避免与家里软路由发生双重代理。'
      },
      {
        q: '从别人分享的二维码扫描导入安全吗？',
        a: '扫单节点二维码相对直观，但**切忌扫描来路不明的第三方配置（`.conf`）或 MITM 证书二维码**，恶意配置文件可能篡改你的 DNS 解析或把特定敏感网站流量劫持到第三方代理服务器。'
      }
    ]
  },

  stash: {
    directAnswer:
      '**Stash** 是专为苹果生态（[iOS / iPadOS](/clients/ios/) 及衍生桌面生态）打造的 **Clash 规则兼容商业客户端**，核心优势是完整支持标准 Clash YAML 配置、策略组（Proxy Groups）、可视化覆写（Override）、脚本扩展与详尽的实时流量仪表盘。如果你在电脑端重度使用 Clash Verge Rev 或 Mihomo 生态，希望 iPhone 上直接粘贴同一份 Clash 订阅、原汁原味保留所有策略组与规则逻辑，并且愿意为细腻的原生 UI 与高级覆写能力付费，Stash 非常顺手；如果追求更低买断门槛与全协议极简上手，选 Shadowrocket；若想要免费开源的跨五端 Mihomo 体验，可看 Clash Mi。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '原生 Clash 规则兼容引擎与苹果端定位差异',
        paragraphs: [
          '在 iOS 代理工具阵营里，Shadowrocket 偏向“单节点/订阅池 + 独立 `.conf` 规则”的轻量路线，Quantumult X 偏向自创分流/重写体系，而 **Stash** 精准切中了庞大的桌面端 Clash 用户群体。它直接以标准 Clash / Mihomo YAML 语法为核心语言，支持 `proxy-groups`、`rule-providers`、定时测速、故障回退以及现代新协议（VLESS、Hysteria2、TUIC、WireGuard 等）。',
          '除了忠实执行机场下发的 Clash 订阅外，Stash 最大的工程特色在于**模块化的覆写（Override）体系与实时网络观测仪表盘**。你可以在不修改机场原始订阅的前提下，像装插件一样叠加第三方或自写的覆写模块（例如单独修正某个游戏的直连规则、定制 DNS 策略、微调请求头），并在仪表盘里直观查看每条连接命中的规则、出站耗时与流量占比。'
        ],
        table: {
          headers: ['对比维度', 'Stash', 'Shadowrocket', 'Clash Mi', 'Surge 5'],
          rows: [
            ['定价层级', 'App Store 付费应用（中档商业定价）', 'App Store 付费买断（入门商业定价）', '开源 / 商店分发（以官方为准）', '高价专业商业内购套件'],
            ['Clash YAML 原生度', '**极高**（完整策略组 + 规则集）', '需转换或仅用基础兼容', '极高（内置 Mihomo 内核）', '使用 Surge 专用配置语法'],
            ['覆写与扩展能力', '**强**（可视化 Override + 脚本 + Rewrite）', '中等（模块与脚本支持偏基础）', '基础覆写，侧重轻量日用', '**顶配**（企业级抓包/网关/模块）'],
            ['界面与观测体验', '原生 Swift 精致图表与仪表盘', '实用简洁列表风', '跨五端统一极简风', '专业网络工程师控制台'],
            ['最佳适用人群', '电脑用 Clash、苹果端要原味高级体验', '绝大多数 iOS 性价比主力用户', '跨五端统一界面 Clash 用户', '开发者与重度网络调试玩家']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '官方渠道核验、购买提示与 iOS 账号安全规范',
        paragraphs: [
          'Stash 属于商业付费应用，请务必通过官方网站 **`https://stash.ws/`** 跳转至对应地区 App Store 官方商店页下载购买。实际售价、一次性买断或订阅形式以及各地区上架状态，均以您当前 App Store 页面实时展示为准。',
          '苹果端安装与安全核验要点如下：'
        ],
        bullets: [
          '**核实正版开发者与官方跳转**：直接从 `stash.ws` 点击官方 App Store 链接最稳妥，避免在商店搜索框误点山寨同名高仿 App。',
          '**坚守 Apple ID 安全红线**：使用本人合法注册的外区账号下载购买；**严禁在系统「设置 → iCloud」登录任何陌生共享账号**，彻底杜绝远程锁机风险。',
          '**留意订阅规则体积**：iOS 系统对 Network Extension 内存有硬限制，不要盲目叠加十几个动辄数万条规则的第三方 Override 覆写模块，以免引起扩展进程内存溢出重启。',
          '**审慎安装第三方覆写/MITM 证书**：仅使用来源清晰、代码可读的覆写文件；任何要求安装自签名根证书开启 MITM 解密 HTTPS 的脚本，使用前必须确认其用途与可信度。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: 'Clash 订阅导入、覆写（Override）与规则分流实操',
        paragraphs: [
          '安装完成后，配置过程对熟悉桌面 Clash 的用户几乎零门槛：打开 Stash，在首页点击「配置文件 → 从 URL 下载」，粘贴服务商后台提供的 **Clash / Mihomo 订阅链接**并保存，点击选中该配置文件作为当前活动配置。',
          '回到首页确认出站模式为 **规则模式（Rule）**，点进策略组即可对各地区节点执行延迟测试并选定出口。如果你想在机场订阅更新时不丢失个人自定义分流（比如把家里局域网域名、公司内网或特定游戏平台固定直连），不要直接去改已下载的只读订阅，而是进入「覆写（Override）→ 新建覆写」，粘贴一段简洁的 YAML 覆写片段并启用开关即可：'
        ],
        codeBlock: {
          label: 'Stash 个人直连与 DNS 防漏覆写示例（Override YAML）',
          code: [
            'name: 个人局域网与防漏直连覆写',
            'desc: 保留机场订阅更新能力，叠加私网与常见直连放行',
            'rules:',
            '  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve',
            '  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve',
            '  - DOMAIN-SUFFIX,local,DIRECT',
            'dns:',
            '  fake-ip-filter:',
            '    - "+.lan"',
            '    - "time.*.com"',
            '    - "ntp.*.com"'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '实时请求分析验证与常见故障排查表',
        paragraphs: [
          '启动连接后，点开 Stash 的「请求（Requests）」或「连接（Connections）」视图，实测访问国内与海外网站：每一条请求都会清晰展示命中的规则行（如 `GEOIP,CN` → `DIRECT` 或 `MATCH` → `香港节点`）以及 DNS 解析耗时与节点握手耗时，极易判断卡顿究竟出在本地 DNS 还是跨境节点。',
          '遇到全节点失联或域名解析异常，可同步参考[节点全超时与订阅拉取失败排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 故障排查指南](/troubleshooting/dns-error/)；同时提醒：Stash 同样是通用代理客户端而非手游专用加速器，竞技游戏请认清[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)，切忌与加速器抢占 iOS VPN 通道。'
        ],
        table: {
          headers: ['典型问题', '高频根因', '标准化解决动作'],
          rows: [
            ['导入订阅报错“配置不合法”', '粘贴了纯 V2Ray Base64 链接，或订阅含 Stash 未实现的实验性扩展字段', '到服务商面板复制标准 Clash / Mihomo 订阅 URL；若含特殊字段可联系服务商切换兼容模板'],
            ['开启多个覆写模块后连接频繁自动断开', '过多巨型规则集/脚本突破 iOS 网络扩展内存上限导致系统强杀', '逐一关闭非必要覆写模块与超大广告规则集，保留精简核心分流规则即可恢复稳定'],
            ['家里开了 OpenWrt 软路由，手机连 Wi-Fi 后上不了网', '手机 Stash 与路由器 OpenClash 形成双重 Fake-IP 冲突', '在 Stash 设置中配置 SSID 规则：连上自家特定 Wi-Fi 时自动切换为直连或关闭接管'],
            ['节点测速全是超时，但电脑同订阅正常', '订阅未及时更新、测速 URL 受阻或节点协议需更新 Stash 版本', '在商店更新 Stash 至最新版，手动下拉刷新订阅，并在设置中更换测速 URL 验证'],
            ['部分银行或政务 App 无法打开', 'App 启用了强代理检测或域名未纳入国内直连规则', '在「请求」日志中找到该 App 请求的域名，通过覆写将其精准加入 `DIRECT`']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: '已经买了 Shadowrocket，还有必要再花钱买 Stash 吗？',
        a: '如果你在手机上只是日常稳定连节点、不需要复杂的 Clash 策略组嵌套和覆写模块，Shadowrocket 已经完全足够，没必要重复花钱；只有当你深度依赖桌面 Clash 规则生态并希望在 iOS 上获得精致的仪表盘与覆写体验时，Stash 才物有所值。'
      },
      {
        q: 'Stash 可以直接套用电脑 Clash Verge Rev 的机场订阅链接吗？',
        a: '绝大多数情况下完全可以直接粘贴使用！因为两者均遵循标准 Clash / Mihomo YAML 语法，不过仍建议留意服务商是否专门标注了“Stash 兼容订阅”以获得最佳协议适配。'
      },
      {
        q: '为什么 Stash 里开启了 HTTPS 解密（MITM）后，部分 App 反而打不开了？',
        a: '现代金融、支付和大型社交 App 普遍启用了证书锁定（SSL Pinning），一旦被本地 MITM 证书拦截就会直接拒绝连接。非专业调试场景请务必关闭 MITM，或严格限定仅对极少数明确域名生效。'
      },
      {
        q: 'Stash 支持像 Shadowrocket 那样切 Wi-Fi 自动关闭代理吗？',
        a: '支持。Stash 提供基于网络环境（Wi-Fi SSID）的策略或按需连接能力，非常适合家里已经部署 OpenWrt 软路由、仅在出门使用 5G 或公共 Wi-Fi 时才需开启手机端代理的用户。'
      }
    ]
  },

  'quantumult-x': {
    directAnswer:
      '**Quantumult X（圈 X）** 是 [iOS / iPadOS](/clients/ios/) 端极具口碑的**进阶规则分流、HTTP 重写（Rewrite）、JavaScript 脚本与自定义 DNS 网络调试工具**，属于 App Store 付费商业应用。Quantumult X 最擅长把复杂的策略组图标美化、自动化签到/重写脚本、精细分流与抓包分析融为一体；但**Quantumult X 的配置门槛显著高于 Shadowrocket 与 Karing，且对 VLESS / Hysteria2 等新一代协议的参数支持度必须以当前正式版说明为准**。如果你只是想导入订阅安稳上网，新手直接选 Shadowrocket、Karing 或 Clash Mi 会轻松十倍；切忌随意导入来路不明的第三方 MITM 根证书与加密脚本。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '高度模块化引擎定位：为什么它更偏向“进阶折腾玩家”',
        paragraphs: [
          '与“粘贴一条链接直接开跑”的现代 Clash 或 sing-box 客户端不同，Quantumult X 的配置文件（`Quantumult X.conf`）被清晰拆分为 `[general]`、`[dns]`、`[policy]`、`[server_remote]`（远程节点资源）、`[filter_remote]`（远程分流规则）、`[rewrite_remote]`（重写资源）与 `[mitm]` 等独立区块。',
          '这种设计让资深苹果玩家如鱼得水：你可以把节点来源、分流规则、策略组图标与重写脚本彻底解耦，换服务商时只改一行 `[server_remote]`，整套精心打磨多年的分流与脚本体系丝毫不受影响。但对只想快速连网的新手而言，这种高度自由反而意味着“少配一段分流规则就全走直连/全走代理”的挫败感。对比 iOS 主流客户端差异如下：'
        ],
        table: {
          headers: ['对比维度', 'Quantumult X（圈 X）', 'Shadowrocket', 'Stash', 'Surge 5'],
          rows: [
            ['核心强项', '**Rewrite 重写、JS 脚本、精细策略组**', '全协议覆盖 + 轻快省心', '原生 Clash YAML + 覆写仪表盘', '企业级网络调试 + 网关'],
            ['上手门槛', '**高**（需理解节点/分流/重写分层）', '低至中等', '中等（熟悉 Clash 即可）', '高'],
            ['新协议适配节奏', '较保守（新协议参数需核验当前正式版）', '**极快**（VLESS/Hy2/TUIC 全覆盖）', '快（紧跟 Clash/Mihomo 生态）', '商业规范（部分新协议需核对）'],
            ['配置格式', 'Quantumult X 专属 `.conf` 体系', '通用节点 + `.conf`', '标准 Clash YAML', 'Surge 专属 `.conf`'],
            ['最适合人群', '爱折腾重写/脚本/高度定制分流的资深用户', '绝大多数 iOS 日常主力用户', '电脑 Clash 生态同步用户', '专业开发者与抓包工程师']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '正版付费渠道、协议兼容前置核查与 MITM 安全红线',
        paragraphs: [
          '在决定购买 Quantumult X 之前，请先做两件必检动作：第一，**确认你的服务商提供的核心协议在 Quantumult X 当前正式版支持清单内**（例如部分服务商主推特定参数的 Hysteria2 或 VLESS-Reality 节点，务必先查清圈 X 当前版本是否原生兼容，避免买完发现节点导入空白）；第二，通过非国区 App Store 正版页面（App ID `id1443988620`）用本人账号购买，严禁把陌生共享 ID 登录进系统 iCloud。',
          '此外，圈 X 社区流传着海量第三方“懒人配置”和重写脚本，安全使用必须守住以下红线：'
        ],
        bullets: [
          '**严禁盲目信任来源不明的 MITM 根证书与重写脚本**：启用 MITM 意味着解密设备上的 HTTPS 通信。如果你从陌生网盘或匿名群导入含隐藏混淆 JS 的重写脚本，存在账号 Cookie、鉴权 Token 甚至隐私数据外泄的风险。',
          '**确认售价与区域上架以实时商店页为准**：Quantumult X 属于非国区 App Store 付费软件，不提供所谓免费破解直装版，远离任何要求安装描述文件的第三方下载站。',
          '**备份个人配置文件**：圈 X 的核心资产是你维护好的配置文件，建议开启 iCloud 同步并在大改配置前导出本地副本，防止误删重写与策略组。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '节点资源、分流规则与策略组绑定核心实操',
        paragraphs: [
          '圈 X 初次配置遵循清晰的“三层装配”顺序，切记不要只导入了节点资源却忘了配置分流规则：',
          '第一层导入节点：点击右下角风车图标进入设置 →「节点 → 资源（`server_remote`）」→ 右上角 `+`，输入标签名称与服务商提供的 **Quantumult X 专用订阅链接**（若服务商只提供通用链接，需确认资源解析器设置正确），点击右上角勾选保存并拉取节点。',
          '第二层装配分流与策略组：在「分流 → 资源（`filter_remote`）」中添加经过核验的国内外分流规则（确保包含中国大陆直连规则与最终兜底规则 `final`），并在「策略」中将分流标签绑定到你刚才导入的节点资源组。',
          '第三层确认运行模式：返回主页长按右下角风车图标，确认运行模式处于 **规则分流（彩色图标）**，而非「全部直连」或「全部代理」。以下是精简安全的圈 X 配置核心结构示意：'
        ],
        codeBlock: {
          label: 'Quantumult X 最小可用安全配置结构参考（仅示意核心区块）',
          code: [
            '[general]',
            'network_check_url=http://www.gstatic.com/generate_204',
            'geo_location_checker=http://ip-api.com/json/?lang=zh-CN',
            '',
            '[dns]',
            'server=223.5.5.5',
            'server=119.29.29.29',
            '',
            '[policy]',
            'static=Proxy, direct, img-url=https://raw.githubusercontent.com/...',
            '',
            '[filter_local]',
            'geoip, cn, direct',
            'final, Proxy'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '网络活动观测与圈 X 高频故障排查表',
        paragraphs: [
          '开启连接后，点击主页的「网络活动（Network Activity）」即可实时查看每条域名请求命中的策略、目标 IP 与耗时；如果发现节点有响应但网页持续加载失败，可同时对照[节点全超时排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)与[DNS 解析异常排查](/troubleshooting/dns-error/)。',
          '同样需明确边界：Quantumult X 是高阶分流与脚本工具，不是专用游戏加速器（详见[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)），开启手游加速器时请先关闭圈 X 以免系统 VPN 通道互抢。'
        ],
        table: {
          headers: ['典型故障现象', '高频诱因', '解决措施'],
          rows: [
            ['导入服务商订阅后提示 0 个有效节点', '粘贴了 Clash YAML 格式，或订阅中全是当前版本暂不支持的新协议（如特定 Hy2/VLESS 参数）', '改复制服务商提供的 Quantumult X 专用订阅；核实协议兼容清单，若服务商主打新协议建议换用 Shadowrocket 或 Karing'],
            ['节点连上了，但所有国内网站都走代理变慢', '仅导入了 `[server_remote]` 而未配置 CN 直连分流规则，或运行模式误设为“全部代理”', '长按风车确认切回「规则分流」，并在 `[filter_local]` / `[filter_remote]` 补齐 `geoip, cn, direct` 与国内域名直连'],
            ['启用某第三方重写后 App 闪退或无法登录', 'MITM 触发目标 App 的证书锁定（SSL Pinning）或重写脚本已过时失效', '立刻关闭对应重写条目，将该 App 域名从 `[mitm] hostname` 中剔除后重启连接'],
            ['更新远程分流/重写资源一直失败', '托管在 GitHub 的资源直连超时，未开启资源更新走代理', '先手动连上一个可用节点，再进入资源列表下拉更新或开启资源更新走代理选项'],
            ['后台偶发自动断开', '加载了过于庞大的分流规则与多条重型 JS 脚本撑爆 iOS 内存限制', '精简重复的远程规则集与不必要的重写脚本，只保留真正需要的分流规则']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: '圈 X 的“资源解析器”是什么，新手需要自己写吗？',
        a: '资源解析器是圈 X 支持通过 JS 把非原生格式（如 Clash/通用订阅）转换为圈 X 格式的插件。但第三方解析器容易随上游格式变动失效，最稳妥的做法仍是优先使用服务商直接提供的 Quantumult X 专用订阅链接。'
      },
      {
        q: '如果我的主力机场已经全面切到 VLESS-Reality 和 Hysteria2，还适合买圈 X 吗？',
        a: '购买前务必先查清 Quantumult X 当前 App Store 正式版对服务商具体协议与传输层参数的完整支持情况；如果服务商明确推荐 Shadowrocket、Stash、Karing 或 Clash Mi，建议优先顺应服务商官方适配生态，避免花冤枉钱。'
      },
      {
        q: '怎么安全判断一个网上分享的圈 X 懒人配置能不能用？',
        a: '最基本的安全原则是：只用可读的明文分流规则，**不要直接导入别人打包好的、带陌生 `[mitm]` 证书主机名和混淆加密 JS 脚本的“全家桶配置”**，更不要把个人节点订阅贴进不明来源的在线转换站。'
      },
      {
        q: 'Quantumult X 支持给局域网里的电脑或 PS5 当代理网关吗？',
        a: '圈 X 定位是 iOS 端工具，虽有基础 HTTP 局域网代理共享能力，但远不如 macOS 的 Surge Mac 或 OpenWrt 软路由稳定，且无法解决主机 UDP FullCone 联机问题。'
      }
    ]
  },

  surge: {
    directAnswer:
      '**Surge 5（[iOS / iPadOS](/clients/ios/)）与 Surge Mac（[macOS](/clients/macos/)）** 是苹果生态定位最高阶的**商业级专业网络调试、抓包分析与代理网关套件**。除了极致的规则分流与稳定度，Surge 系列还独具 HTTP/HTTPS 深度抓包、请求性能分析、**Surge Ponte（点对点内网穿透回连）**以及 **Surge Mac 局域网增强网关（DHCP 接管）**能力。但必须直白提醒两件事：**第一，Surge 属于高价专业商业工具（Surge 5 含应用内购买，Surge Mac 采用官网商业授权，定价远高于普通客户端）；第二，购买前务必先核对协议支持清单（部分服务商仅提供 VLESS 时需确认兼容现状）**。普通日常上网用户选 Shadowrocket / Clash Verge Rev 性价比高得多；Surge 真正适合苹果生态开发者、网络工程师和有 Mac 软路由替代需求的重度用户。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '商业级网络调试引擎：超越普通代理工具的能力边界',
        paragraphs: [
          '把 Surge 单纯看作一个“翻墙客户端”其实是严重低估了它的工程定位。对 iOS/macOS 开发者、全栈工程师和家庭网络折腾玩家而言，Surge 本质上是把 **Charles/Proxyman 级抓包分析 + 企业级规则路由 + 零公网 IP 内网穿透（Ponte）+ 轻量软路由网关（Mac Gateway）** 打包进了原生苹果体验中。',
          '在核心稳定性上，Surge 团队对苹果系统底层网络栈（Network Extension、UTUN、DNS-over-HTTPS/QUIC、TLS 握手优化）的打磨堪称标杆，长期运行数月极少出现内存泄漏或网络接口切换假死。不过在协议策略上，Surge 倾向支持经过充分工程评估的协议（Shadowsocks、VMess、Trojan、自研 Snell、Hysteria2、TUIC、WireGuard 等），对部分社区快速演进的协议（如特定 VLESS 变体）取舍非常克制。对比苹果端主流方案如下：'
        ],
        table: {
          headers: ['对比维度', 'Surge 5 / Surge Mac', 'Stash', 'Clash Verge Rev（Mac）', 'Shadowrocket（iOS）'],
          rows: [
            ['定价定位', '**高价商业专业工具（IAP / 官网授权）**', '中档商业买断/付费', '开源免费', '入门一次性买断'],
            ['核心差异化能力', '**深度抓包、Ponte 回家、Mac 网关模式**', 'Clash 策略组 + 覆写仪表盘', '跨三端 Mihomo 开源生态', '轻快全协议覆盖'],
            ['主机/局域网接管', '**Surge Mac 支持 DHCP/网关接管**', '无完整软路由网关定位', '仅基础允许局域网 HTTP/SOCKS', '仅基础局域网共享'],
            ['协议覆盖提醒', 'Snell/SS/VMess/Trojan/Hy2/TUIC/WG（**购买前核验 VLESS 兼容**）', '广泛覆盖 Mihomo 协议', '完整覆盖 Mihomo 协议', '几乎覆盖全部主流协议'],
            ['最适合人群', '开发者、网络工程师、重度苹果全家桶玩家', 'Clash 生态苹果用户', '绝大多数 macOS 性价比用户', '绝大多数 iOS 日常用户']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '正版授权渠道、协议核验与避坑前置检查',
        paragraphs: [
          '正版 Surge 的唯一官方入口是 **`https://nssurge.com/`**（macOS 客户端下载与商业授权购买）以及 App Store 官方 **Surge 5** 页面（应用本身可下载体验基础功能，核心高级特性通过应用内购买解锁）。售价、版本升级政策与授权设备数请一律以官网与 App Store 实时页面为准。',
          '掏钱购买正版授权前，请务必先完成这四项硬核前置检查：'
        ],
        bullets: [
          '**核对服务商协议清单（重点！）**：如果你的主力订阅服务商**只提供 VLESS（尤其是 VLESS-Reality）节点**，请务必先到 Surge 官方文档查阅当前大版本对对应协议的支持边界，切忌先买高价授权再发现手头节点全用不了。',
          '**确认是否真需要高级功能**：如果你只是刷网页、看视频、查资料，从不抓包、不用 Mac 当局域网网关、也不用 Ponte 远程访问家里 NAS，那么免费开源的 Clash Verge Rev（Mac）+ Shadowrocket（iOS）能省下可观预算。',
          '**区分 iOS 与 macOS 授权独立性**：Surge 5（iOS/iPadOS）与 Surge Mac（macOS）的授权体系相互独立，跨设备规划预算前请在官网核对授权条款。',
          '**拒绝盗版破解与非法合租授权**：非官方破解版不仅破坏代码签名导致无法启用 macOS 增强模式系统扩展，还极易暗藏窃密后门。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '托管配置（Managed Profile）、Mac 网关模式与主机联机实操',
        paragraphs: [
          'Surge 提供了非常优雅的 **托管配置（Managed Profile）** 机制：在「配置 → 从 URL 下载配置」粘贴服务商提供的 Surge 专用订阅地址，后续即可一键更新而保留本地策略组选择。若你需要叠加自定义规则、DNS 调优或内部服务映射，只需新建 `.sgmodule` 模块挂载即可，完全解耦。',
          '很多主机玩家关注 **Surge Mac 充当局域网网关（Gateway Mode）给 PS5 / Xbox / Switch 联机**。实操逻辑是：把 Mac 用有线网口接入主路由器并固定局域网静态 IP，开启 Surge Mac 的「增强模式（Enhanced Mode）」与「网关模式（Gateway）」，然后在 PS5/Switch 的手动网络设置中将「默认网关」与「DNS」指向这台 Mac 的局域网 IP（避免粗暴全局接管全家人的电视和手机）。',
          '但必须戳破一个常见误区：**Surge Mac 网关本身只负责把主机流量精准分流到指定节点，主机最终能否拿到 NAT Type A / Open，完全取决于所选代理节点是否真正支持 UDP FullCone 转发以及节点到游戏服务器的真实物理延迟**。以下是 Surge 局域网网关配置的关键检查参数：'
        ],
        codeBlock: {
          label: 'Surge 配置关键参数核查（兼容主机/局域网网关排障）',
          code: [
            '[General]',
            'loglevel = notify',
            'ipv6 = false',
            'skip-proxy = 127.0.0.1, 192.168.0.0/16, 10.0.0.0/8, 172.16.0.0/12, localhost, *.local',
            'always-real-ip = *.stun.*.*, xbox.*.microsoft.com, *.playstation.net, *.nintendo.net',
            'udp-policy-not-supported-behaviour = REJECT',
            '',
            '[Rule]',
            '# 示例：按局域网静态 IP 将特定主机设备路由至支持 UDP FullCone 的专属策略组',
            'SRC-IP,192.168.1.50,GameConsoleGroup',
            'GEOIP,CN,DIRECT',
            'FINAL,Proxy'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: 'Surge 仪表盘排障与常见工程异常速查表',
        paragraphs: [
          'Surge 的「仪表盘（Dashboard）」与「最近请求」是全行业体验最好的排障界面之一：点开任意一条失败请求，从 DNS 解析耗时长短、是否命中 `always-real-ip`、TCP/UDP 握手报错到 TLS 证书信息全透明展示。结合[节点全超时排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)、[DNS 故障排查](/troubleshooting/dns-error/)与[软路由配置指南](/guides/soft-router-setup/)，绝大多数疑难杂症都能分钟级定位。',
          '涉及竞技网游时，仍请客观看待[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)：如果常用节点不支持 UDP 转发或跨境抖动大，Surge Mac 再强也无法凭空变出低延迟专线。'
        ],
        table: {
          headers: ['故障现象', '根因分析', '修复方案'],
          rows: [
            ['导入服务商链接提示大量节点被跳过或无法识别', '订阅中混杂了 Surge 当前版本不支持的协议参数，或格式不是标准 Surge 配置', '向服务商索取 Surge 专用托管订阅，或核对节点协议清单（避开不兼容协议）'],
            ['开启 Surge Mac 网关后 PS5/Switch 提示 NAT 严格（Type 3 / D）', '代理节点不支持 UDP FullCone、Fake-IP 干扰 STUN 探测，或路由器存在双层 NAT', '将主机 STUN/游戏域名加入 `always-real-ip`，核实节点支持 UDP FullCone，并检查光猫桥接状态'],
            ['Mac 休眠后连着它网关的电视或主机全断网', 'Mac 进入深度睡眠导致转发中断', '在 macOS 电池/节能设置中开启“防止自动进入睡眠”，或用常开低功耗 OpenWrt 软路由替代'],
            ['启用 MITM 抓包后部分开发工具或 App 报证书不受信任', '未正确信任 Surge CA 根证书，或目标应用启用了强制 SSL Pinning', '仅对需要调试的明确域名加入 `mitm-hostname`，切勿用通配符全局解密'],
            ['iOS 端 Surge 5 提示部分模块不可用', '处于免费基础版未解锁对应 Pro 功能，或模块语法要求更高版本号', '核对当前内购授权等级与官方模块文档版本要求']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Surge 的自研协议 Snell 有什么优势？',
        a: 'Snell 是 Surge 团队专为自有生态设计的轻量加密代理协议，配置极简且与 Surge 客户端协同优化极佳；缺点是生态较封闭，绝大多数主流商业机场默认不提供 Snell，通常用于技术用户自己部署在海外 VPS 上。'
      },
      {
        q: '用闲置的 Mac mini 跑 Surge Mac 网关，和专门买一台 OpenWrt 软路由比哪个好？',
        a: '如果你本来就有常开机的 Mac mini 且熟悉 Surge 生态，Surge Mac 的图形化观测、抓包与远程配置体验远超传统 OpenWrt LuCI 界面；但从长期低功耗（几瓦电费）、网口吞吐与断电自启可靠性看，独立硬件软路由（OpenClash/PassWall2/HomeProxy）更像一台省心家电。'
      },
      {
        q: 'Surge Ponte 内网穿透需要公网 IP 吗？',
        a: '在满足官方穿透网络条件（如非最严苛对称 NAT 或配合中继策略）下，Surge Ponte 可以实现无需固定公网 IP 直接安全访问家里的 Mac 局域网设备与 NAS，这也是很多重度用户愿意为 Surge 付费的核心理由之一。'
      },
      {
        q: '为什么 Surge 建议把 `ipv6` 默认关闭排查网络问题？',
        a: '许多跨境线路或运营商家庭宽带的 IPv6 国际出口绕路严重，且容易引发 DNS 解析返回 AAAA 记录却连不上的假超时；在确认全链路 IPv6 质量前，关闭它往往能立刻消除莫名其妙的网页加载卡顿。'
      }
    ]
  },

  streisand: {
    directAnswer:
      '**Streisand** 是 [iOS / iPadOS](/clients/ios/) 平台上一款定位轻便的**免费/含基础内购系多协议代理客户端**（底层覆盖 Xray / sing-box 系常见能力，支持 VLESS、VMess、Trojan、Shadowsocks、Hysteria、WireGuard 等协议）。如果你刚注册好非国区 Apple ID、暂时不想花钱买 Shadowrocket 或 Stash，只想先低门槛验证手里的 VLESS / Hysteria 节点通不通，或者留一款轻度备用工具，Streisand 是实用选项；但如果你追求深度分流、稳定长期高频更新与完备中文教程生态，主力仍更建议选择 Shadowrocket、Karing 或 Clash Mi。**下载前务必核对 App Store 实时免费功能范围与隐私声明。**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '多协议轻量定位与 iOS 免费/付费阵营对比',
        paragraphs: [
          '在 iOS 商店里，老牌优质代理客户端几乎清一色采用付费买断模式，这让很多只想先测试一下节点可用性、或偶尔出差临时用一下的轻度用户望而却步。Streisand 正是切中了“**外区 App Store 零付费门槛体验 VLESS / Hysteria 多协议**”的实用需求。',
          '它的界面风格简洁直观，保留了订阅 URL 导入、剪贴板导入单节点链接、二维码扫描以及基础的路由分流开关，去掉了复杂的重写脚本与重型调试面板。不过相比商业巨头 Shadowrocket 或全平台开源的 Karing / Hiddify，Streisand 在复杂分流策略组、中文排障文档丰富度以及高并发稳定性上相对朴素，定位更贴近**轻量入门与备用客户端**。'
        ],
        table: {
          headers: ['对比维度', 'Streisand', 'Karing', 'Shadowrocket', 'OneClick'],
          rows: [
            ['获取成本', 'App Store 免费/内购（以商店为准）', '开源 / 商店分发（以官方为准）', 'App Store 付费买断', 'App Store 免费（基础）'],
            ['现代协议覆盖', '**较好**（支持 VLESS / Hysteria / WG）', '**极全**（sing-box 全栈）', '**极全**（高频更新）', '偏基础（缺 VLESS/Hy2）'],
            ['分流路由深度', '基础路由分流（需手动确认配置）', '可视化规则向导完善', '高度成熟的 `.conf` 分流生态', '非常基础'],
            ['跨设备一致性', '仅 iOS 生态', '五大系统全统一', '仅 iOS / iPadOS', '仅 iOS'],
            ['推荐角色', '零预算测试 VLESS / 轻度备用', '跨端免费主力优选', 'iOS 商业主力首选', '仅传统基础协议备用']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: 'App Store 正版核验与隐私合规提示',
        paragraphs: [
          '下载 Streisand 需通过对应非国区 App Store 正版页面（App ID `id6450534064`）。由于免费代理工具在应用商店容易遭遇功能策略调整或上架变动，安装前请留心以下四点：'
        ],
        bullets: [
          '**核实实时免费范围与内购项**：App Store 免费应用后续可能调整基础免费功能与高级订阅边界，下载前在商店页底部展开「App 内购买项目」与近期版本更新日志核对清楚。',
          '**核验 App 隐私声明**：点开商店页的「App 隐私」卡片，确认不存在异常收集定位、通讯录或跨 App 追踪权限；任何代理软件只需要网络与相机（扫码）权限。',
          '**坚决远离陌生共享 Apple ID 登录 iCloud**：务必使用自己名下的非国区 Apple ID 安装，保障设备控制权。',
          '**认准官方链接防李鬼**：使用与官方 App ID 匹配的商店页，勿被搜索广告位推送的“VPN 加速器”诱导订阅按周扣费的高价套壳软件。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入与中国大陆直连路由（Routing）设置实操',
        paragraphs: [
          'Streisand 刚装好时默认往往没有替中国大陆用户配好完整的直连分流，直接连上很容易出现“国内 App 变慢、淘宝定位飘到海外”。请务必按以下顺序完成配置：',
          '第一步导入节点：点击首页右上角 `+` 号，如果你拿的是通用（V2Ray / Base64）订阅链接，选择「手动输入 / 从剪贴板导入订阅」粘贴 URL 并开启自动更新；如果只有一条 `vless://` 或 `hy2://` 节点链接，复制后点「从剪贴板导入」即可识别。',
          '第二步配置分流路由（极其关键）：进入底部「设置（Settings）→ 路由（Routing）」，确保开启路由分流，并将国内直连规则集（如 GeoIP CN / GeoSite CN 绕过局域网与大陆）设为直连（Direct），同时在「资产（Assets）」中更新一次 GeoIP/GeoSite 规则文件。',
          '第三步选点启动：回到首页点击测速，挑选有正常毫秒响应的节点，点击顶部电源开关并同意添加 iOS 系统 VPN 配置即可启用。以下设置清单可供核对：'
        ],
        codeBlock: {
          label: 'Streisand 首次配置核对清单（iOS Settings）',
          code: [
            '1. 导入类型核对:  优先使用通用/V2Ray 订阅或单条 VLESS/Trojan/Hy2 分享链接',
            '2. 路由 (Routing): 开启分流 -> 启用绕过局域网 (Private) 与中国大陆 (CN)',
            '3. 规则资产更新:  进入 Assets 更新 GeoIP / GeoSite，避免旧规则漏判国内域名',
            '4. DNS 检查:      如遇国内网站解析缓慢，核对直连 DNS 与远程 DNS 分离设置',
            '5. 流量探测:      开启 Sniffing（域名嗅探），提高基于域名的分流命中率'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '连通性验证与常见异常排查表',
        paragraphs: [
          '开启连接后，先打开一个国内测速或门户页检查打开速度与 IP 归属，再测试目标海外网站。若发现所有节点均无法连通或订阅更新失败，可结合[全节点超时排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)与[DNS 解析故障手册](/troubleshooting/dns-error/)逐一排查；游戏玩家请记住通用代理与专业手游加速器的定位区别（详见[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['异常症状', '常见成因', '解决办法'],
          rows: [
            ['连接后国内视频、外卖、银行 App 明显变慢', '未启用「设置 → 路由」中的大陆直连规则，全部流量走了海外节点', '在 Routing 中启用 Bypass CN / LAN 规则，更新 Geo 资产文件后重连'],
            ['粘贴服务商订阅后没有任何节点出现', '粘贴了标准 Clash YAML 链接而非通用订阅，或订阅地址在当前网络直连超时', '前往服务商后台复制“通用 / V2Ray”订阅链接；若只想直接用 Clash 订阅请换用 Clash Mi 或 Stash'],
            ['节点能连但部分 Hysteria2 节点报错', '旧版协议参数（Hysteria v1 vs v2）或传输层扩展字段不匹配', '检查 Streisand 是否已更新到 App Store 最新版本，并核对节点配置字段完整性'],
            ['后台切回来经常发现连接已断', 'iOS 内存限制或蜂窝/Wi-Fi 切换未自动重连', '精简过大规则文件，切网后手动重连，或作为重度主力时转向 Shadowrocket / Karing'],
            ['测速显示超时但其实能打开网页', '测速目标 URL 被临时阻断或测速协议方式受限', '在设置中更换延迟测试 URL（如 `generate_204`），以实际打开目标页面为准']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'Streisand 和 Karing 都在外区 App Store 可用，新手选哪款更省心？',
        a: '如果你希望首次启动有清晰的新手分流向导、且想同时在 Windows/Android/Mac 上用同一套界面，优先选 **Karing**；如果你只需要在 iPhone 上临时快速贴一条 VLESS 链接做轻量测试或备用，Streisand 同样直观好用。'
      },
      {
        q: 'Streisand 可以直接导入 Clash 的 YAML 订阅链接吗？',
        a: '它的原生优势在通用节点链接与 V2Ray/sing-box 系订阅，对含复杂策略组与覆写语法的 Clash YAML 订阅兼容度不如原生 Clash 客户端。用 Clash 订阅建议直接选 Clash Mi 或 Stash。'
      },
      {
        q: '为什么在国区 App Store 搜不到 Streisand？',
        a: '绝大多数第三方代理客户端在中国大陆区 App Store 均不提供上架，需使用本人合规注册的非国区（如美区）Apple ID 切换商店下载。'
      },
      {
        q: 'Streisand 能用来玩海外服竞技手游降延迟吗？',
        a: '不建议抱此期待。它是通用代理工具，能否流畅联机完全取决于接入节点的物理路由与 UDP 稳定性，竞技手游降延迟与防丢包请优先评估合规专用手游加速器。'
      }
    ]
  },

  potatso: {
    directAnswer:
      '**Potatso（含历史上常见的 Potatso Lite 脉络）** 是早期 [iOS / iPadOS](/clients/ios/) 平台非常出名的轻量代理工具，但**在当前协议格局下必须明确 Potatso 的历史与兼容边界：Potatso 属于 `Legacy / Basic` 传统基础协议客户端，仅面向 Shadowsocks、SSR、SOCKS5 与 HTTP(S) 等老式代理协议，完全不支持 VLESS、VMess、Trojan、Hysteria2 或 TUIC 等现代主流协议！**如果你只是连接公司或自建的传统 Shadowsocks / SOCKS5 代理，Potatso 依然小巧够用；但**如果你使用的是现代跨境服务商提供的 VLESS / Trojan / Hysteria2 订阅，请直接跳过 Potatso，选用 [Shadowrocket](/clients/shadowrocket/)、[Stash](/clients/stash/)、[Karing](/clients/karing/) 或 [Hiddify](/clients/hiddify/)**。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '传统协议时代定位与现代 iOS 客户端代差对比',
        paragraphs: [
          '很多老教程或十年前的收藏夹里至今仍写着“iPhone 免费代理推荐 Potatso”，导致不少新手下载安装后发现“把机场订阅链接贴进去完全没反应、报错或节点为空”。这并不是你的网络或操作出了错，而是**协议代际已经彻底更迭**。',
          'Potatso 诞生并流行于 Shadowsocks / SSR 主导的早期阶段，其核心引擎只围绕传统 Shadowsocks、SOCKS5 和 HTTP(S) 代理构建。而如今绝大多数主流服务商和自建方案已经全面转向抗检测能力更强、传输效率更高的 **VLESS-Reality、Trojan、VMess 与 Hysteria2**，老引擎根本无法解析这些现代节点。以下对照能帮你一眼判断是否应该跳过它：'
        ],
        table: {
          headers: ['对比维度', 'Potatso（Legacy / Basic）', 'Shadowrocket', 'Karing', 'Hiddify'],
          rows: [
            ['支持协议范围', '**仅 Shadowsocks / SSR / SOCKS5 / HTTP(S)**', '全现代协议 + 传统协议', '全现代协议（sing-box）', '全现代协议（sing-box）'],
            ['VLESS / Trojan / Hysteria2', '**完全不支持**', '完整支持', '完整支持', '完整支持'],
            ['维护与迭代状态', '基础维持，偏存量传统场景', '高频持续更新', '活跃跨五端维护', '活跃跨五端维护'],
            ['规则分流能力', '基础黑白名单规则', '高度成熟完善', '可视化多格式规则', '按 Region 一键分流'],
            ['明确选型结论', '**仅限纯 SS / SOCKS5 存量用户**', '现代主力付费首选', '现代跨端优选', '现代新手极简优选']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: '安装前置核验：先查节点协议，再决定要不要下载',
        paragraphs: [
          '避免白费时间的最有效办法，是在打开 App Store 之前先花 10 秒核对你的服务商或自建节点协议类型。',
          '请严格对照以下核验点执行：'
        ],
        bullets: [
          '**第一步核对协议前缀**：如果你拿到的节点链接以 `vless://`、`vmess://`、`trojan://`、`hysteria2://`、`hy2://` 或 `tuic://` 开头，**立刻放弃安装 Potatso**，直接转向 Shadowrocket / Karing / Clash Mi / Hiddify。',
          '**仅在确认属于兼容协议时安装**：只有当你的代理明确是传统 `ss://`（Shadowsocks，且加密方式为常规受支持算法）、局域网或内网 `SOCKS5` / `HTTP(S)` 代理时，才通过官方 App Store 页面（App ID `id1239860606`）下载。',
          '**警惕商店内购与仿冒软件**：Potatso 在 App Store 存在基础免费与内购/付费分级，以所属地区商店实时展示为准；同样切勿使用来路不明的共享 Apple ID 登录系统 iCloud。',
          '**不要把现代机场节点强行“降级”迁就老客户端**：早期明文特征明显的传统协议在复杂跨境网络中抗干扰能力较弱，为了迁就一个老 App 放弃现代协议得不偿失。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '存量传统协议（SS / SOCKS5）录入与基础分流实操',
        paragraphs: [
          '如果你确有连接公司内部 SOCKS5 跳板、本地测试代理或传统 Shadowsocks 节点的存量需求，Potatso 的配置过程非常简洁：',
          '打开应用点击「添加代理（Add Proxy）」，选择「手动输入（Manual）」或「扫码（QR Code）」；如果是 SOCKS5/HTTP 代理，依次填入服务器 IP/域名、端口与鉴权用户名密码；如果是 Shadowsocks，则选择加密方式并填入密码。保存后在首页「智能路由（Smart Routing）」确认启用了国内/局域网直连基础规则，再点击底部播放/启动按钮授予 iOS VPN 权限即可运行。',
          '如果你发现手头是现代跨境服务商订阅却误装了 Potatso，请直接参照以下迁移核查表一步切换到现代客户端：'
        ],
        codeBlock: {
          label: 'Potatso 协议兼容性快速判定与迁移路径',
          code: [
            '# 观察你的节点链接前缀或服务商后台协议标签：',
            'ss:// / socks5:// / http://   -> Potatso 可基础兼容（需核对加密算法是否支持）',
            'vless:// / vmess://           -> Potatso 不支持！请改用 Shadowrocket / Karing / Hiddify',
            'trojan:// / hy2:// / tuic://  -> Potatso 不支持！请改用 Shadowrocket / Stash / Clash Mi',
            'Clash YAML 订阅链接           -> Potatso 不支持！请改用 Clash Mi / Stash / Karing'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '存量排障与协议不兼容速查表',
        paragraphs: [
          'Potatso 使用过程中 80% 以上的“连不上”本质都不是手机坏了，而是协议版本或加密算法（如新版 Shadowsocks 2022 协议与旧实现）不兼容。若排除协议不匹配后仍出现连通性异常，可参考[节点全超时排障](/troubleshooting/all-nodes-timeout-and-empty-subscription/)和[DNS 故障排查](/troubleshooting/dns-error/)；并牢记传统代理同样不等同于专业游戏加速器（详见[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['典型问题', '真实根因', '正确处理方式'],
          rows: [
            ['导入现代机场订阅后节点为空或报错', '订阅内为 VLESS/Trojan/VMess/Hysteria2 协议，Potatso 无法识别', '卸载或闲置 Potatso，直接换用 Shadowrocket、Karing、Clash Mi 或 Hiddify'],
            ['Shadowsocks 节点能导入但连接后完全无流量', '服务端使用了较新的 SS-2022 加密算法或带插件混淆，老客户端不支持', '核对服务端加密方式，或改用支持完整现代 SS 规范的新客户端'],
            ['连接局域网 SOCKS5 代理测试失败', '目标电脑防火墙未放行代理端口，或局域网 IP 随 DHCP 变动', '检查宿主机的本地代理是否勾选“允许局域网连接”并放行对应 TCP 端口'],
            ['开启后国内网站变慢', '未开启智能分流或内置老旧国内 IP 库长期未更新', '开启智能路由；若对分流精度有要求，建议改用规则库持续更新的主力客户端']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: '为什么网上的老教程还在推荐 Potatso Lite 免费用？',
        a: '那些教程大多写于 2018–2020 年 Shadowsocks 普及期，且后来长期未被更新。当下主流跨境服务商几乎全部升级为 VLESS、Trojan、Hysteria2 等新协议，继续照搬旧教程装 Potatso 只会白白浪费时间。'
      },
      {
        q: 'Potatso 能用来连接家里的局域网 HTTP/SOCKS5 代理做抓包或开发测试吗？',
        a: '可以，这是它目前少数仍有价值的使用场景——无需配置复杂规则，填上开发机的局域网 IP 和端口即可让手机流量经指定 SOCKS5/HTTP 出口转发。'
      },
      {
        q: '如果服务商同时给了 Shadowsocks 和 VLESS 节点，我用 Potatso 连 SS 节点行不行？',
        a: '即便勉强能连上部分传统 SS 节点，你也会错失更稳定、低特征的 VLESS/Hysteria2 线路，且缺乏持续更新的国内外分流规则库。在有更好现代替代品（如 Karing、Hiddify、Shadowrocket）的今天，完全没必要委屈自己。'
      },
      {
        q: 'Potatso 和 Shadowrocket 的开发商是同一家吗？',
        a: '不是同一家。两者是完全独立的 iOS 商业/工具产品，功能代差和协议覆盖范围差异非常大，选购与下载时请勿混淆。'
      }
    ]
  },

  oneclick: {
    directAnswer:
      '**OneClick（App Store 全称 OneClick - Safe Easy Fast）** 是一款主打极简单键连接的 [iOS / iPadOS](/clients/ios/) 免费基础代理客户端，支持 **VMess、Shadowsocks 与 Trojan** 等基础节点与简易订阅导入。如果你手头刚好只需要连一条常规 Trojan / VMess 节点作为应急备用，且不想做任何规则学习，OneClick 足够轻便直观；但必须明确 OneClick 的短板：**高级分流规则定制弱、且对 VLESS-Reality、Hysteria2、TUIC 等新一代协议的扩展支持远不如主流专业客户端**。日常主力或复杂分流场景，建议直接一步到位选用 **[Karing](/clients/karing/)、[Hiddify](/clients/hiddify/)、[Clash Mi](/clients/clash-mi/) 或 [Shadowrocket](/clients/shadowrocket/)**。',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '极简入门工具定位与主流 iOS 客户端能力差距',
        paragraphs: [
          'OneClick 的设计初衷很单纯：把复杂的分流规则、DNS 覆写、策略组和日志全部藏起来，只留给用户“扫码/贴订阅 → 点大开关连接”的最短操作路径。对于仅需连上既有 VMess、Shadowsocks 或 Trojan 节点查个资料的临时备用场景，这种极简交互确实降低了心理门槛。',
          '然而，一旦进入长期主力使用，极简封装的局限就会迅速暴露：国内外精准分流难以微调、服务商切换至 VLESS 或 Hysteria2 协议后可能出现兼容盲区、遇到断流也缺少详尽的请求级日志帮助排障。对比 iOS 端几款热门客户端的取舍边界如下：'
        ],
        table: {
          headers: ['对比维度', 'OneClick（极简基础）', 'Hiddify / Karing', 'Shadowrocket', 'Potatso'],
          rows: [
            ['支持协议范围', 'VMess / Shadowsocks / Trojan（基础）', '**全现代协议（含 VLESS / Hy2 / TUIC）**', '**全现代协议**', '仅 SS / SSR / SOCKS5'],
            ['上手难度', '**极低**（单键连接）', '低（带清晰中文向导）', '低至中等', '低'],
            ['规则分流与定制', '弱（仅基础分流）', '**强**（持续更新规则集）', '**强**（完善 `.conf` 体系）', '弱'],
            ['排障日志可视性', '极简，难深度排错', '清晰日志与连接状态', '完整请求日志与延迟检测', '极简'],
            ['推荐定位', '基础协议轻度备用机', '现代免费跨端主力', 'iOS 商业付费主力', '仅传统 SS/SOCKS5 存量']
          ]
        }
      },
      {
        id: 'official-download-verify',
        heading: 'App Store 正版核验与兼容前置检查',
        paragraphs: [
          'OneClick 需通过非国区 App Store 正版页面（App ID `id1545555197`）下载，实际免费策略与区域上架状态以商店实时展示为准。安装前请注意以下核验要点：'
        ],
        bullets: [
          '**核对节点协议是否在支持列表内**：只支持常规 VMess、Shadowsocks、Trojan 节点；若你的服务商主力节点为 VLESS-Reality、Hysteria2 或 TUIC，请直接改用 Karing、Hiddify 或 Shadowrocket，避免装完导入空白。',
          '**认准官方商店页并远离高仿广告软件**：App Store 中带“OneClick VPN”字样的商业订阅软件极多，注意核对完整应用名与开发者信息，防止误点触发按周自动续费的商业 VPN 订阅。',
          '**坚持本人合规外区 Apple ID**：切勿把陌生共享 Apple ID 登录进系统 iCloud，避免锁机与隐私风险。'
        ]
      },
      {
        id: 'subscription-rules-tun',
        heading: '基础订阅/二维码导入与分流注意要点',
        paragraphs: [
          '装好 OneClick 后，点击右上角 `+` 号即可选择「添加订阅（Add Subscription）」粘贴兼容的通用订阅 URL，或直接扫描单条 `vmess://`、`trojan://`、`ss://` 二维码导入。导入后在首页选中对应节点，点击大按钮并同意授予 iOS VPN 描述文件权限即可建立连接。',
          '使用时要特别留意一点：检查应用设置中的路由/分流选项是否已开启**绕过局域网及中国大陆（Bypass LAN & Mainland China）**，否则日常刷国内视频或使用打车支付软件时会因为流量全走海外节点而出现卡顿与定位漂移。以下是判断是否继续用 OneClick 或该立刻升级主力客户端的自检清单：'
        ],
        codeBlock: {
          label: 'OneClick 使用边界自检与平滑升级判定',
          code: [
            '# 何时可继续拿 OneClick 做轻度备用：',
            '- 节点协议确为常规 VMess / Shadowsocks / Trojan',
            '- 仅临时应急使用，不要求细粒度流媒体/AI/工作域名独立分流',
            '',
            '# 出现以下任一情况，请直接切换至 Karing / Hiddify / Shadowrocket：',
            '1. 服务商升级 VLESS-Reality 或 Hysteria2，OneClick 导入后节点缺失',
            '2. 需要精细区分香港/新加坡/美国等不同服务出口策略组',
            '3. 国内 App 频繁误走代理，需要实时日志定位并自定义直连域名'
          ].join('\n')
        }
      },
      {
        id: 'verification-troubleshooting',
        heading: '基础连通性校验与常见异常排查表',
        paragraphs: [
          '由于 OneClick 本身日志视图较精简，遇到连上却打不开网页时，最快的定位办法是“交叉验证”：先检查国内网页是否秒开，再测试海外页面；若同订阅在电脑端正常而 OneClick 超时，十有八九是节点协议或传输层参数超出 OneClick 兼容范围。通用排查思路可延伸查阅[全节点超时排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)与[DNS 解析故障排查](/troubleshooting/dns-error/)，并注意与专业手游加速器区分使用（[游戏加速器与代理边界](/accelerators/game-accelerator-vs-vpn/)）。'
        ],
        table: {
          headers: ['异常现象', '常见根因', '处理方案'],
          rows: [
            ['粘贴订阅后节点数量比官网少了一大半甚至为空', '服务商订阅中大量节点为 VLESS / Hysteria2，或粘贴了 Clash YAML 格式', '先复制通用订阅测试；若服务商已全面切换新协议，请直接换用 Karing / Hiddify / Shadowrocket'],
            ['连接成功显示 VPN，但所有网页都打不开', '节点失效、系统时间误差，或节点使用了新版传输/TLS 指纹参数不被支持', '刷新订阅更换其他节点测试；若全员失败请用主流客户端交叉验证'],
            ['开启后国内网站打开极慢', '未启用大陆绕过分流或内置规则库过旧', '在设置中核查分流路由选项，需要精准分流请换用规则持续更新的主力客户端'],
            ['锁屏后连接自动断开', 'iOS 系统休眠网络策略或内存回收', '重新打开应用点击连接即可；长期稳定后台在线需求建议选 Shadowrocket / Stash']
          ]
        }
      }
    ],
    extraFaq: [
      {
        q: 'OneClick 是完全免费的吗，里面会自带免费节点吗？',
        a: 'OneClick 在外区 App Store 通常以免费应用形式提供（以商店实时展示为准），但作为纯第三方代理客户端，它**不自带任何免费跨境节点**，必须自行导入合规订阅或节点信息。'
      },
      {
        q: 'OneClick 和 Streisand 都是免费系 iOS 客户端，哪个更推荐？',
        a: '如果必须在两者间选，**Streisand** 支持 VLESS 和 Hysteria 等新一代协议，适应面更广；而如果放眼整个免费/开源跨端生态，**Karing** 与 **Hiddify** 在分流向导与长期维护体验上通常更胜一筹。'
      },
      {
        q: '我可以在 OneClick 里同时导入多家服务商的订阅并自定义流媒体分流吗？',
        a: 'OneClick 定位极简，不适合做多机场策略组嵌套与分流规则定制。有这类需求建议直接选用 Karing（多订阅聚合）、Clash Mi（原生 Clash 策略组）或 Shadowrocket / Stash。'
      },
      {
        q: 'OneClick 适合在 iPad 上长期挂后台看海外视频吗？',
        a: '若仅连单一稳定的 Trojan/VMess 节点可以应急观看，但遇到线路抖动时无法像专业客户端那样自动故障转移（Fallback）到备用节点，重度观影仍建议选用支持策略组自动测速切换的主力客户端。'
      }
    ]
  }
};

const CLIENT_DEEP_GUIDES_BATCH_4: Record<string, ClientDeepGuide> = {
  v2raya: {
    directAnswer:
      '**v2rayA** 是面向 [Linux](/clients/linux/) 桌面/无头服务器与 [OpenWrt](/clients/openwrt/) 路由器的 **WebUI 透明代理客户端**（基于 Xray / v2ray-core）：最大杀手锏是安装后直接用浏览器打开局域网管理页面（默认端口 `2017`）即可统一导入订阅、开启系统级透明代理、并向局域网其他设备甚至主机共享网关。对于没有图形桌面的 Debian/Ubuntu 小主机、NAS 或不想在终端手改几十行 JSON 的 Linux 用户，v2rayA 是省心主力；但在高阶 OpenWrt 软路由生态里，复杂策略组与 nftables 精细调优通常更推荐 OpenClash、PassWall2、Nikki 或 HomeProxy。**安全提示：修改透明代理前务必留好本地 SSH 回滚通道，且严禁在生产服务器未加访问控制前将 2017 管理端口暴露至公网！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'WebUI 透明代理定位与 Linux / 软路由方案对比',
        paragraphs: [
          'Linux 用户长期面临一个痛点：多数图形客户端要么依赖桌面环境（无头服务器装不了），要么只能手动在终端改 `systemd` 服务配全局 tun，每次换节点都要 `vim` 改配置重启服务。v2rayA 采用“后台守护进程 + Web 前端控制台”架构，让你从同一局域网的任何一台电脑或手机浏览器就能直接管理 Linux 主机或旁路由的订阅与透明代理分流。',
          '在核心支持上，v2rayA 支持 Xray-core（可兼容 VLESS-Reality、VMess、Trojan、Shadowsocks、Hysteria2 等协议），并原生内建 `RoutingA` 简洁路由规则语法与主流大陆白名单模板。与同平台方案对比如下：',
        ],
        table: {
          headers: ['对比维度', 'v2rayA', 'Clash Verge Rev (Linux)', 'OpenClash (OpenWrt)', 'HomeProxy (OpenWrt)'],
          rows: [
            ['管理界面形态', '**浏览器 WebUI（天然适配无桌面服务器）**', '桌面 GUI（需 X11/Wayland 桌面）', 'LuCI Web 插件', 'LuCI Web 插件'],
            ['核心引擎', 'Xray / v2ray-core', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'sing-box'],
            ['透明代理支持', '**原生一键开全机/局域网透明代理**', '需依赖桌面端手动开 TUN', '专精 OpenWrt 透明代理', '专精 OpenWrt fw4 透明代理'],
            ['多协议订阅兼容', '强（通用链接 / Base64 / 单节点）', '标准 Clash YAML 为主', '标准 Clash YAML', '多格式及 sing-box'],
            ['最佳使用场景', 'Debian/Ubuntu 旁路由、NAS、Linux 服务器', '日常办公用 Linux 桌面笔记本', '全功能软路由策略分流', '新版 OpenWrt/ImmortalWrt 轻量路由'],
          ],
        },
      },
      {
        id: 'official-download-verify',
        heading: 'Linux 发行版安装源核验与防火墙前置检查',
        paragraphs: [
          '安装 v2rayA 唯一可信渠道是其官方仓库 `github.com/v2rayA/v2rayA` 与官方 APT/RPM 软件源说明页。由于 v2rayA 本身是前端与控制调度层，运行前**必须确保系统已同步安装兼容版本的 Xray-core 或 v2ray-core 二进制核心**。',
          '部署在路由器或无头 Linux 服务器上时，尤其需要注意防火墙兼容与管理安全：',
        ],
        bullets: [
          '**确认透明代理模式（redirect / tproxy）与内核模块**：在开启透明代理前确认内核支持 `iptables` 或 `nftables`，避免与 Docker 宿主机或宿主机既有防火墙规则打架；',
          '**切忌把 `2017` WebUI 端口暴露给公网**：如果部署在带公网 IP 的云主机或软路由上，务必确认防火墙拒绝外网访问 `2017` 端口，且设置强管理员密码；',
          '**OpenWrt 严格遵守单代理插件原则**：在同一台 OpenWrt 上启用了 v2rayA 就绝不可同时启用 OpenClash 或 PassWall2。',
        ],
      },
      {
        id: 'subscription-rules-tun',
        heading: 'WebUI 订阅导入、分流设置与共享网关实操',
        paragraphs: [
          '安装并启动 `v2raya.service` 后，在浏览器打开 `http://<设备IP>:2017` 创建管理员账号（请牢记密码）：',
          '第一步点击右上角「导入」，支持直接粘贴服务商的通用订阅链接或单条节点链接；导入后切记先勾选测试延迟再点击左上角就绪状态。第二步点击右上角「设置」，根据自身需求把「透明代理/系统代理」调整为 **启用：大陆白名单** 或 **G-F-WList 模式**，防止国内大流量与本地更新包走代理浪费额度；如果把 Linux 主机当作客厅游戏主机的旁路由网关，还可在设置里核对局域网转发与规则模式，并参照 [软路由游戏网络配置教程](/guides/soft-router-setup/) 避免网关冲突。',
        ],
        codeBlock: {
          label: 'Linux systemd 服务核查与透明代理安全检查命令',
          code: [
            '# 1. 检查 v2rayA 后台服务是否正常运行',
            'systemctl status v2raya --no-pager',
            '',
            '# 2. 确认核心版本与端口监听（默认 WebUI 为 2017）',
            'ss -tlpn | grep 2017',
            '',
            '# 3. 若因透明代理规则错乱导致 SSH/本机断网，通过本地终端紧急停止服务回滚规则',
            'sudo systemctl stop v2raya',
          ].join('\n'),
        },
      },
      {
        id: 'verification-troubleshooting',
        heading: '生效检验与常见部署排错表',
        paragraphs: [
          '开启后可在同一终端用 `curl -I` 验证国内外目标站响应速度。遇到全部节点超时时结合 [全节点超时排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/) 与 [DNS 错误排错](/troubleshooting/dns-error/) 检查本机时间与 DNS 解析链；若用该环境为游戏主机做旁路由加速，需实测游戏 NAT 类型是否受影响（[游戏加速器与代理区别](/accelerators/game-accelerator-vs-vpn/)）。',
        ],
        table: {
          headers: ['常见异常', '根因定位', '处理步骤'],
          rows: [
            ['启动服务后打不开 2017 Web 页面', '服务未开机自启或系统防火墙拦截 2017 端口', '运行 `systemctl status v2raya`，在 ufw/firewalld 仅对内网网段放行 2017'],
            ['打开透明代理后瞬间断网连不上国内和海外', '缺少 Xray 核心、防火墙后端（nftables/iptables）不匹配或 DNS 污染死循环', '立即执行 `systemctl stop v2raya` 回滚，核实核心版本并调整设置中的分流防污染选项'],
            ['Docker 容器流量不走或干扰 v2rayA 透明代理', 'Docker 桥接网段与代理截获规则冲突', '将 Docker 网段（如 `172.17.0.0/16`）加入透明代理绕过名单'],
            ['忘记 WebUI 管理员密码', '本地认证哈希遗忘', '按官方文档在终端执行 `v2raya --reset-password` 重置'],
          ],
        },
      },
    ],
    extraFaq: [
      {
        q: 'v2rayA 在 Linux 服务器上开启透明代理后，会影响我原本的 SSH 连接吗？',
        a: '正常情况下入站 SSH 应保留连通，但若 DNS 劫持或路由表回包规则出错极易引发连接卡死。部署生产机或无显示屏软路由前，务必保留物理控制台接入手段或写好定时回滚脚本。',
      },
      {
        q: 'v2rayA 能直接导入标准 Clash YAML 订阅吗？',
        a: 'v2rayA 原生更偏向通用 Base64/节点订阅格式，部分特殊 YAML 规则语法需要转换后才识别；如果你主要用标准 Clash 订阅，Linux 桌面建议 Clash Verge Rev，OpenWrt 建议 OpenClash 或 Nikki。',
      },
      {
        q: '用安装了 v2rayA 的 Linux 旁路由给 PS5/Switch 联机效果如何？',
        a: '取决于你订阅节点的 UDP FullCone 支持与国内入口晚高峰质量；旁路由还须处理好 ICMP 重定向与 IP 动态伪装，否则主机容易掉进严格 NAT，完整规范见 /guides/soft-router-setup/。',
      },
      {
        q: 'v2rayA 的“大陆白名单”和“G-F-WList”模式应该选哪个？',
        a: '日常家庭推荐大陆白名单（配合最新 Geo 数据库），命中准确且未知海外站点默认走代理；若在服务器上仅需为少数特定海外开发源加速，选后者更稳妥节流。',
      },
    ],
  },

  openclash: {
    directAnswer:
      '**OpenClash** 是 [OpenWrt / 软路由](/clients/openwrt/) 生态中装机量最大、策略组功能最全的 **Mihomo（Clash.Meta）** LuCI 可视化插件：完美还原机场 Clash YAML 配置、支持多种运行模式（Fake-IP / Redir-Host 混合）、细粒度游戏/流媒体设备分设备分流以及网页端实时流量看板。如果你的软路由硬件性能充沛、需要按家庭成员设备分别指定分流，OpenClash 是生态最丰富的首选；如果你用新版 OpenWrt 24.10+ 且偏好原生纯净 nftables 架构，可看 Nikki 或 HomeProxy。**游戏玩家红线：Fake-IP 模式常引发主机 P2P/STUN NAT 严格异常，为 PS5/Switch 联机建议关闭或改用 Redir-Host + 放行游戏 STUN 域名；且严禁与 PassWall2/HomeProxy 等同类插件同时开启！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'OpenWrt 全功能透明代理生态与同平台插件取舍',
        paragraphs: [
          'OpenClash 把原本运行在桌面端的 Clash/Mihomo 引擎深度集成进 OpenWrt 的 LuCI 网页管理后台，让路由器后面挂着的 Apple TV、PlayStation、Xbox、Switch、智能电视无需单独装任何客户端，就能全屋按规则自动分流。',
          '正因为历史积累极深、功能极其繁复，OpenClash 的配置菜单比同类插件多出数倍，对内存与闪存空间有一定要求（不建议塞进 16MB/64MB 老旧极低配硬路由）。OpenWrt 四大主流插件取舍如下：',
        ],
        table: {
          headers: ['对比维度', 'OpenClash', 'PassWall2', 'Nikki', 'HomeProxy'],
          rows: [
            ['底层引擎', '**Mihomo（Clash.Meta）**', 'Xray / sing-box 双引擎', 'Mihomo（Clash.Meta）', 'sing-box'],
            ['OpenWrt 版本兼容', '广泛兼容旧版 fw3 与新版 fw4', '广泛兼容 fw3 / fw4', '**强制要求 OpenWrt 24.10+**', '专精新版 fw4 nftables'],
            ['防火墙与架构轻重', '兼容层较厚、开关极全', '稳定成熟、节点故障切换快', '原生 nftables，轻量整洁', 'ImmortalWrt/OpenWrt 原生最简'],
            ['游戏主机分流友好度', '强（须妥善调好 Redir-Host/Fake-IP 过滤）', '优秀（TCP/UDP 分流直观）', '优秀（新版 fw4 干净）', '优秀（sing-box 原生 TUN/TProxy）'],
          ],
        },
      },
      {
        id: 'official-download-verify',
        heading: 'OpenWrt 固件架构核验、fw3 vs fw4 与内核依赖安装',
        paragraphs: [
          '安装 OpenClash 切忌乱用网盘里的未知整合包，官方源码维护于 **`github.com/vernesong/OpenClash`**。安装前必须在路由器 SSH 或 LuCI 系统信息页核实三件事：',
        ],
        bullets: [
          '**核对 OpenWrt 版本与防火墙后端**：OpenWrt 21.02 及更早版本使用 `fw3 (iptables)`，OpenWrt 22.03/23.05/24.10 及以后全面迁移至 `fw4 (nftables)`，安装前必须按官方 Wiki 装齐对应的 `luci-compat`、`dnsmasq-full` 及防火墙兼容依赖；',
          '**核对路由器 CPU 架构下载匹配 Meta 内核**：x86_64 软路由选 `amd64`，主流 ARM 路由（如 R4S/R5S/MT798x）选 `arm64/armv8`，并在下载页单独核实内核二进制路径权限；',
          '**严守单透明代理插件原则**：装好并启用 OpenClash 前，确保路由器里没有任何同时运行的 PassWall2、HomeProxy、Nikki 或 SSR+ 进程，否则防火墙链相互覆盖必致全屋断网！',
        ],
      },
      {
        id: 'subscription-rules-tun',
        heading: '运行模式选择（Fake-IP vs Redir-Host）与游戏主机适配',
        paragraphs: [
          '在 OpenClash 主设置页面，「运行模式」是最关键也最容易让新手踩坑的选项：',
          '- **Fake-IP（混合）模式**：DNS 查询直接返回 `198.18.0.1/16` 虚地址，网页首包极其迅速、能显著减少 DNS 泄露；**但它会直接干扰游戏客户端对服务器真实 IP 的探测、造成主机（Switch/PS5/Xbox）STUN NAT 检测变成严格甚至断联**！如果家中有游戏主机联机需求，务必在「DNS 设置 → Fake-IP 过滤」加入游戏平台与 STUN 域名，或者直接为游戏场景切换至 **Redir-Host（兼容）模式**并搭配局域网分设备绕过。',
          '配置订阅只需进「配置文件订阅」添加你的 Clash 订阅链接、勾选自动更新、再回到总览点击启用，并在路由器旁做好静态 IP 与局域网规划（详见 [软路由游戏网络配置教程](/guides/soft-router-setup/)）。',
        ],
        codeBlock: {
          label: 'OpenClash 游戏联机排查与 OpenWrt 环境核查命令（SSH）',
          code: [
            '# 1. 核对当前 OpenWrt 版本与 CPU 架构（决定安装哪一版 ipk/apk 与 Meta 内核）',
            'cat /etc/openwrt_release',
            '',
            '# 2. 确认防火墙是 fw4(nftables) 还是 fw3(iptables)',
            'which fw4 || which fw3',
            '',
            '# 3. 验证是否误开了多个代理服务冲突',
            '/etc/init.d/openclash status',
            'ps | grep -E "mihomo|clash|xray|sing-box|passwall"',
          ].join('\n'),
        },
      },
      {
        id: 'verification-troubleshooting',
        heading: '路由器端排错与游戏设备旁路保底方案',
        paragraphs: [
          '部署完毕后，在 OpenClash 页面打开内置的 **Yacd / Metacubexd 面板** 即可实时监控每台内网设备命中了哪些规则。如果发生全屋网页打不开但节点绿色，优先排查路由器 `dnsmasq-full` 劫持顺序及 [DNS 解析错误](/troubleshooting/dns-error/)；若主机联机一直严格 NAT，检查是否由光猫双层 NAT 或节点缺少 FullCone UDP 所致（[NAT 异常排查](/troubleshooting/nat-error/)）。',
        ],
        table: {
          headers: ['OpenClash 常见故障', '核心原因', '快速处理措施'],
          rows: [
            ['点击启动一直卡在“正在下载/找不到内核”', '路由器闪存离线或无法直接访问 GitHub 下载 Meta 内核', '从 PC 下载对应架构 `clash_meta` 内核文件，通过 OpenClash 页面手动上传至 `/etc/openclash/core/`'],
            ['启动后全屋国内网站也打不开或解析超慢', '未替换为 `dnsmasq-full` 或与路由器自带 AdGuardHome 端口冲突', '检查 DNS 劫持端口设置，先关闭额外 DNS 插件隔离验证'],
            ['PS5 / Switch 连网提示 NAT Type 3 / D 或无法联机', 'Fake-IP 干扰 STUN 探测，或订阅节点不支持 FullCone UDP', '切至 Redir-Host 或把主机设为“绕过代理”直连，若仍需加速改用支持 FullCone 节点或专用加速盒'],
            ['Steam / 主机下载几十 GB 游戏瞬间耗尽机场流量', '游戏大补丁域名或 CDN 未分流至直连', '将国内及常见游戏 CDN 下载规则置顶为 `DIRECT`，仅代理联机或小流量认证'],
          ],
        },
      },
    ],
    extraFaq: [
      {
        q: '主路由装 OpenClash 和用旁路由（单臂路由）跑 OpenClash，哪个更推荐？',
        a: '家用有老人小孩怕折腾断网时，**强烈推荐旁路由**：主路由保持原厂固件稳如泰山，只把电脑或游戏主机网关手动指向 OpenClash 旁路由；如果只有自己住且具备 SSH 维护能力，x86/R4S 做主路由可同时配合 SQM 消除全屋抢网延迟。',
      },
      {
        q: 'OpenClash 里已经选了全局代理，为什么手机/电脑微信还是显示国内？',
        a: '因为多数配置或插件绕过开关默认跳过了国内保留 IP 或分流列表；真正需要全局排查时需留意插件里的「大陆白名单 / 海外用户」规则优先级。',
      },
      {
        q: 'OpenClash 占用内存很高正常吗？128MB 内存路由器能跑吗？',
        a: '如果开启了大体积 GeoIP/Rule-Providers 规则集并开着 Fake-IP 缓存，Mihomo 内存很容易冲到 150–300MB 以上，128MB 小内存路由器极易 OOM 崩溃；软路由强烈建议至少 512MB–1GB 以上内存。',
      },
      {
        q: 'OpenClash 可以和 OpenWrt 的 SQM CAKE 一起开吗？',
        a: '可以，而且对于游戏家庭非常有益！把 SQM 挂在物理 WAN 口（PPPoE 接口）整形总带宽到 85%–90%，能显著抑制家人在看 4K 视频时抢垮游戏主机延迟，详见 /guides/soft-router-setup/。',
      },
    ],
  },

  passwall2: {
    directAnswer:
      '**PassWall2** 是 [OpenWrt / 软路由](/clients/openwrt/) 上专精 **Xray 与 sing-box 双引擎**的轻量高效透明代理插件：抛弃繁重旧架构，直接聚焦现代协议（VLESS-Reality、Hysteria2、TUIC、WireGuard）与简洁直观的“分流节点组 + 故障自动切换（HA）”。如果你使用的机场或自建节点以通用 V2Ray / sing-box / Xray 链接为主、希望在路由器里针对 UDP 游戏或流媒体做干脆利落的分流而不被几十个 Clash 菜单淹没，PassWall2 是极佳选择。**安全与稳定前提：严格核对固件 CPU 架构及 fw3/fw4 防火墙依赖，并严禁与 OpenClash/HomeProxy 同时开启！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: 'Xray/sing-box 双核心与动态分流设计优势',
        paragraphs: [
          '相比初代 PassWall，**PassWall2** 彻底重做了底层分流模型，强制围绕 Xray-core 与 sing-box 的原生分流规则（Routing Rule）运行。你可以把不同地区节点与不同协议（比如一条低延迟 HK Shadowsocks 跑游戏 UDP、另一条稳定日本 VLESS-Reality 跑 AI 与开发）在同一个页面绑定到不同分流规则上。',
          '因为不依赖海量复杂文本 YAML 解析，PassWall2 在中端 ARM 路由器上的内存和 CPU 占用往往比加载大型规则集的 OpenClash 更清爽，非常适合习惯通用订阅或同时维护自建节点的软路由玩家。',
        ],
        table: {
          headers: ['对比维度', 'PassWall2', 'OpenClash', 'Nikki', 'HomeProxy'],
          rows: [
            ['核心内核', '**Xray-core / sing-box**', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）', 'sing-box'],
            ['节点协议适配', '通用订阅 / Xray / sing-box 全协议极佳', 'Clash YAML 订阅极佳', 'Clash YAML 订阅极佳', 'sing-box 生态极佳'],
            ['故障转移与分流', '**配置清晰直观，支持多节点按分流指定**', '依赖 YAML 策略组', '依赖 YAML 策略组', '原生路由表规则'],
            ['硬件资源占用', '**轻量干脆，适配中端 ARM 软路由**', '偏高（大规则集吃内存）', '轻量（限 OpenWrt 24.10+）', '轻量（限 fw4）'],
          ],
        },
      },
      {
        id: 'official-download-verify',
        heading: 'OpenWrt 版本架构匹配与仓库核验清单',
        paragraphs: [
          'PassWall2 官方开源发布于 **`github.com/Openwrt-Passwall/openwrt-passwall2`**。由于 OpenWrt 不同小版本依赖包命名变动大，直接混刷跨版本 `.ipk` 极易报错缺失依赖：',
        ],
        bullets: [
          '**按实际 OpenWrt 大版本与架构取包**：在官方 Releases 精准对应你的芯片架构（如 `aarch64_generic`、`x86_64`、`mipsel_24kc`）与包格式（旧版 `.ipk` vs OpenWrt 24.10+ 新包管理器 `.apk`）；',
          '**确认已匹配核心二进制（xray-core / sing-box）**：插件 UI 本身不含核心，需一并安装对应架构的 `xray-core` 或 `sing-box` 依赖包；',
          '**严禁双开冲突插件**：启用 PassWall2 前关闭路由器上其他所有透明代理，防止 iptables/nftables 链打架导致全屋断联。',
        ],
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入、分流节点分配与主机 UDP 转发设置',
        paragraphs: [
          '进入 LuCI「服务 → PassWall 2」，按四步快速完成上线：',
          '第一步「节点订阅」：粘贴通用订阅 URL 并保存订阅更新（若仅持有 Clash YAML，需使用兼容版本或由服务商提供通用订阅）。第二步「基本设置 → 主开关」：开启总开关，指定「TCP 节点」与「UDP 节点」（若需要针对主机/PC 做分流，务必确保勾选开启 **UDP 转发**，且尽量选与 TCP 同一地区的稳定节点避免出入路由撕裂）。第三步「访问控制」：可把不需要走代理的国内电视或 NAS 设为直连，或仅指定几台游戏主机/PC 走分流规则，降低整机误伤概率（详见 [软路由配置实战](/guides/soft-router-setup/)）。',
        ],
        codeBlock: {
          label: 'PassWall2 路由端排查与节点连通测试命令（SSH）',
          code: [
            '# 1. 查看当前固件版本与底层核心是否存在',
            'cat /etc/openwrt_release',
            'which xray sing-box',
            '',
            '# 2. 查看 PassWall2 运行日志排除 DNS 与启动报错',
            'tail -n 40 /tmp/log/passwall2.log',
          ].join('\n'),
        },
      },
      {
        id: 'verification-troubleshooting',
        heading: '连通检测与软路由常见故障排查表',
        paragraphs: [
          '配置保存应用后，在 PassWall2 首页查看 TCP/UDP 与节点运行状态是否全部绿色。若遇到解析超时或个别软件断流，重点排查 DNS 分流策略（[DNS 故障排查](/troubleshooting/dns-error/)）与主机 NAT 状态（[NAT 异常排查](/troubleshooting/nat-error/)）。',
        ],
        table: {
          headers: ['异常症状', '常见原因', '解决方法'],
          rows: [
            ['节点添加成功但状态灯始终红灯不启动', '未安装匹配架构的 xray-core / sing-box，或配置有不支持参数', '执行 `tail -n 40 /tmp/log/passwall2.log` 看具体报错，补装对应核心包'],
            ['打开开关后全屋只能 ping 通 IP 打不开任何域名', '路由器 DNS 分流与本地 dnsmasq 转发端口异常', '在 DNS 设置切回稳定国内默认与远程分流组合，检查是否与其他 DNS 插件抢占 53 端口'],
            ['游戏主机能进大厅但匹配超时/派对报错', 'UDP 节点未单独勾选开启，或节点本身不支持 FullCone UDP', '确认 UDP 节点与 TCP 同步启用；若节点本身限制 UDP 建议改用专用游戏加速器'],
            ['更新插件或重刷系统后防火墙报错', '跨 fw3 与 fw4 版本误装了不匹配的依赖包', '按对应 OpenWrt 大版本官方软件源重新匹配安装'],
          ],
        },
      },
    ],
    extraFaq: [
      {
        q: 'PassWall2 相比初代 PassWall 最大的区别是什么？',
        a: 'PassWall2 取消了旧版繁琐的多套并存核心拼凑模式，全面转向以 Xray / sing-box 原生路由引擎为核心的统一分流架构，性能开销更低、规则逻辑更干净统一。',
      },
      {
        q: 'PassWall2 可以同时使用多条不同服务商的通用订阅吗？',
        a: '可以。在「节点订阅」里添加多条订阅后，它们都会汇总到节点列表里，你可以为“日常分流”“AI 工具”“高防备用”分别指定不同服务商的节点。',
      },
      {
        q: '路由器闪存比较小（比如只有 128MB），装 PassWall2 还是 OpenClash 好？',
        a: '一般建议对比存储剩余空间与内存：如果用通用订阅且不想加载庞大的 Clash 规则集，PassWall2 往往更省资源；但只要买软路由玩多插件，仍强烈建议选择带 256MB+ 闪存与 512MB+ 内存的设备。',
      },
      {
        q: 'PassWall2 能用一翻云的 Hysteria2 和 VLESS-Reality 节点吗？',
        a: '完全兼容，只要安装的 Xray-core 或 sing-box 核心版本足够新即可原生直跑。',
      },
    ],
  },

  nikki: {
    directAnswer:
      '**Nikki** 是专为最新一代 [OpenWrt 24.10+](/clients/openwrt/) 打造的现代化 **Mihomo（Clash.Meta）** LuCI 透明代理插件：完全基于原生 `nftables (fw4)` 与新版 OpenWrt apk/架构重构，抛弃历史遗留包袱，运行极其清爽干净。如果你已经把主力软路由升级到了 **OpenWrt 24.10 及以上正式版**、使用标准 Clash YAML 订阅并追求比 OpenClash 更轻巧的原生防火墙集成体验，Nikki 是极具吸引力的现代之选。**硬性兼容性警告：Nikki 官方明确要求 OpenWrt 24.10 及以上版本，旧版 21.02 / 22.03 / 23.05 固件不满足直接运行条件，请勿强行安装！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '原生 OpenWrt 24.10+ nftables 架构定位与同系对比',
        paragraphs: [
          '长期以来，OpenWrt 社区透明代理插件为了同时照顾十年前的 `iptables (fw3)` 与现代 `nftables (fw4)`，代码内部不得不背负大量转译兼容层。**Nikki（前身相关演进聚焦纯正现代 OpenWrt 架构）** 由 `nikkinikki-org/OpenWrt-nikki` 团队维护，毅然砍掉旧版兼容包袱，直接扎根 **OpenWrt 24.10+ 原生 fw4/nftables 与官方包管理规范**。',
          '对于喜欢桌面端 Clash Verge Rev / FlClash 的玩家，Nikki 让软路由直接获得同等干净的 Mihomo 内核体验，既能完整解析机场 Clash YAML 订阅，又把防火墙规则链收束得极其整洁，是新装机 OpenWrt 24.10 玩家的轻量化新星。',
        ],
        table: {
          headers: ['对比维度', 'Nikki', 'OpenClash', 'HomeProxy', 'PassWall2'],
          rows: [
            ['固件版本硬性门槛', '**强制要求 OpenWrt 24.10+**', '兼容 21.02–24.10+', '兼容新版 fw4 (23.05/24.10)', '兼容 22.03–24.10+'],
            ['底层核心', '**Mihomo（Clash.Meta）**', 'Mihomo（Clash.Meta）', 'sing-box', 'Xray / sing-box'],
            ['防火墙集成度', '**原生纯净 nftables (fw4)**', '较厚重兼容封装', '原生 nftables (fw4)', '兼容封装'],
            ['订阅与生态', '原生标准 Clash YAML', '原生标准 Clash YAML', 'sing-box 原生结构', '通用链接 / Xray'],
          ],
        },
      },
      {
        id: 'official-download-verify',
        heading: '强制前置核查：OpenWrt 版本确认与防盲刷砖风险',
        paragraphs: [
          '获取 Nikki 务必认准 **`github.com/nikkinikki-org/OpenWrt-nikki`** 官方仓库，安装前请在 SSH 终端先跑一行命令验证固件版本号——这是避免报错甚至路由器断网的绝对前置前提：',
        ],
        bullets: [
          '**硬性条件：必须确认是 OpenWrt 24.10 及以上**（或对应基线版本的官方衍生版如 ImmortalWrt 24.10）。如果你运行的是 23.05、22.03 或更老的厂商魔改魔卡固件，**请直接改用 OpenClash 或 PassWall2**，切勿强刷；',
          '**留意 OpenWrt 24.10+ 新包格式**：注意官方仓库针对 24.10/Snapshot 提供的 `.ipk` 与 `.apk` 安装包区别，按实际系统包管理器（`opkg` 或 `apk`）精准安装；',
          '**单插件原则不变**：启用 Nikki 前确认无其他并存的透明代理插件。',
        ],
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅接入、Mixin 覆写与安全回滚实操',
        paragraphs: [
          '部署成功进入 LuCI 对应界面后，Nikki 的逻辑比传统插件清爽得多：添加标准 Mihomo/Clash 订阅 URL 并在配置面板选中激活，按需利用 Mixin 覆写开关微调 DNS 监听、Fake-IP 过滤清单或局域网分设备代理（针对游戏主机可精准设置绕过或 Redir 策略，参考 [软路由配置指导](/guides/soft-router-setup/)）。',
        ],
        codeBlock: {
          label: 'OpenWrt 24.10+ 版本核验与 Nikki 运行检查（SSH）',
          code: [
            '# 1. 核实固件版本确为 24.10 及以上（DISTRIB_RELEASE 应 >= 24.10）',
            'cat /etc/openwrt_release',
            '',
            '# 2. 检查 nftables 规则表加载与 Mihomo 进程状态',
            'nft list tables',
            'ps | grep mihomo',
          ].join('\n'),
        },
      },
      {
        id: 'verification-troubleshooting',
        heading: '上线检验与常见问题排查表',
        paragraphs: [
          '启动后点击内置仪表盘（如 Metacubexd）即可查看每条连接的命中情况与延迟。遇到全屋 DNS 或部分主机联机故障时，可同步核对 [全节点超时排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/) 与 [NAT 异常排查](/troubleshooting/nat-error/)。',
        ],
        table: {
          headers: ['常见问题', '核心根因', '处理办法'],
          rows: [
            ['安装时提示内核/防火墙/依赖版本不匹配报错', '路由器实际运行的是 OpenWrt 23.05 或更早固件，不满足 Nikki 24.10+ 要求', '停止强制安装，升级固件到 24.10+ 或改用 OpenClash / PassWall2'],
            ['启动成功但内网设备全部打不开网页', 'Mixin DNS 配置与本地 dnsmasq 转发冲突，或订阅含旧版不兼容语法', '检查日志中 Mihomo 报错行，先用服务商标准最新 Clash Meta 订阅测试'],
            ['Switch / PS5 显示 NAT D 严格', 'Fake-IP 拦截了主机 STUN 检测或订阅节点缺乏 FullCone UDP', '将主机 IP 列入绕过或调为 Redir 模式排查，游戏专用请配合加速器验证'],
          ],
        },
      },
    ],
    extraFaq: [
      {
        q: '为什么我的 OpenWrt 23.05 路由器装不上 Nikki？',
        a: '因为 Nikki 项目在架构与依赖上明确要求 OpenWrt 24.10 及以上版本，旧版本缺少所需的最新版 nftables / 库环境，无法直接运行。',
      },
      {
        q: '已经把固件升到 OpenWrt 24.10 了，选 Nikki 还是 OpenClash？',
        a: '两者底层都是 Mihomo 核心。如果你厌倦了 OpenClash 繁琐的历史兼容菜单、想要纯正干净的 nftables 体验，选 **Nikki**；如果你有现成的复杂 OpenClash 备份流程或特定老插件联动，继续用 **OpenClash** 更稳。',
      },
      {
        q: 'Nikki 支持用光速云或一翻云的 Clash 订阅吗？',
        a: '支持。凡是提供标准 Clash / Mihomo YAML 订阅链接的服务商（如光速云、一翻云）均可直接导入使用，导入后记得测试 AnyTLS / VLESS / Shadowsocks 节点连通性。',
      },
      {
        q: '在 OpenWrt 24.10 上装 Nikki 后还能再装一个 PassWall2 当备用吗？',
        a: '可以放在软件列表里但**任何时候严禁同时开启运行两个插件**！切换备用前必须完全停止并关闭另一款的开机自启，否则 nftables 劫持规则必冲突断网。',
      },
    ],
  },

  homeproxy: {
    directAnswer:
      '**HomeProxy** 是由 ImmortalWrt 团队主导打造的原生 [OpenWrt / ImmortalWrt](/clients/openwrt/) **sing-box** 透明代理插件：代码极度精简、100% 原生拥抱 `fw4 (nftables)`、不依赖臃肿历史兼容脚本，几乎把路由器的透明转发开销压到极致。如果你的软路由已经使用现代 ImmortalWrt / OpenWrt（支持 fw4）、习惯 `sing-box` 全协议生态或只需一套清爽干净的分流网关，HomeProxy 体验极佳；如果你要直接解析机场复杂多层 Clash YAML 策略组，OpenClash 或 Nikki（24.10+）更省事。**核心前提：只适用新版 fw4 (nftables) 固件，旧版 iptables 固件完全不适用，且严禁与其他代理插件并开！**',
    sections: [
      {
        id: 'architecture-comparison',
        heading: '原生 sing-box + fw4 极简路由器架构优势',
        paragraphs: [
          '在 OpenWrt 生态里，**HomeProxy（`immortalwrt/homeproxy`）** 代表了一种“做减法”的工程美学：不搞成百上千行 shell 脚本到处修补旧版防火墙，而是直接围绕单核全能的 **sing-box** 引擎与 OpenWrt 原生 **fw4（nftables）** 打造端到端 TProxy/TUN 路由方案。',
          '因为全部底层协议（VLESS-Reality、Hysteria2、TUIC、Shadowsocks、Trojan、WireGuard）和 DNS 分流都在 `sing-box` 单个进程内高效率闭环完成，HomeProxy 对 ARM/x86 软路由的 CPU 软中断压力小、规则表简洁干净，非常契合追求“路由器像原厂一样稳定不折腾”的玩家。',
        ],
        table: {
          headers: ['对比维度', 'HomeProxy', 'PassWall2', 'OpenClash', 'Nikki'],
          rows: [
            ['核心引擎', '**sing-box（单一强力全能核）**', 'Xray / sing-box', 'Mihomo（Clash.Meta）', 'Mihomo（Clash.Meta）'],
            ['固件防火墙要求', '**强依赖新版 fw4（nftables）**', '兼容 fw3 / fw4', '兼容 fw3 / fw4', '强制 OpenWrt 24.10+'],
            ['代码与菜单复杂度', '**极简干净，原厂集成风**', '清晰中等', '复杂全面', '清爽现代'],
            ['机场 Clash YAML 支持', '需配合订阅转换或通用链接', '通用链接为主', '**原生完整支持**', '原生完整支持'],
          ],
        },
      },
      {
        id: 'official-download-verify',
        heading: 'fw4（nftables）固件核对与官方源安全注意',
        paragraphs: [
          'HomeProxy 源码位于 **`github.com/immortalwrt/homeproxy`**，在最新版 ImmortalWrt 官方软件源中也可直接通过软件包管理检索安装。动手前请先确认三项前置条件：',
        ],
        bullets: [
          '**确认固件基于 fw4 (nftables)**：例如 OpenWrt 23.05/24.10 与对应代际 ImmortalWrt；老旧 21.02 或基于 iptables (fw3) 的老固件请直接放弃 HomeProxy 改选 PassWall2/OpenClash；',
          '**保证 sing-box 核心版本足够新**：如机场下发最新 VLESS-Reality 或 AnyTLS 参数，路由端 `sing-box` 软件包须同步至近期版本；',
          '**牢记单代理插件冲突红线**：启用 HomeProxy 时彻底关闭同机内一切其他代理插件。',
        ],
      },
      {
        id: 'subscription-rules-tun',
        heading: '订阅导入、分流设置与路由器端验证实操',
        paragraphs: [
          '进入 LuCI「服务 → HomeProxy」后，先在「节点管理 / 订阅」中导入支持的通用节点链接并更新；接着在「主设置」开启代理开关，根据服务商协议与本地网络选择对应的出站与路由模式（一般保持“绕过中国大陆/国内直连”预设模板即可）。',
          '如果你家里有游戏主机或 PC 通过这台软路由接入，强烈建议仅按需针对海外流量开启分流，并测试关闭/开启局域网设备独立访问策略（详见 [软路由游戏网络配置指南](/guides/soft-router-setup/)）。',
        ],
        codeBlock: {
          label: 'HomeProxy 与 fw4 环境验证命令（SSH）',
          code: [
            '# 1. 验证系统确已使用 fw4 与安装 sing-box',
            'which fw4 && sing-box version',
            '',
            '# 2. 查看 HomeProxy 生成的运行时配置与错误日志',
            'cat /var/run/homeproxy/sing-box-c.json | head -n 30',
            'logread | grep -i homeproxy | tail -n 30',
          ].join('\n'),
        },
      },
      {
        id: 'verification-troubleshooting',
        heading: '运行诊断与常见故障快速排查表',
        paragraphs: [
          'HomeProxy 排错非常直接：通过 `logread` 或网页自带日志区可直接定位是 `sing-box` JSON 参数不合法还是 DNS 转发链路超时。遇到常规断网或节点全红时可参考 [全节点超时排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/) 与 [DNS 错误排查](/troubleshooting/dns-error/)。',
        ],
        table: {
          headers: ['典型异常现象', '常见根因', '快速处理措施'],
          rows: [
            ['保存启用后状态灯很快熄灭无法运行', '固件内 `sing-box` 版本过老，不支持订阅里新加的协议字段', '先通过单条主流节点验证核心支持度，或升级固件软件源中的 sing-box 包'],
            ['安装菜单找不到或报错缺失 firewall4', '路由器刷的是旧版 iptables (fw3) 固件', '更换 OpenWrt 23.05+/ImmortalWrt 新版固件，或改用 PassWall2'],
            ['主机和电脑只能看网页，联机对局进不去', '未启用 UDP 代理转发或节点缺乏 FullCone 映射', '检查 HomeProxy 出站与路由中是否放行 UDP，游戏竞技优先核实节点 UDP 能力'],
            ['把 Clash YAML 直接贴进订阅更新报错', 'HomeProxy 底层基于 sing-box，不直接解析原始 Clash YAML 策略脚本', '在服务商后台切换复制通用 V2Ray / sing-box 格式订阅'],
          ],
        },
      },
    ],
    extraFaq: [
      {
        q: 'HomeProxy 支持直接导入机场的 Clash YAML 订阅链接吗？',
        a: 'HomeProxy 基于 sing-box 内核设计，原生更契合通用节点订阅或 sing-box 格式配置；如果你的服务商只下发 Clash YAML 订阅，选用 OpenClash 或 Nikki（需 OpenWrt 24.10+）会更加原生顺滑。',
      },
      {
        q: 'ImmortalWrt 和原版 OpenWrt 都可以装 HomeProxy 吗？',
        a: '只要版本代际基于现代 `fw4 (nftables)` 架构且软件源里匹配好对应版本的 `sing-box` 内核包即可运行，在 ImmortalWrt 上更是开箱即用的主流原生选择。',
      },
      {
        q: '为什么大家都说 HomeProxy 对软路由性能要求更友好？',
        a: '因为所有流量分流、DNS 调度与协议转发都收敛在单个高效率的 `sing-box` Go 进程加上原生 `nftables` 规则中，省去了多层兼容脚本与额外进程间跳转损耗。',
      },
      {
        q: 'HomeProxy 开启后怎么确认国内流量真的走了直连没有耗费节点流量？',
        a: '打开 HomeProxy 日志与设备端国内测速/IP 查询，确认国内宽带出口显示本地归属地且拉取国内软件满速；若异常请检查防火墙分流模式是否设为绕过大陆 IP 列表。',
      },
    ],
  },
};

export const ALL_CLIENT_DEEP_GUIDES: Record<string, ClientDeepGuide> = {
  ...CLIENT_DEEP_GUIDES,
  ...CLIENT_DEEP_GUIDES_BATCH_2,
  ...CLIENT_DEEP_GUIDES_BATCH_3,
  ...CLIENT_DEEP_GUIDES_BATCH_4,
};

export function getClientDeepGuide(slug: string): ClientDeepGuide | undefined {
  return ALL_CLIENT_DEEP_GUIDES[slug];
}
