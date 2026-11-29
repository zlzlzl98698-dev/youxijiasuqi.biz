import type { SecondaryTopicData } from './types';

export const PLATFORMS_L2: SecondaryTopicData[] = [
  {
    section: 'platforms',
    slug: 'windows',
    seoTitle: 'Windows 游戏网络优化专题（Win10/Win11）：网卡节能、后台占网与虚拟网卡冲突治理',
    seoDescription: '面向 Windows 10/11 游戏玩家的系统级网络调优中心：涵盖千兆协商核验、EEE 节能禁用、传递优化限速、防火墙放行与代理冲突清理。',
    h1: 'Windows 游戏网络专题（Win10 / Win11 调优中心）',
    topicType: '操作系统平台优化型',
    primaryKeyword: 'Windows 游戏加速器',
    longTailKeywords: ['Windows 游戏网络优化', 'Win11 网卡降延迟', 'Windows 游戏跳 Ping'],
    searchIntent: '优化 Windows 电脑联机网络环境',
    keywordBoundary: '本页聚焦 Windows 操作系统自身网络栈与硬件驱动调优；电脑加速器选型归口 /accelerators/pc/，手把手操作清单见 /guides/windows-setup/。',
    directAnswer: 'Windows 游戏网络优化的核心是消除本地物理与队列损耗：确认千兆以太网协商无降级、在设备管理器禁用网卡节能（EEE/自动断电）、关闭 Windows 更新传递优化与云盘后台上传、并在游戏前退出第三方代理 TUN 模式防止双虚拟网卡路由打架。',
    sections: [
      {
        id: 'win-stack-check',
        heading: '一、Windows 游戏联机四大隐蔽性能杀手',
        paragraphs: ['许多玩家硬件配置拉满，联机却反复卡顿，根源常藏在以下四个默认系统行为中：'],
        bullets: [
          '网线隐性降速：8 芯网线断 1 芯时 Windows 自动降级到 100/100 Mbps 并伴随隐性物理错包；',
          '节能以太网（EEE / Green Ethernet）：网卡在低流量间隙短暂节能休眠，对局中触发瞬时几十毫秒抖动甚至 link-down 掉线；',
          '上行缓冲膨胀（Bufferbloat）：Windows 传递优化、OneDrive 或网盘后台同步瞬间塞满 30–50M 家庭上行；',
          '残留代理与虚拟网卡冲突：卸载代理工具后遗留 127.0.0.1 系统代理或与游戏加速器驱动互抢路由表。',
        ],
      },
      {
        id: 'win-verify-cmd',
        heading: '二、Windows 玩家必存的三条底层自检命令',
        paragraphs: ['不靠玄学优化软件，用系统原生命令即可精准核验本机健康度：'],
        codeBlock: {
          label: 'Windows PowerShell 体检与重置命令',
          code: `# 1. 探测本地路由器网关 50 次（有线应 <=1ms 且 0% 丢包）
ping 192.168.1.1 -n 50

# 2. 清理本机 DNS 解析缓存
ipconfig /flushdns

# 3. 虚拟网卡/LSP 冲突异常断网时一键重置（管理员运行后重启）
netsh winsock reset`,
        },
      },
      {
        id: 'win-adapter-table',
        heading: '三、Windows 网卡高级参数调优避坑对照表',
        paragraphs: ['不要盲目跟风网上偏方改动网卡参数，按以下实操建议逐项核对即可：'],
        table: {
          headers: ['网卡/系统选项', '建议设定', '核心原因说明'],
          rows: [
            ['节能以太网（EEE / Green Ethernet）', '禁用（Disabled）', '防止网卡在数据包间歇微休眠引起几十毫秒随机尖峰'],
            ['允许计算机关闭此设备以节约电源', '取消勾选', '避免整机轻负载时网卡断电重连掉线'],
            ['巨型帧（Jumbo Frame）', '保持禁用 / 1514', '公网游戏固定走 1500 MTU，强开巨型帧反而导致分片丢包'],
            ['Windows 更新传递优化', '彻底关闭', '阻止本机和局域网 P2P 上传悄然打满上行带宽'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'Windows 游戏网络优化深度指南', href: '/platforms/windows-network-optimization/', note: '展开查看网卡属性逐项开关与验证方法。' },
      { title: '电脑游戏加速器专题', href: '/accelerators/pc/', note: '对比进程/驱动/TUN 三种接管模式与反作弊兼容。' },
      { title: 'Windows 代理客户端库（8款）', href: '/clients/windows/', note: '如需配置跨境通用代理客户端，查看安全开源列表。' },
    ],
    backlogTopics: [
      { title: 'Intel I225/I226-V 与 Realtek 2.5G 网卡游戏掉线驱动固件排查', keyword: 'I225-V 网卡掉线', intent: '硬件排错', priority: 'P1' },
      { title: 'Windows 11 游戏模式与防火墙专用/公用网络规则核查', keyword: 'Win11 防火墙拦截游戏', intent: '系统设置', priority: 'P2' },
    ],
    faq: [
      { q: '需要把网卡属性里的“巨型帧（Jumbo Frame）”打开来降游戏延迟吗？', a: '不需要！公网互联网标准 MTU 为 1500 字节，开启巨型帧不仅对公网游戏无益，还极易造成数据包分片丢失或网页加载异常。' },
      { q: '关闭 Windows Defender 防火墙能降低游戏延迟吗？', a: '不能降延迟且显著降低系统安全性；只需确认游戏主程序已在专用网络防火墙放行即可。' },
      { q: '杀毒软件自带的“网络加速球”有用吗？', a: '本质仅是清理内存或结束后台进程，无法优化运营商跨境路由。' },
    ],
    dataNote: '基于 Windows 10/11 原生网络管理规范整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'android',
    seoTitle: 'Android 游戏网络优化专题：防杀后台、关闭智能切网与 5GHz 稳定配置',
    seoDescription: '专为安卓手机与平板玩家整理的网络稳定指南：解决 WLAN+ 切蜂窝掉线、厂商 ROM 杀后台断流、蓝牙 2.4GHz 干扰与私人 DNS 配置要点。',
    h1: 'Android 游戏网络优化专题',
    topicType: '移动平台调优型',
    primaryKeyword: 'Android 游戏网络优化',
    longTailKeywords: ['安卓手游跳 Ping', '安卓防杀后台加速', '安卓私人 DNS 设置'],
    searchIntent: '优化安卓端手游联机稳定性',
    keywordBoundary: '本页聚焦安卓系统本身网络与电源设置；手游加速器对比见 /accelerators/mobile/，安卓代理软件库见 /clients/android/。',
    directAnswer: '安卓手游频繁瞬断或延迟忽高忽低，九成源自“智能切换至移动数据（切网换 IP）”“国产 ROM 后台省电杀进程”以及“连接 2.4GHz Wi-Fi 与蓝牙耳机同频干扰”。拆分独立 5GHz Wi-Fi、关闭自动切网并放开应用无限制耗电，是最立竿见影的调优三板斧。',
    sections: [
      {
        id: 'android-fixes',
        heading: '一、安卓玩家立即可做的四项核心设置',
        paragraphs: ['以下四项均属于系统原生开关，无需 Root 即可显著压低移动端抖动：'],
        bullets: [
          '关闭“智能切换移动数据 / WLAN+”：防止 Wi-Fi 轻微波动瞬间切换 5G 导致公网 IP 变更、触发局内强制断线重连；',
          '独立连接 5GHz Wi-Fi：避开拥挤且易与蓝牙耳机共振的 2.4GHz 频段；',
          '配置后台保活白名单：将游戏与加速器在电池管理设为“无限制”并在最近任务栏锁定卡片；',
          '谨慎使用系统级私人 DNS：未遇域名解析异常保持“自动”即可，异常时再短时对比公共 DoT 地址。',
        ],
      },
      {
        id: 'android-rom-matrix',
        heading: '二、主流国产安卓 ROM 防断流与后台保活路径对照',
        paragraphs: ['不同品牌安卓系统的省电清理与双网热切命名不同，按以下路径逐项核查：'],
        table: {
          headers: ['手机系统', '智能切网关闭位置', 'VPN / 加速器防杀后台关键设置', '游戏模式注意项'],
          rows: [
            ['小米 HyperOS / MIUI', 'WLAN → 网络加速 → 关智能切移动网络', '省电策略设“无限制” + 后台自启动 + 卡片加锁', '保留网速保护，关闭盲目后台热切'],
            ['OPPO ColorOS / 一加', 'WLAN → WLAN 助理 → 关自动切换', '耗电管理 → 允许完全后台行为 + 关联启动', '游戏助手内切至电竞/均衡勿频繁省电'],
            ['vivo OriginOS', 'WLAN → 网络设置 → 关智能选网', '高耗电允许后台运行 + 最近任务锁定', '开启后台网速防抢占保护'],
            ['华为 HarmonyOS', 'WLAN → 更多设置 → 关 WLAN+', '应用启动管理改为手动管理（允许后台活动）', '外出弱网勿开启双卡智能频繁切换'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'Android 游戏网络设置教程', href: '/platforms/android-game-network-settings/', note: '查看详细操作路径与排错说明。' },
      { title: '手机游戏加速器专题', href: '/accelerators/mobile/', note: '了解 Android VPNService 单通道限制与免费模式差异。' },
      { title: 'Android 代理客户端库（8款）', href: '/clients/android/', note: '含 v2rayNG / FlClash 及 NekoBox Google Play 安全警告。' },
    ],
    backlogTopics: [
      { title: '安卓手机 Type-C 外接千兆有线网卡打竞技手游实测指南', keyword: '安卓接网线打游戏', intent: '进阶玩法', priority: 'P2' },
    ],
    faq: [
      { q: '安卓系统开启“游戏空间/性能模式”里的网络加速有用吗？', a: '部分手机厂商内置的网络保护可限制同机其他 App 后台抢占带宽，对消除本机干扰有帮助，但不能替代跨境路由优化。' },
      { q: '为什么安卓手机一接蓝牙耳机玩游戏，延迟就开始跳红？', a: '因为蓝牙与 2.4GHz Wi-Fi 共用同一 2.4GHz 无线电频段且手机天线间距极近，切换至 5GHz Wi-Fi 即可彻底根治。' },
      { q: '手机 5G 满格但进宿舍房间就丢包怎么办？', a: '室内 5G 高频穿透衰减大且易反复回落 4G 切基站，室内固定场景优先连稳定 5GHz 宽带 Wi-Fi。' },
    ],
    dataNote: '适用主流 Android 12–16 及国产定制 ROM 系统逻辑。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'ios',
    seoTitle: 'iOS / iPhone 游戏网络优化专题：关闭无线局域网助理、低数据模式与防过热降频',
    seoDescription: '解决 iPhone 与 iPad 玩游戏跳 Ping、突然断线、iCloud 后台抢占上行带宽及无线局域网助理切蜂窝等高频痛点。',
    h1: 'iOS / iPadOS 游戏网络优化专题',
    topicType: '苹果移动平台调优型',
    primaryKeyword: 'iPhone 游戏网络优化',
    longTailKeywords: ['iOS 游戏跳 Ping', '无线局域网助理关闭', 'iPad 联机卡顿'],
    searchIntent: '优化苹果手机和平板联机体验',
    keywordBoundary: '本页聚焦 iOS/iPadOS 系统级网络配置；iOS 第三方代理客户端（Shadowrocket/Stash/Surge）归口 /clients/ios/。',
    directAnswer: 'iPhone 玩游戏突然卡死或重连，首要排查四件事：关闭蜂窝网络底部的“无线局域网助理”、关闭 Wi-Fi 详情里的“低数据模式”、联机前暂停 iCloud 相册视频自动上传占满家庭上行，以及避免边快充边高画质游玩引发机身过热与射频降功率。',
    sections: [
      {
        id: 'ios-checklist',
        heading: '一、iPhone / iPad 联机必关与必查五项设置',
        paragraphs: ['iOS 后台自动化机制非常积极，但以下默认开关经常在打团关键时刻引发高抖动：'],
        bullets: [
          '关闭“无线局域网助理”（设置 → 蜂窝网络底部）：杜绝 Wi-Fi 偶发波动时静默切蜂窝导致 IP 变更掉线；',
          '关闭“低数据模式”：确保系统不主动节流后台心跳同步包；',
          '固定家庭 Wi-Fi 的“私有无线局域网地址”：若你在路由器为 iPhone 绑定了静态 IP 或游戏 QoS 优先规则，MAC 轮换会让 QoS 失效；',
          '暂停 iCloud 照片/云备份同步：刚拍完 4K 视频连上家 Wi-Fi 会瞬间打满宽带上行；',
          '控制散热：摘除厚重保护壳或使用散热背夹，防止芯片与 Wi-Fi 射频同步热节流。',
        ],
      },
      {
        id: 'ios-lag-matrix',
        heading: '二、iPhone / iPad 高频卡顿原因与对症处理表',
        paragraphs: ['区分苹果移动端“真网络丢包”与“温控/后台抢网假高 Ping”，可对照下表快速定界：'],
        table: {
          headers: ['典型现象', '首要怀疑根因', '立即可执行验证与修复', '效果预期'],
          rows: [
            ['每局中途突然断线重连 5 秒', '无线局域网助理触发 Wi-Fi ↔ 5G 切换换了出口 IP', '设置 → 蜂窝网络最底部关闭“无线局域网助理”', '立刻消除切网换 IP 断线'],
            ['晚上充着电打 15 分钟后开始卡顿', '机身过热引起 SoC 与 Wi-Fi/基带同步降频', '拔掉快充线、拆掉厚壳并开低一档画质或配散热背夹', '明显缓解团战微卡与射频断流'],
            ['刚连回家里 Wi-Fi 全体家人网络飘红', 'iPhone 触发 iCloud 照片/视频后台自动上传打满上行', '联机时段暂停 iCloud 同步，或在路由器限制单机上行带宽', '上行恢复空闲，RTT 抖动归零'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'iPhone 游戏网络设置详解', href: '/platforms/iphone-game-network-settings/', note: '逐项图解 iOS 无线局域网与蓝牙干扰排查。' },
      { title: 'iOS 代理客户端库（11款）', href: '/clients/ios/', note: 'Shadowrocket、Stash、Quantumult X、Karing 费用与安装提醒。' },
      { title: '手机游戏网络设置实操教程', href: '/guides/mobile-game-network-guide/', note: '双端通用移动端低抖动配置流程。' },
    ],
    backlogTopics: [
      { title: 'iPad Pro / iPhone 15–17 系列外接 USB-C 有线网口联机实测', keyword: 'iPhone 接网线玩游戏', intent: '实操科普', priority: 'P2' },
    ],
    faq: [
      { q: 'iOS 升级新系统后感觉玩游戏延迟变高怎么办？', a: '刚完成大版本升级的 24–48 小时内系统后台会执行 Spotlight 索引与相册识别同步，建议充电息屏等待索引完成，必要时在“传输或还原 iPhone”中选择“还原网络设置”（注意会清除已存 Wi-Fi 密码）。' },
      { q: 'iPhone 的“限制 IP 地址跟踪”会影响游戏联机吗？', a: '该选项主要作用于 Safari 与邮件隐私保护，一般不干预独立游戏 App 的 UDP 战斗连接。' },
      { q: '外区下载国际服手游时，登录他人共享 Apple ID 安全吗？', a: '存在极高锁机风险！切勿在系统“设置 → iCloud”登录任何陌生共享账号，务必使用本人独立合规账号。' },
    ],
    dataNote: '基于 iOS / iPadOS 现行系统网络设置逻辑整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'macos',
    seoTitle: 'macOS 游戏与网络优化专题：Apple Silicon/Intel 架构区分、AWDL 干扰与有线调优',
    seoDescription: '针对 Mac 用户的网络优化指南：解决隔空投送 AWDL 引起的周期性 Wi-Fi 延迟尖峰、有线扩展坞稳定性、服务优先级设置及芯片架构选包注意事项。',
    h1: 'macOS 网络优化与游戏联机专题',
    topicType: 'macOS 系统调优型',
    primaryKeyword: 'macOS 网络优化',
    longTailKeywords: ['Mac 打游戏跳 Ping', 'macOS AWDL 延迟尖峰', 'Apple Silicon 客户端架构'],
    searchIntent: '解决 Mac 端无线周期性跳 Ping 与网络配置',
    keywordBoundary: '本页聚焦 macOS 系统网络特性；Mac 端 9 款代理客户端库归口 /clients/macos/。',
    directAnswer: 'Mac 无线联机最特有的痛点是苹果生态 AWDL（隔空投送/接力后台点对点扫描）制造的规律性延迟尖峰。稳定联机首选千兆有线 USB-C 扩展坞并在“系统设置 → 网络”中将有线服务顺序拖至 Wi-Fi 之上；安装网络工具时务必区分 Apple Silicon (arm64) 与 Intel (x64) 安装包。',
    sections: [
      {
        id: 'macos-specifics',
        heading: '一、macOS 网络调优的三个专属要点',
        paragraphs: ['相比 Windows，macOS 在网络管理上有三处独特设计值得注意：'],
        bullets: [
          '设置网络服务优先级：打开 系统设置 → 网络 → 底部“...” → 设定服务顺序，确保千兆有线排在 Wi-Fi 第一顺位；',
          '规避无线 AWDL 周期性尖峰：无线游玩时关闭隔空投送（改为“接收关闭”）与通用控制，或直接使用有线网口彻底绕过无线射频扫描；',
          '严格核对芯片架构：M1/M2/M3/M4 芯片下载 arm64 / Apple Silicon 版软件，老款 Intel Mac 下载 x64 版，避免 Rosetta 转译损耗或无法启动。',
        ],
      },
      {
        id: 'macos-cmd',
        heading: '二、macOS 终端快速诊断与清 DNS 缓存命令',
        paragraphs: ['Mac 端无需安装额外工具，打开 Terminal 即可完成基础网关与路由检查：'],
        codeBlock: {
          label: 'macOS Terminal 常用网络命令',
          code: `# 查看默认网关并连续 50 次探测
route -n get default
ping -c 50 192.168.1.1

# 刷新 macOS DNS 缓存
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`,
        },
      },
      {
        id: 'macos-arch-table',
        heading: '三、macOS 芯片架构与网络排错速查表',
        paragraphs: ['安装加速端、代理工具或选择有线扩展坞时按以下基准核对：'],
        table: {
          headers: ['核查项目', 'Apple Silicon（M1–M4）', 'Intel Mac', '游戏联机影响说明'],
          rows: [
            ['软件安装包架构', 'arm64 / Universal', 'x86_64 / x64', '混用架构会触发 Rosetta 2 转译开销或驱动不兼容'],
            ['无线 AWDL 干扰处理', '关闭隔空投送 / 接有线', '关闭隔空投送 / 接有线', '消除 60–120 秒规律跳 Ping 尖峰'],
            ['有线网口优先级', '系统设置拖至首位', '系统设置拖至首位', '避免插着网线仍走 Wi-Fi 出门'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'macOS 代理客户端库（9款）', href: '/clients/macos/', note: '查看 Clash Verge Rev、FlClash、v2rayN 与 Surge Mac。' },
      { title: '如何使用路由追踪教程', href: '/guides/traceroute-tutorial/', note: '掌握 macOS traceroute -n 路由定位方法。' },
      { title: 'macOS 设置使用教程', href: '/guides/macos-setup/', note: '查看有线扩展坞与服务优先级详细指引。' },
    ],
    backlogTopics: [
      { title: 'macOS 上使用 Surge Mac / 软路由网关给主机联机的可行性与局限', keyword: 'Mac 当主机网关', intent: '进阶教程', priority: 'P2' },
    ],
    faq: [
      { q: '为什么 MacBook 接了便宜的杂牌 USB-C 扩展坞网口反而老断流？', a: '廉价多合一扩展坞网卡芯片发热严重且供电不稳，建议选用采用主流 Realtek RTL8153/RTL8156 方案的独立有线网卡或正规品牌扩展坞。' },
      { q: 'Mac 玩云游戏或 Steam Remote Play 串流对网络有什么特殊要求？', a: '串流极度敏感 5GHz Wi-Fi 抖动（哪怕 1 次 80ms 尖峰就会画面花屏），强烈建议主机与 Mac 尽量走有线千兆局域网。' },
      { q: 'macOS 开启“iCloud 专用代理”会影响游戏联机吗？', a: '专用代理主要作用于 Safari 浏览器，通常不接管独立游戏客户端，但排障测试时建议确认系统代理无冲突。' },
    ],
    dataNote: '适用于 macOS 13–16（Apple Silicon 与 Intel 平台）。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'steam',
    seoTitle: 'Steam 游戏网络专题：商店连接、CDN 下载提速与局内联机延迟全分离指南',
    seoDescription: '彻底拆解 Steam 平台三条独立网络链路：解决商店报错 -105/-118、下载速度掉 0B/s 磁盘瓶颈与进游戏后海外战斗服延迟排查。',
    h1: 'Steam 平台游戏网络专题',
    topicType: '平台链路拆解型',
    primaryKeyword: 'Steam 游戏网络',
    longTailKeywords: ['Steam 商店打不开', 'Steam 下载掉 0', 'Steam 联机延迟高'],
    searchIntent: '排查 Steam 商店、下载与联机三类不同问题',
    keywordBoundary: '本页聚焦 Steam 平台生态特有网络机制；通用游戏更新修复详见 /guides/game-update-download-fix/。',
    directAnswer: 'Steam 平台存在三条互不干扰的网络路径：商店/社区走海外 Web 服务（报错 -105/-118 多属跨境访问受阻）、游戏下载走国内高速 CDN（速度掉 0 多属硬盘写入瓶颈或节点拥堵）、而进游戏联机走各游戏独立战斗服或 Steam SDR 中继。排错前务必先分清你卡在三条链路的哪一条。',
    sections: [
      {
        id: 'steam-3-paths',
        heading: '一、Steam 三条独立链路症状对照表',
        paragraphs: ['对应症状选对工具，避免白花冤枉钱：'],
        table: {
          headers: ['故障现象', '所属链路', '常见根因', '最快解决方向'],
          rows: [
            ['商店/创意工坊报错 -118 / -105', '海外 HTTPS Web 链路', '商店域名跨境连接超时或 DNS 异常', '排查 DNS / 仅开启商店加速即可，不影响已购游戏下载'],
            ['下载曲线周期性掉 0B/s', '国内 CDN + 本地磁盘', '机械盘/无缓 SSD 解压写入 100% 满载', '任务管理器看磁盘占用，更换高速 SSD 或切换相邻下载地区'],
            ['进游戏大厅/对局高 Ping 丢包', '游戏战斗服 / Steam SDR', '运营商跨境路由绕道或晚高峰出口拥堵', '定位战斗服 IP 跑路由追踪，评估对应游戏区服加速'],
          ],
        },
      },
      {
        id: 'steam-sdr',
        heading: '二、了解 Steam 数据报中继（Steam Datagram Relay, SDR）',
        paragraphs: [
          'Valve 在 CS2、Dota 2 及众多接入 Steamworks 网络的游戏中使用了全球骨干中继网络（SDR），不仅隐藏玩家真实 IP 防 DDoS，还能自动选择最优中继入口。游玩支持 SDR 的游戏时，如果游戏内控制台显示已自动接入优质低延迟直连中继且 0% 丢包，切勿盲目叠加额外代理反而打乱中继选路。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'Steam 下载速度与游戏延迟区别', href: '/platforms/steam-download-vs-ping/', note: '深度解析为何千兆下载依然进游戏卡顿。' },
      { title: '游戏更新下载异常处理', href: '/guides/game-update-download-fix/', note: '清除 Steam 下载缓存、校验循环与磁盘空间排查。' },
      { title: '电脑游戏加速器专题', href: '/accelerators/pc/', note: '了解启动器与游戏本体协同加速的正确顺序。' },
    ],
    backlogTopics: [
      { title: 'Steam 错误代码 -101 / -105 / -118 / -130 逐条成因与修复手册', keyword: 'Steam 错误代码 118', intent: '故障排查', priority: 'P1' },
    ],
    faq: [
      { q: '为什么 Steam 换了香港或日本下载地区，下载反而更慢了？', a: '因为国内大部分宽带连国内 CDN（上海/广州/北京等）可轻松跑满本地带宽，改到海外下载区反而被迫挤国际出口导致限速。下载优先选离你最近的国内节点。' },
      { q: 'Steam 云存档同步失败怎么办？', a: '核对本机时间准确、排除单文件过大触发超时，并在退出游戏后等待数秒让 Steam 完成上传再关闭客户端或电脑。' },
      { q: '频繁切不同国家节点登录 Steam 商店会被红信封号吗？', a: '普通联机换区通常安全，但严禁在开启海外 IP 时试图跨区修改钱包地区或低价区购入游戏，极易触发 Valve 反欺诈红信。' },
    ],
    dataNote: '基于 Steam 客户端下载机制与 Steamworks SDR 公开架构说明整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'playstation',
    seoTitle: 'PlayStation (PS5 / PS4) 网络连接优化专题：NAT Type 2 改造与 PSN 排错',
    seoDescription: '面向 PS5 与 PS4 玩家的联机网络中心：详解 NAT Type 1/2/3 区别、光猫改桥接、UPnP/静态 IP 配置及 PSN 商店/语音派对故障排查。',
    h1: 'PlayStation (PS5 / PS4) 网络连接优化专题',
    topicType: '主机平台专修型',
    primaryKeyword: 'PS5 网络连接',
    longTailKeywords: ['PS5 NAT Type 3 改 Type 2', 'PSN 连接失败', 'PS5 下载慢'],
    searchIntent: '修复 PS5 NAT 严格与 PSN 联机故障',
    keywordBoundary: '本页聚焦 PS5/PS4 系统网络测试与 NAT Type 2 达成；三主机加速盒对比见 /accelerators/console/。',
    directAnswer: 'PS5 联机顺畅的黄金标准是“千兆有线直连 + 光猫桥接由主路由拨号 + 开启 UPnP”，使系统网络测试稳定显示 **NAT Type 2**。Type 2 已足够应付几乎所有 PSN 联机与语音派对，真正必须根治的是双层 NAT 或 CGNAT 引起的 Type 3。',
    sections: [
      {
        id: 'ps5-nat-guide',
        heading: '一、PS5 家庭网络自检与 Type 3 → Type 2 改造步骤',
        paragraphs: ['进入 PS5 设置 → 网络 → 测试互联网连接，若结果出现“NAT 类型：类型 3”，按以下顺序逐一击破：'],
        bullets: [
          '1. 换用 Cat5e/Cat6 网线连接 PS5 背面 LAN 口至主路由器千兆口；',
          '2. 检查光猫是否处于路由模式——联系运营商将光猫改为桥接模式，由性能稳定的主路由执行 PPPoE 拨号，彻底消灭双层 NAT；',
          '3. 在主路由器后台为 PS5 绑定静态内网 IP 并启用 UPnP；',
          '4. 若确认本地已无双层 NAT 但依然 Type 3，说明宽带处于运营商大内网（CGNAT），可联系运营商核实公网 IPv4 或配合主机加速方案改善。',
        ],
      },
      {
        id: 'ps5-nat-table',
        heading: '二、PS5 / PS4 NAT 类型与 PSN 常见故障对照表',
        paragraphs: ['看懂系统测试页各项指标的实际含金量，避免为无需折腾的数字白花钱：'],
        table: {
          headers: ['PS5 显示状态', '物理网络含义', '对联机与派对语音影响', '建议处理优先级'],
          rows: [
            ['NAT Type 1（开放）', 'PS5 直接进行 PPPoE 拨号获取公网 IP', '互通度最高，但一般家庭不建议长期让主机直连公网', '无需刻意追求'],
            ['NAT Type 2（中等/标准）', '通过路由器防火墙/UPnP 正常转发端口', '绝大多数 PSN 联机、派对与跨平台匹配均流畅正常', '家庭最优推荐状态'],
            ['NAT Type 3（严格）', '存在光猫+路由双层 NAT 或处于运营商 CGNAT 内网', '好友派对频繁报错、无法加入 P2P 房间或匹配极慢', '高优先级修复（桥接/加速）'],
            ['下载速度数值偏低但正常游戏', 'PSN 测试页用单线程探测海外节点', '通常仅反映单连接保守估算，不直接代表真实下载速率', '观察实际游戏下载进度为准'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'PS5 网络连接优化深度指南', href: '/platforms/ps5-network-optimization/', note: '完整步骤与三类 NAT 定义对照。' },
      { title: '主机游戏网络优化专题', href: '/accelerators/console/', note: '对比 PC 共享、路由器插件与专用硬件加速盒。' },
      { title: 'NAT 类型对主机游戏的影响', href: '/network-tech/nat-type-console-gaming/', note: '深入理解 FullCone 与对称型 NAT 底层原理。' },
    ],
    backlogTopics: [
      { title: 'PSN 报错 CE-113212-0 / NW-102307-3 常见网络代码速查', keyword: 'PS5 网络报错代码', intent: '故障排查', priority: 'P1' },
    ],
    faq: [
      { q: 'PS5 测试界面显示的“连接速度（下载/上传）”为什么远低于我家千兆宽带？', a: 'PS5 内置测速连接的是海外 PSN 测试节点且采用保守单线程探测，数值偏低属常态，实际下载游戏请观察具体游戏的剩余时间与实时进度条。' },
      { q: 'PS5 玩单机需要改 NAT Type 2 吗？', a: '纯离线单机不需要；但只要涉及联机共斗、好友语音派对或部分联网验证游戏，Type 2 都是必要底线。' },
      { q: 'PS5 可以直接设置代理服务器来连跨境机场吗？', a: 'PS5 系统网络设置里虽然有 HTTP 代理选项，但只转发商店/网页 TCP 流量，完全不转发游戏内 UDP 战斗包！主机联机必须走路由器透明网关或专业主机加速方案。' },
    ],
    dataNote: '基于 PS5/PS4 系统网络测试机制整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'xbox',
    seoTitle: 'Xbox Series X|S 网络连接专题：解决 NAT 严格、Teredo 失败与多人派对掉线',
    seoDescription: '针对 Xbox 主机特有的 UDP 3074、Teredo IPv6 隧道与双层 NAT 报错，提供路由器设置、备用端口切换与实操验证步骤。',
    h1: 'Xbox Series X|S 网络连接优化专题',
    topicType: '主机平台专修型',
    primaryKeyword: 'Xbox 网络连接',
    longTailKeywords: ['Xbox Teredo 错误', 'Xbox NAT 严格', 'Xbox 无法加入派对'],
    searchIntent: '修复 Xbox Live 联机与 Teredo 故障',
    keywordBoundary: '本页专注 Xbox 生态网络排错；主机硬件加速盒选择归口 /accelerators/console/。',
    directAnswer: 'Xbox 多人联机高度依赖 UDP 3074 端口与 Teredo 穿透机制。遇到“NAT 严格”或“无法获取 Teredo IP”时，核心修复动作是：关闭路由器中的 Teredo 过滤器、消除光猫+路由双层 NAT、开启 UPnP，并在 Xbox 高级网络设置中尝试切换备用端口避开端口占用。',
    sections: [
      {
        id: 'xbox-fix-steps',
        heading: '一、Xbox 常见四大网络故障速查修复',
        paragraphs: ['前往 Xbox 设置 → 常规 → 网络设置，分别运行“测试 NAT 类型”与“测试多人游戏连接”定位报错：'],
        bullets: [
          '检测到双层 NAT：立刻将光猫改为桥接模式由主路由单独拨号；',
          '无法获取 Teredo IP 地址：进入主路由器安全/防火墙页关闭“Teredo Filter / IPv6 隧道过滤”并放行 UDP 3544；',
          '局域网有两台 Xbox 同时联机冲突：在其中一台 Xbox 的“高级设置 → 备用端口选择”中手动指定非 3074 端口；',
          '商店下载卡慢或排队停滞：尝试“高级设置 → 备用 MAC 地址 → 清除”触发完整网络栈重启。',
        ],
      },
      {
        id: 'xbox-troubleshoot-matrix',
        heading: '二、Xbox Live 网络诊断报错与关键端口对照表',
        paragraphs: ['Xbox 与其他主机最大区别在于对 IPv6 Teredo 隧道及备用端口极度敏感：'],
        table: {
          headers: ['诊断页面提示', '底层卡点原因', '对应路由器/主机处理动作', '目标状态'],
          rows: [
            ['检测到双层 NAT', '光猫与主路由器同时开启 NAT 路由模式', '将光猫改桥接模式由主路由独立拨号，并重启 Xbox', '消除双层 NAT 警告'],
            ['无法获取 Teredo IP 地址', '路由器安全策略屏蔽了 UDP 3544 / Teredo 隧道', '关闭路由器“Teredo 过滤器”并启用 IPv6 穿透与 UPnP', 'NAT 显示开放或中等'],
            ['多人连接丢失 / 无法语音', 'UDP 3074 被局域网内第二台主机或设备占用', 'Xbox 高级网络设置 → 备用端口选择，手动切换其他端口', '多人测试提示一切正常'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'Xbox 网络连接问题深度指南', href: '/platforms/xbox-connection-issues/', note: '展开查看标准排查顺序与常见问题。' },
      { title: 'NAT 类型对主机游戏的影响', href: '/network-tech/nat-type-console-gaming/', note: 'Xbox Open/Moderate/Strict 与 RFC 分类对照。' },
      { title: '主机网络设置实操教程', href: '/guides/console-setup/', note: '静态 IP、UPnP 与有线布线配置教程。' },
    ],
    backlogTopics: [
      { title: 'Xbox Game Pass (XGP) 主机与 PC 端下载慢排查对比', keyword: 'Xbox 下载慢怎么办', intent: '故障排查', priority: 'P1' },
    ],
    faq: [
      { q: 'Xbox 显示“NAT 类型：中等”可以正常跟好友联机吗？', a: '可以和“开放”及大部分“中等”玩家顺畅联机，通常无需强求折腾公网直连；只有“严格”或“不可用”才必须修复。' },
      { q: '家里宽带已经开启了原生 IPv6，为什么 Xbox 还是报 Teredo 错？', a: '部分路由器默认防火墙会拦截未经请求的 IPv6 入站 UDP 包或未正确下发前缀，检查路由器 IPv6 防火墙策略并确认 UPnP 已启用。' },
      { q: 'Xbox 换香港或台湾商店地区会改变游戏联机服务器吗？', a: '系统语言/商店地区主要影响商城与定价，实际联机匹配服务器通常仍按你当前网络的真实物理位置与延迟就近分配。' },
    ],
    dataNote: '依据 Xbox Live 官方联机端口与 Teredo 诊断规范整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'switch',
    seoTitle: 'Nintendo Switch 网络设置专题：NAT A/B/C/D/F 全解与 P2P 联机稳定方案',
    seoDescription: '深入解读 Nintendo Switch 网络测试中的 NAT 等级互通矩阵，解决 NAT D/F 无法联机、喷射战士/马车断线与 eShop 下载慢问题。',
    h1: 'Nintendo Switch 网络设置与 NAT 优化专题',
    topicType: '主机 P2P 联机专修型',
    primaryKeyword: 'Nintendo Switch 网络设置',
    longTailKeywords: ['Switch NAT D 怎么办', 'Switch 联机掉线', 'Switch 有线网卡'],
    searchIntent: '解决 Switch NAT 等级差与 P2P 掉线',
    keywordBoundary: '本页聚焦 Switch 特有的 NAT A–F 等级与底座有线优化；通用主机加速盒选择见 /accelerators/console/。',
    directAnswer: 'Nintendo Switch 大量第一方游戏采用无中心服务器的 P2P 联机，对 NAT 容忍度远低于 PS5 和 PC：NAT A/B 可正常联机，而 NAT D/F 几乎必然匹配失败或局内断线。改善路径是：底座千兆有线连接 + 光猫改桥接消双层 NAT + 开启主路由 UPnP；若运营商 CGNAT 锁死 NAT D，再借由支持 FullCone UDP 的主机加速方案提升至 NAT A/B。',
    sections: [
      {
        id: 'switch-p2p',
        heading: '一、Switch NAT 等级实战互通规律',
        paragraphs: ['在 Switch 设置 → 互联网 → 测试连接中核对 NAT 类型：'],
        bullets: [
          'NAT A / B：达标稳态，可与绝大多数玩家顺畅建立 P2P 联机，无需继续折腾玄学参数；',
          'NAT C：偶发无法加入好友房间，建议先做光猫桥接与 UPnP 优化；',
          'NAT D / F：高危受限（多因双层 NAT、手机热点或移动/广电 CGNAT 对称转换引起），必须先消除双层 NAT 或接入支持 FullCone UDP 的加速网关；',
          '硬件提醒：Switch 掌机模式无线芯片抗干扰能力较弱，在家游玩强烈建议使用 OLED 底座自带网口或兼容 USB 有线网卡。',
        ],
      },
      {
        id: 'switch-nat-matrix',
        heading: '二、Nintendo Switch NAT 等级互通与加速决策表',
        paragraphs: ['在 P2P 联机（如《喷射战士》《马力欧赛车》《任天堂明星大乱斗》）中，双方 NAT 等级直接决定能否握手成功：'],
        table: {
          headers: ['Switch 测试 NAT', '可联机对手范围', '常见成因', '解决路径建议'],
          rows: [
            ['NAT A（完全开放）', '可连 A / B / C / D 全部玩家', '公网 IPv4 + 桥接路由/DMZ 或 FullCone 穿透', '最高互通等级，无需再调整'],
            ['NAT B（对称锥形受限）', '可连 A / B / 部分 C', '光猫桥接 + 正常路由器 UPnP 开启', '绝大多数日常联机与港/日匹配已足够'],
            ['NAT C（端口受限）', '仅稳定连 A / B，连 C/D 易报错', '双层 NAT 或路由器默认严格端口策略', '检查光猫桥接、为 Switch 设固定 IP 并开 UPnP'],
            ['NAT D / F（严格/不可穿透）', '几乎仅能连极少数 NAT A 玩家', '移动/广电 CGNAT 大内网、校园网或手机热点', '单靠改 MTU/DNS 无效，须借助支持 FullCone 的主机加速'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'Switch NAT 类型详细说明（A–F 对照表）', href: '/platforms/switch-nat-type-guide/', note: '查看完整等级表与 MTU 勿乱改提醒。' },
      { title: '主机游戏网络优化专题', href: '/accelerators/console/', note: '对比 Switch PC 共享、路由插件与硬件加速盒方案。' },
      { title: 'NAT 类型对主机游戏的影响', href: '/network-tech/nat-type-console-gaming/', note: '从 RFC 标准看懂为什么对称型 NAT 无法 P2P 打洞。' },
    ],
    backlogTopics: [
      { title: 'Switch 错误代码 2618-0513 / 2618-0516（NAT 穿透失败）专项排错', keyword: 'Switch 2618-0513 修复', intent: '报错排错', priority: 'P1' },
    ],
    faq: [
      { q: '为什么我在家连 Wi-Fi 是 NAT D，连手机 4G/5G 热点也还是 NAT D？', a: '移动蜂窝网络普遍采用严苛的运营商级对称 NAT（CGNAT），因此手机热点在 Switch 上几乎清一色显示 NAT D，无法用来改善 NAT。' },
      { q: '网上说把 Switch 的 MTU 从 1400 改成 1500 能提速降延迟，靠谱吗？', a: '仅在部分网络下对大文件下载速度有轻微波动影响，对改善 NAT 类型与降低联机丢包几乎无效；遇到连接异常请恢复默认 1400。' },
      { q: 'eShop 商店打不开或下载太慢，和联机 NAT 是一回事吗？', a: '不是。eShop 商店加载属于 HTTPS 网页访问，联机属于 P2P UDP 打洞；有时 NAT B 的网络联机丝滑但 eShop 加载偏慢，属于正常现象。' },
    ],
    dataNote: '基于 Nintendo Switch 官方网络测试分级与 P2P 联机架构整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'pc-global',
    seoTitle: 'PC 国际服游戏网络专题：跨区登录、反作弊兼容与海外服路由排错',
    seoDescription: '汇总 PC 国际服游戏在登录认证、反作弊内核握手、高 Ping 选服与晚高峰稳态联机中的完整技术要点。',
    h1: 'PC 国际服游戏网络优化专题',
    topicType: 'PC 跨区场景型',
    primaryKeyword: 'PC 国际服游戏延迟',
    longTailKeywords: ['电脑国际服连不上', 'PC 外服延迟优化', '国际服反作弊报错'],
    searchIntent: '解决 PC 端游玩海外国际服的综合网络障碍',
    keywordBoundary: '本页聚焦 PC 端国际服运行环境与启动器排错；具体国际服加速器选购见 /accelerators/global-servers/。',
    directAnswer: 'PC 国际服顺畅联机需同时保障三道关口：本机环境干净（时钟同步、无残留系统代理/Hosts、单一网络工具防与内核反作弊冲突）、区服选择贴合省份物理出海方向（华南港/新，华东华北日/韩），以及在晚高峰用有线连接验证 0% 丢包。',
    sections: [
      {
        id: 'pc-global-key',
        heading: '一、PC 国际服与国服最大的三处网络差异',
        paragraphs: ['从国服转战国际服的 PC 玩家，需要立刻适应以下三个变化：'],
        bullets: [
          '路由必经国际关口局：晚 20:00–23:00 公网出口波动显著高于国服，白天顺滑不代表晚上不丢包；',
          '认证与战斗分离：登录器认证服常部署在欧美或新加坡，战斗服部署在东京/香港，两段均须连通；',
          '反作弊环境敏感：同时挂载开源代理 TUN 与加速驱动极易触发反作弊超时踢出，务必保持单一网络接管。',
        ],
      },
      {
        id: 'pc-global-stage-matrix',
        heading: '二、PC 国际服从登录到实战的三阶段卡点识别表',
        paragraphs: ['玩国际服卡顿并不都是战斗服延迟高，应按阶段定位所属网络链：'],
        table: {
          headers: ['所在阶段', '典型报错表现', '实际连接目标', '对应排查文章'],
          rows: [
            ['1. 账号登录与反作弊初始化', '启动器转圈、验证码加载失败、反作弊报离线超时', '发行商 HTTPS 认证 API 与身份网关', '/troubleshooting/global-server-login-failed/'],
            ['2. 几十 GB 游戏本体或热更下载', '下载速度锁死几百 KB/s 或反复校验卡住', '全球 CDN 分发边缘节点与本机磁盘 I/O', '/guides/game-update-download-fix/'],
            ['3. 正式进入亚太/欧美对局', '局内 Ping 飘红、丢包瞬移、枪线延迟', '具体大区战斗实例 IP（东京/香港/新加坡等）', '/diagnostics/before-after-accelerator-testing/'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '国际服游戏连接优化全攻略', href: '/platforms/global-server-connection-optimization/', note: '三段式拆解登录、更新与战斗服链路。' },
      { title: '国内连接日本游戏服务器延迟高怎么办', href: '/regions/china-to-japan-high-ping/', note: '排查 PC 国际服最热门日服机房绕路问题。' },
      { title: '游戏国际服无法登录怎么办', href: '/troubleshooting/global-server-login-failed/', note: '登录超时、证书错误与验证框空白排查。' },
    ],
    backlogTopics: [
      { title: 'PC 国际服多启动器（Steam/Battle.net/Riot/EA）登录端口与代理隔离指南', keyword: '国际服启动器网络设置', intent: '实操教程', priority: 'P1' },
    ],
    faq: [
      { q: '为什么国服客户端卸载后装了国际服，还是总自动连回奇怪的服务器？', a: '检查 C:\\Windows\\System32\\drivers\\etc\\hosts 文件及系统 DNS 缓存，确认没有遗留旧版加速器的强制域名重定向条目。' },
      { q: 'PC 国际服更新动辄几十 GB，应该开加速器下载还是直连下载？', a: 'Steam 与主流平台往往在国内有高速缓存 CDN，先测直连下载速度；仅当独立海外启动器直连限速至几百 KB/s 时再短时开启下载加速。' },
      { q: '和海外朋友跨洲玩 PC 国际服，怎么减少被踢或高延迟惩罚？', a: '由双方商定地理中点服务器（如国内与美西选东京服），并在游戏前锁定有线连接确保 0% 丢包。' },
    ],
    dataNote: '基于 PC 端常见国际服启动器与跨区联机实操经验整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'platforms',
    slug: 'mobile-global',
    seoTitle: '手机国际服游戏网络专题：热更新卡顿、登录转圈与弱网保活优化',
    seoDescription: '解决 Android 与 iOS 手机玩国际服手游时的资源包校验失败、登录认证超时、账号登录组件异常及切网掉线问题。',
    h1: '手机国际服游戏网络优化专题',
    topicType: '手游跨区场景型',
    primaryKeyword: '手机国际服游戏加速',
    longTailKeywords: ['手游国际服登录失败', '国际服更新卡住', '手机外服掉线'],
    searchIntent: '解决移动端游玩海外国际服的更新与联机障碍',
    keywordBoundary: '本页聚焦手游国际服特有的更新校验与认证痛点；手机系统级网络设置详见 /platforms/android/ 与 /platforms/ios/。',
    directAnswer: '手机国际服卡死最常发生在两个节点：首次进入动辄数 GB 的**热更新资源校验阶段**（Wi-Fi 波动或后台息屏断流导致校验循环）以及**第三方账号授权登录阶段**（如 Google Play / Apple / 国际服发行商 SDK 认证超时）。保持 5GHz 稳态亮屏更新、关闭系统自动切网并确保登录与游戏走同一稳定链路即可解决大部分报错。',
    sections: [
      {
        id: 'mobile-global-issues',
        heading: '一、手游国际服三大高频卡点与精准解法',
        paragraphs: ['逐个击破移动端外服最让人抓狂的三个报错瞬间：'],
        bullets: [
          '首次下载 3–10GB 资源包卡在 99% 或反复校验：切勿息屏切后台！保持亮屏、连 5GHz 路由器附近并确保存储空间余量大于安装包 2 倍；',
          '第三方账号授权跳转一直转圈：检查系统时间是否自动同步、浏览器默认拦截弹窗设置以及授权组件网络连通性；',
          '进对局频繁“网络波动请重试”：关闭 Wi-Fi 助理/智能切 5G，避免 IP 切换导致当前对局会话直接被踢。',
        ],
      },
      {
        id: 'mobile-global-matrix',
        heading: '二、手机国际服核心卡点排查与双端处理表',
        paragraphs: ['对照以下异常症状区分账号地区校验、资源热更卡顿与局内断流：'],
        table: {
          headers: ['卡点阶段', '常见提示特征', 'Android 优先动作', 'iOS / iPadOS 优先动作'],
          rows: [
            ['资源包热更新校验', '99% 卡死、校验失败重下', '保持亮屏、5GHz Wi-Fi、预留双倍空间', '关闭低数据模式、暂停 iCloud 同步'],
            ['第三方账号登录', 'Google/Apple 授权转圈无响应', '确认开启谷歌基础框架与系统时间同步', '排查默认浏览器与拦截插件、确认单隧道'],
            ['局内切网掉线', '每隔几分钟红网重连', '关 WLAN+ 智能切网 + 锁定加速卡片', '蜂窝网络最底关闭无线局域网助理'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '手机游戏加速器专题', href: '/accelerators/mobile/', note: '对比移动端免费激励时长与付费加速方案。' },
      { title: 'Android 游戏网络设置', href: '/platforms/android-game-network-settings/', note: '配置安卓后台无限制保活。' },
      { title: 'iPhone 游戏网络设置', href: '/platforms/iphone-game-network-settings/', note: '关闭 iOS 无线局域网助理与低数据模式。' },
    ],
    backlogTopics: [
      { title: '手游国际服热更新断点续传失败与缓存清理通用排错指南', keyword: '手游国际服热更新失败', intent: '排错教程', priority: 'P1' },
    ],
    faq: [
      { q: '为什么安卓手机装了国际服游戏，点谷歌账号登录一直没反应？', a: '部分国产行货机型默认关闭或精简了 Google Play 服务基础框架，需在系统设置核查谷歌基础服务开关是否已启用并保持网络连通。' },
      { q: '手机国际服更新包可以用 5G 流量下吗？', a: '大型国际服资源包动辄 5–15GB，建议优先在稳定 5GHz 宽带 Wi-Fi 下完成更新，避免消耗巨额套餐流量或因蜂窝波动中断校验。' },
      { q: '手游国际服选亚服还是日服延迟更低？', a: '华南玩家通常亚服（多落香港或新加坡）延迟最低，华东/华北玩家日服（东京）往往与亚服相近甚至更稳，建议进入训练场实测两区丢包后再定。' },
    ],
    dataNote: '基于 Android / iOS 常见海外手游客户端架构与弱网测试经验整理。',
    updatedAt: '2026-11-29',
  },
];
