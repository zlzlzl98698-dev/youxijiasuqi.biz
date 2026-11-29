import type { SecondaryTopicData } from './types';

export const GUIDES_L2: SecondaryTopicData[] = [
  {
    section: 'guides',
    slug: 'accelerator-install',
    seoTitle: '游戏加速器安装教程专题：安全下载渠道、加速模式选择与首次对照验证',
    seoDescription: '手把手带新手完成游戏加速器安全下载、安装权限核查、进程/驱动/路由模式选择、节点筛选及卸载清理残留驱动的完整闭环。',
    h1: '游戏加速器安装教程专题（安全安装与回滚指南）',
    topicType: '实操部署教程型',
    primaryKeyword: '游戏加速器安装教程',
    longTailKeywords: ['游戏加速器怎么安装', '加速器模式怎么选', '卸载加速器断网修复'],
    searchIntent: '安全安装游戏加速器并完成首次区服配置',
    keywordBoundary: '本页聚焦专用游戏加速器的标准安装与首次配置闭环；各系统底层调优见对应平台指南，第三方代理客户端见 /clients/。',
    directAnswer: '安装游戏加速器遵循五个安全步骤：① 仅从官方域名下载安装包（避开搜索引擎广告弹窗的捆绑下载器）；② 安装前退出其他代理客户端的 TUN/系统代理模式防止虚拟网卡打架；③ 优先使用软件默认的自动进程模式，遇反作弊兼容问题再切换驱动/路由模式；④ 选定具体游戏区服后在游戏内验证真实延迟；⑤ 卸载若遇异常断网使用 `netsh winsock reset` 一键回滚。',
    sections: [
      {
        id: 'install-steps',
        heading: '一、标准化五步安装与首次验证清单',
        paragraphs: ['按以下顺序部署，可将安装报错与虚拟网卡冲突降到最低：'],
        bullets: [
          '核对官网渠道：切勿点击带“高速下载器”字样的第三方下载站，防止被静默植入捆绑全家桶；',
          '清理同类冲突：确保桌面端没有同时开启另一款游戏加速器或 Clash/v2rayN 的全局 TUN 模式；',
          '选择合适安装盘：建议安装在纯英文路径的系统固态盘，便于驱动服务注册与日志读取；',
          '先选区服再启动游戏：绝大多数进程拦截模式需要在游戏启动前开启加速，进游戏后再开往往无法接管已建立的 UDP 会话；',
          '验证与记录基线：进入训练场或匹配局开启游戏内网络监视器，确认延迟平稳且无丢包。',
        ],
      },
      {
        id: 'mode-choice',
        heading: '二、加速器内常见的四种模式怎么选？',
        paragraphs: ['不同模式底层拦截深度不同，遇到连不上或反作弊报错时按表切换：'],
        table: {
          headers: ['加速模式', '底层原理', '推荐优先级与适用情形'],
          rows: [
            ['模式一（LSP / 进程代理）', '在应用层针对游戏进程定向转发', '日常默认首选，对系统其他软件影响最小'],
            ['模式二（WFP / 驱动级）', '在 Windows 网络过滤驱动层拦截', '适合启动器与主程序分离、进程模式抓不到的游戏'],
            ['模式三（路由表 / 虚拟网卡）', '创建虚拟网卡按目标网段接管路由', '兼容顽固 UDP 联机与部分主机共享加速场景'],
            ['模式四（强制全局/兼容）', '高权限兜底接管全部相关流量', '仅在其他模式均失败时作为排错兜底方案'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '游戏加速器完整安装指南（长文）', href: '/guides/accelerator-install-complete-guide/', note: '包含完整验证与卸载回滚命令。' },
      { title: '卸载加速器后上不了网一键修复', href: '/guides/fix-no-internet-after-uninstalling-accelerator/', note: '清理残留系统代理、DNS 与 Winsock LSP 目录。' },
      { title: '加速器连不上故障排查', href: '/troubleshooting/accelerator-cannot-connect/', note: '解决驱动安装失败与启动报错。' },
      { title: '专用游戏加速器独立档案库', href: '/network-services/game-accelerators/', note: '核查 6 款主流专用游戏加速器的官方主页与计费模式。' },
    ],
    backlogTopics: [],
    faq: [
      { q: '安装游戏加速器时杀毒软件报“修改网络驱动”正常吗？', a: '只要安装包确系从官方网站下载，提示安装虚拟网卡驱动或防火墙放行属于正常机制；若来源不明则应立即终止。' },
      { q: '为什么已经点了加速，进游戏延迟一点没变？', a: '最常见原因有两个：一是先开了游戏才开加速（需重启游戏）；二是选错了区服节点（例如游戏内匹配的是新加坡服，加速器却选了日服）。' },
      { q: '可以同时开两款游戏加速器叠加“双重加速”吗？', a: '绝对不行！两款软件会争抢系统路由表与 LSP 钩子，轻则延迟暴涨，重则直接断网甚至蓝屏。' },
    ],
    dataNote: '教程适用于主流 Windows 与移动端专用游戏加速器通用安装逻辑。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'windows-setup',
    seoTitle: 'Windows 游戏网络设置教程专题：网卡属性调优、释放后台带宽与网络重置',
    seoDescription: '一步步演示 Windows 10/11 游戏网络实操设置：禁用 EEE 节能以太网、关闭更新传递优化、核查千兆协商与安全重置 Winsock。',
    h1: 'Windows 游戏网络设置教程专题',
    topicType: '分步实操教程型',
    primaryKeyword: 'Windows 游戏网络设置',
    longTailKeywords: ['Win11 网卡设置教程', '关闭节能以太网', 'Windows 网络重置命令'],
    searchIntent: '照着步骤优化 Windows 电脑游戏网络参数',
    keywordBoundary: '本页聚焦可执行的操作步骤与命令回滚；Windows 平台架构与问题全景见 /platforms/windows/。',
    directAnswer: 'Windows 游戏网络设置无需修改高风险注册表，只需按顺序完成四步安全操作：① 在设备管理器网卡“高级”选项卡中关闭“节能以太网（EEE）”与电源管理里的“允许计算机关闭此设备以节约电源”；② 在 Windows 设置中关闭“传递优化”局域网/公网 P2P 上传；③ 确认“设置 → 网络和 Internet → 以太网”显示 1000/1000 Mbps；④ 清理遗留系统代理。',
    sections: [
      {
        id: 'win-step-by-step',
        heading: '一、四步无风险 Windows 调优实操流程',
        paragraphs: ['以下设置全部可在系统原生界面随时一键还原：'],
        bullets: [
          '步骤 1（禁用网卡休眠）：右键开始菜单 → 设备管理器 → 网络适配器 → 右键有线/无线网卡 → 属性 → 电源管理，取消勾选“允许计算机关闭此设备以节约电源”；',
          '步骤 2（关闭节能以太网）：在同一属性窗口切换到“高级”，将“节能以太网（Energy-Efficient Ethernet）”与“绿色以太网”设为 Disabled；',
          '步骤 3（切断系统后台上传）：打开设置 → Windows 更新 → 高级选项 → 传递优化，关闭“允许从其他电脑下载”；',
          '步骤 4（核查系统代理干净度）：打开设置 → 网络和 Internet → 代理，确保未游玩代理软件时“使用代理服务器”处于关闭状态。',
        ],
      },
      {
        id: 'win-rollback',
        heading: '二、验证与异常一键回滚命令',
        paragraphs: ['调优完成后可用以下命令检验本地延迟，若出现异常也可安全重置网络栈：'],
        codeBlock: {
          label: '管理员 PowerShell 验证与回滚',
          code: `# 验证网线协商速率（千兆应显示 1 Gbps）
Get-NetAdapter | Select-Object Name, Status, LinkSpeed

# 仅在网络异常无法联网时执行重置（需重启电脑）
netsh winsock reset
netsh int ip reset`,
        },
      },
      {
        id: 'win-setup-check-table',
        heading: '三、Windows 设置修改前后验证对照表',
        paragraphs: ['所有调优是否真正生效，请用下表核对指标再开局：'],
        table: {
          headers: ['检查项', '异常特征', '健康验收标准'],
          rows: [
            ['网口协商速率', '显示 100/100 Mbps', '稳定显示 1000/1000 Mbps 或更高'],
            ['网关稳定性', 'ping 192.168.1.1 间歇飙到 30ms+', '连续 50 包 ≤1ms（无线 ≤5ms）且 0% 丢包'],
            ['系统代理残留', '卸载加速端后浏览器打不开任何网站', '系统代理关闭，本地 DNS 指向自动或 223.5.5.5'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'Windows 游戏网络实操长文', href: '/guides/windows-game-network-guide/', note: '含详细驱动检查与常见报错排查。' },
      { title: 'Windows 游戏平台优化专题', href: '/platforms/windows/', note: '了解四大本地网络性能杀手原理。' },
      { title: 'Windows 防火墙放行排查', href: '/troubleshooting/firewall/', note: '解决专用/公用网络误拦截游戏端口。' },
    ],
    backlogTopics: [
      { title: 'Windows 11 关闭“随机硬件地址”避免路由器静态 IP 绑定失效教程', keyword: 'Win11 随机硬件地址 关闭', intent: '系统设置', priority: 'P2' },
    ],
    faq: [
      { q: '网上教改注册表里的 TcpAckFrequency 和 TCPNoDelay 有效吗？', a: '该技巧源于十多年前的《魔兽世界》早期 TCP 时代；现代竞技网游绝大多数走 UDP 协议且 Windows 10/11 内核网络栈已大幅优化，乱改注册表收益微乎其微，反而可能拖慢正常网页与文件传输。' },
      { q: '网卡高级设置里的“中断节流（Interrupt Moderation）”需要关吗？', a: '一般保持默认即可；关闭后虽可能减少零点几毫秒本地处理延迟，但会在满速下载时明显推高 CPU 占用。' },
      { q: '为什么我的千兆网卡显示 100 Mbps？', a: '九成是网线老化、水晶头氧化断芯或插在了路由器/光猫的百兆口上，优先更换正规 Cat5e/Cat6 成品网线测试。' },
    ],
    dataNote: '全部操作步骤基于 Windows 10 22H2 与 Windows 11 23H2/24H2 原生菜单核验。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'android-setup',
    seoTitle: 'Android 游戏网络设置教程专题：防杀后台、关闭 WLAN+ 切网与 5GHz 锁定步骤',
    seoDescription: '针对小米、华为/荣耀、OPPO/一加、vivo 与三星等安卓机型，提供防后台断流、禁用智能切换蜂窝与排除蓝牙干扰的实操配置清单。',
    h1: 'Android 游戏网络设置教程专题',
    topicType: '分步实操教程型',
    primaryKeyword: 'Android 游戏设置',
    longTailKeywords: ['安卓关闭智能切换数据', '安卓防杀加速器后台', '小米华为手游网络设置'],
    searchIntent: '按步骤调整安卓手机网络与省电设置以防手游掉线',
    keywordBoundary: '本页聚焦安卓系统设置菜单实操步骤；安卓平台综合问题见 /platforms/android/，手游国际服见 /platforms/mobile-global/。',
    directAnswer: '安卓手游断流排查按四步设置：① 在 WLAN 高级设置中关闭“智能切换移动数据 / WLAN+ / 双网加速切网”；② 单独连接 5GHz Wi-Fi 频段；③ 将游戏与加速器电池策略设为“无限制”并在多任务页加锁；④ 开启游戏空间的后台下载限速保护。',
    sections: [
      {
        id: 'android-steps',
        heading: '一、安卓各品牌通用四步防断线设置',
        paragraphs: ['虽然国产 ROM 菜单名称略有差异，但核心控制项位置高度一致：'],
        bullets: [
          '关闭自动切网：设置 → WLAN → WLAN 助理/高级设置 → 关闭“在 WLAN 与移动网络间智能切换”；',
          '设置电池无限制：设置 → 应用管理 → 找到游戏与加速器 → 省电策略/电池 → 选择“无限制”并允许自启动；',
          '多任务界面锁定：打开加速器后进入最近任务栏，下拉或长按卡片点击“锁定”，防止切回游戏几分钟后 VPNService 被系统回收；',
          '检查私人 DNS：设置 → 更多连接 → 私人 DNS，日常保持“自动”或“关闭”，防止错填失效 DoT 地址导致进不了游戏。',
        ],
      },
      {
        id: 'android-setup-matrix',
        heading: '二、安卓各网络开关调优与回滚核查表',
        paragraphs: ['修改后若不适应日常使用，可按表中“默认恢复项”快速还原：'],
        table: {
          headers: ['设置分类', '联机推荐设定', '主要解决问题', '日常默认还原状态'],
          rows: [
            ['智能切换移动数据 / WLAN+', '关闭', '切网重拨换 IP 造成排位掉线重连', '信号极差的电梯/地下室场景可临时打开'],
            ['应用电池与自启动管理', '无限制 + 允许自启', '切出游戏或锁屏 3 分钟即被杀加速进程', '不常玩的游戏工具可保持智能省电'],
            ['无线连接频段', '独立连接 5GHz SSID', '消除 2.4GHz 与蓝牙耳机同频共振跳红 Ping', '穿多堵承重墙极弱信号下按需切回 2.4GHz'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '手游网络优化完整指南', href: '/guides/mobile-game-network-guide/', note: '涵盖 Wi-Fi、5G 蜂窝与防发烫全流程。' },
      { title: 'Android 游戏网络平台专题', href: '/platforms/android/', note: '查看蓝牙干扰与硬件排查说明。' },
      { title: 'Android 代理客户端安全库', href: '/clients/android/', note: '含 v2rayNG / FlClash 及 NekoBox 风险警示。' },
    ],
    backlogTopics: [
      { title: 'HyperOS / ColorOS / OriginOS / HarmonyOS 防杀后台完整路径对照', keyword: '国产手机防杀后台', intent: '分品牌指南', priority: 'P1' },
    ],
    faq: [
      { q: '手机自带的“Wi-Fi + 5G 双通道并行加速”开着好吗？', a: '部分仅靠简单热切的实现会在信号临界点切换出口 IP 引发局内重连；如果开着反而频繁掉线，建议关掉双通道只锁稳定 5GHz Wi-Fi。' },
      { q: '为什么后台锁定了，手机息屏回个微信再切回游戏还是断了？', a: '因为游戏服务器本身对切出后台心跳超时非常敏感（通常仅宽容 15–30 秒），这属于服务端防挂机机制，非网络故障。' },
      { q: '安卓手机用“开发者选项”里的网络设置能降 Ping 吗？', a: '基本不能，且乱改移动数据始终活跃等功能会显著增加发热与耗电，不建议新手随意改动开发者网络项。' },
    ],
    dataNote: '适用主流 Android 12–16 定制系统，菜单名请以本机系统版本为准。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'ios-setup',
    seoTitle: 'iOS 游戏网络设置教程专题：关闭无线局域网助理、低数据模式与后台刷新控制',
    seoDescription: 'iPhone 与 iPad 联机稳定设置实操清单：精确指明无线局域网助理、低数据模式、私有地址及 iCloud 自动上传的关闭路径。',
    h1: 'iOS / iPadOS 游戏网络设置教程专题',
    topicType: '分步实操教程型',
    primaryKeyword: 'iOS 游戏设置',
    longTailKeywords: ['iPhone 无线局域网助理关闭', 'iOS 低数据模式 游戏', 'iPad 联机设置'],
    searchIntent: '按步骤优化 iPhone / iPad 联机网络设置',
    keywordBoundary: '本页聚焦 iOS 系统菜单具体操作步骤；平台原理见 /platforms/ios/，iOS 代理软件库见 /clients/ios/。',
    directAnswer: '优化 iPhone/iPad 游戏联机只需在系统“设置”里调整四处开关：① 蜂窝网络最底部关闭“无线局域网助理”；② 点击当前 Wi-Fi 右侧感叹号关闭“低数据模式”；③ 联机期间暂停 iCloud 照片与系统更新自动下载；④ 关闭低电量模式防止射频与 CPU 降频。',
    sections: [
      {
        id: 'ios-step-list',
        heading: '一、iPhone / iPad 联机前四步检查路径',
        paragraphs: ['以下开关均在 iOS 原生“设置”内完成，随时可恢复：'],
        bullets: [
          '设置 → 蜂窝网络 → 滑到页面最底部 → 关闭“无线局域网助理”（防止 Wi-Fi 瞬时波动切 5G 导致 IP 变化断线）；',
          '设置 → 无线局域网 → 点当前 Wi-Fi 右侧 ⓘ → 关闭“低数据模式”；若家里路由器按 MAC 做了游戏优先级绑定，可将“私有无线局域网地址”改为固定或关闭；',
          '设置 → 通用 → 后台 App 刷新 → 可按需关闭大型云盘与视频应用后台刷新；',
          '设置 → 电池 → 确认未开启“低电量模式”，并避免边高功率快充边游玩导致过热降频掉帧。',
        ],
      },
      {
        id: 'ios-switch-matrix',
        heading: '二、iOS / iPadOS 各开关对游戏体验的实际影响对照',
        paragraphs: ['改设置前先看清每项开关对应解决的问题与副作用边界，按需调整即可：'],
        table: {
          headers: ['系统设置项', '建议联机状态', '解决的核心故障', '副作用与注意事项'],
          rows: [
            ['无线局域网助理', '强制关闭', 'Wi-Fi 瞬时抖动静默切 5G 导致公网 IP 变了直接掉线', 'Wi-Fi 真彻底断网时需手动关 Wi-Fi 切蜂窝'],
            ['Wi-Fi 低数据模式', '关闭', '防止 iOS 自动压缩/延后游戏后台心跳同步与资源拉取', '无不良影响，对蜂窝不限量套餐无额外开销'],
            ['私有无线局域网地址', '家庭环境可固定', '防止 MAC 地址定时轮换导致路由器限速/QoS 白名单失效', '外出连接公共商场 Wi-Fi 时请保持默认开启以护隐私'],
            ['iCloud 照片/云备份', '联机时暂关或限流', '避免刚拍完高清视频回家连 Wi-Fi 瞬间把上行打满引起高 Ping', '打完游戏记得恢复开启以防丢失重要照片备份'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'iPhone 游戏网络设置长文', href: '/platforms/iphone-game-network-settings/', note: '含外区 App Store 账号与下载注意事项。' },
      { title: 'iOS 游戏平台优化专题', href: '/platforms/ios/', note: '了解苹果移动端的射频与上行干扰成因。' },
      { title: 'iOS 代理客户端资料库（11款）', href: '/clients/ios/', note: '明确标示美区付费状态与免费开源替代。' },
    ],
    backlogTopics: [
      { title: 'iPad Pro / iPhone 15+ USB-C 转有线千兆网卡打手游实操指南', keyword: 'iPhone 接网线打游戏', intent: '进阶玩法', priority: 'P2' },
    ],
    faq: [
      { q: 'iPhone 开启“专用代理（iCloud Private Relay）”会影响游戏延迟吗？', a: 'iCloud 专用代理主要作用于 Safari 与部分系统流量，对大多数原生游戏 UDP 流量无直接影响，但若排查网页登录授权慢可短时关闭对比。' },
      { q: '为什么 iPhone 在家连 5G 蜂窝有时比连家里 Wi-Fi 延迟还低？', a: '说明你家 Wi-Fi 存在 2.4GHz 干扰、穿墙衰减或局域网内有设备占满上行，优先优化家庭 5GHz Wi-Fi 远比长期烧蜂窝流量更稳。' },
      { q: 'iOS 上能同时开两款 VPN/加速器吗？', a: '不能，iOS 系统级 NetworkExtension 同一时刻仅允许一条活跃个人 VPN 隧道，开启新配置会自动顶掉旧连接。' },
    ],
    dataNote: '操作路径基于 iOS 17 / iOS 18 / iPadOS 原生系统设置整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'macos-setup',
    seoTitle: 'macOS 游戏网络设置教程专题：服务优先级排序、有线扩展坞稳定性与 AWDL 排查',
    seoDescription: '指导 MacBook 与 Mac Studio 玩家调整以太网服务顺序、清理残留系统代理、排查 USB-C 扩展坞网卡掉线与 AWDL 无线周期性跳 Ping。',
    h1: 'macOS 游戏网络设置教程专题',
    topicType: '分步实操教程型',
    primaryKeyword: 'macOS 游戏设置',
    longTailKeywords: ['Mac 设定网络服务顺序', 'Mac 玩游戏跳 Ping', 'MacBook 扩展坞网口断流'],
    searchIntent: '按步骤优化 Mac 电脑联机网络环境',
    keywordBoundary: '本页聚焦 macOS 系统设置实操与验证命令；Mac 游戏平台生态见 /platforms/macos/，macOS 代理软件库见 /clients/macos/。',
    directAnswer: 'macOS 联机调优的核心在三步：① 在“系统设置 → 网络 → 设定服务顺序”中把有线以太网拖到 Wi-Fi 最上方，防止插着网线仍偷偷走 Wi-Fi；② 联机时关闭隔空投送（AirDrop）并远离休眠同步以缓解 AWDL 周期性无线抖动；③ 选用带独立主控芯片的稳定 USB-C 有线网卡并关闭系统代理残留。',
    sections: [
      {
        id: 'macos-steps',
        heading: '一、Mac 玩家必做的三步系统网络配置',
        paragraphs: ['通过原生界面与终端命令即可完成全套检查：'],
        bullets: [
          '锁定有线优先：打开系统设置 → 网络 → 点击右下角“...”→ 设定服务顺序，将“USB/雷雳以太网”拖拽至列表首位并保存；',
          '减少无线周期性抖动：若必须使用 Wi-Fi 联机，临时将隔空投送（AirDrop）设为“接收关闭”并暂停 Time Machine 与 iCloud 同步；',
          '检查代理与网络状态：联机前在“网络 → Wi-Fi/以太网 → 详细信息 → 代理”确认网页/SOCKS 代理全部关闭。',
        ],
        codeBlock: {
          label: 'macOS 终端清理 DNS 缓存与测网关命令',
          code: `# 探测路由器网关 50 次验证有线/无线稳定性
ping -c 50 192.168.1.1

# 清理 macOS DNS 缓存（输入密码执行）
sudo dscacheutil -flushcache; sudo killall -HUP mDNSResponder`,
        },
      },
      {
        id: 'macos-setup-check-table',
        heading: '二、macOS 扩展坞与网络接口健康自查表',
        paragraphs: ['用网线直连时建议重点确认扩展坞供电与服务顺序：'],
        table: {
          headers: ['核查维度', '正常表现', '异常处理方式'],
          rows: [
            ['服务顺序优先级', '以太网排在 Wi-Fi 之上', '系统设置 → 网络 → 设定服务顺序调整并应用'],
            ['扩展坞稳定性', 'ping 192.168.1.1 -c 50 零断流', '更换带独立主控与外接供电的 USB-C 网卡'],
            ['AWDL 无线干扰', '无周期性 100ms+ 尖峰', '关闭隔空投送接收，优先插有线'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'macOS 游戏平台优化专题', href: '/platforms/macos/', note: '涵盖 Apple Silicon 与 Intel Mac 差异。' },
      { title: 'macOS 代理客户端资料库（9款）', href: '/clients/macos/', note: '区分 arm64 与 x64 安装包下载提示。' },
      { title: 'Wi-Fi 无线优化实操教程', href: '/guides/wifi-optimization/', note: '改善无线联机信道与干扰环境。' },
    ],
    backlogTopics: [
      { title: 'Realtek RTL8153 / RTL8156 芯片 USB-C 网卡在 macOS 下的节能断流排查', keyword: 'Mac USB-C 网卡断流', intent: '硬件排错', priority: 'P2' },
    ],
    faq: [
      { q: '为什么 MacBook 插上网线后，右上角还显示连着 Wi-Fi？', a: 'macOS 支持双接口同时在线，只要在“设定服务顺序”里把有线排在首位，业务流量就会优先走有线；不放心时也可直接关掉 Wi-Fi 开关。' },
      { q: '为什么 Mac 无线玩游戏每隔几十秒就会突然卡顿一下？', a: '极大概率与苹果生态的 AWDL（Apple Wireless Direct Link，用于隔空投送与接力）切信道扫描有关，插有线网线可彻底绕开。' },
      { q: 'macOS 里的“限制 IP 地址跟踪”会影响游戏吗？', a: '该选项主要作用于 Safari 与邮件跟踪保护，对独立游戏客户端影响极小，排查异常登录时可临时关闭验证。' },
    ],
    dataNote: '基于 macOS Ventura / Sonoma / Sequoia 系统设置结构整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'console-setup',
    seoTitle: '主机网络设置教程专题（PS5 / Xbox / Switch）：静态 IP、UPnP/DMZ 与 MTU 调优',
    seoDescription: '面向主机玩家的一站式联机实操配置：包含网线接入、路由器 DHCP 静态地址绑定、单设备 DMZ/UPnP 开通、MTU 排查与联机加速网关设置。',
    h1: '主机网络设置教程专题（PS5 / Xbox / Switch 实操）',
    topicType: '分步实操教程型',
    primaryKeyword: '主机网络设置',
    longTailKeywords: ['PS5 静态 IP 设置', 'Switch MTU 1500 设置', '主机 DMZ 设置教程'],
    searchIntent: '按步骤为游戏主机配置低丢包、开放 NAT 的家庭网络',
    keywordBoundary: '本页聚焦三大主机通用的家庭网络配置实操步骤；各主机专属排错见 /platforms/playstation/、/platforms/xbox/ 与 /platforms/switch/。',
    directAnswer: '配置游戏主机家庭网络的最稳标准流程为四步：① 优先使用千兆网线直连主路由器（Switch 底座配网口或兼容 USB 网卡）；② 在路由器为机器 MAC 绑定固定局域网 IP；③ 开启路由器 UPnP（若仅一台主力主机且 UPnP 无效再改单机 DMZ，两者不要混开）；④ 保持 MTU 默认 1500（PPPoE 拨号环境通常 1492/1480），切勿盲目乱填怪异数值。',
    sections: [
      {
        id: 'console-four-steps',
        heading: '一、三大主机通用的家庭网络四步调优清单',
        paragraphs: ['只要完成这四步，90% 的家庭局域网层联机障碍都会迎刃而解：'],
        bullets: [
          '步骤 1（消除光猫双层 NAT）：联系宽带运维或自行将光猫改为桥接模式，由你的独立千兆路由器负责 PPPoE 拨号；',
          '步骤 2（绑定固定局域网 IP）：在主机网络信息页抄下 MAC 地址，在路由器“DHCP 静态地址分配”中为其固定一个 IP（如 192.168.1.50）；',
          '步骤 3（打通端口映射）：在路由器开启 UPnP 并重启主机测试 NAT；若仍不理想，关闭 UPnP 后仅对该固定 IP 开启 DMZ 主机；',
          '步骤 4（按需接入主机加速网关）：若裸连仍因运营商 CGNAT 导致 NAT 严格或海外丢包，可使用主机加速盒、软路由插件或电脑共享网关指向主机。',
        ],
      },
      {
        id: 'console-mtu-guide',
        heading: '二、主机 MTU 到底该填多少？（破除“填 1400 提速”玄学）',
        paragraphs: ['不同接入方式的合理 MTU 参考如下，盲目填错反而导致分片掉包：'],
        table: {
          headers: ['网络场景', '推荐 MTU 值', '说明'],
          rows: [
            ['常规以太网 / 路由器 DHCP 自动', '1500（默认）', '绝大多数家庭宽带直接选自动/1500 即可'],
            ['PPPoE 宽带拨号存在分片异常时', '1492 或 1480', '扣除 PPPoE 8 字节封装头，避免大包卡死'],
            ['Switch eShop 下载异常缓慢排查', '仅测试 1400/1500 对比', '非万能加速开关，若无改善请立即还原默认 1500'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'PC 共享加速给 PS5 / Switch 图文指南', href: '/guides/pc-sharing-acceleration-to-ps5-switch/', note: '零硬件成本用 Windows 电脑做主机中继网关。' },
      { title: '主机游戏网络优化专题', href: '/accelerators/console/', note: '对比 PC 共享、加速盒与软路由三种主机加速路径。' },
      { title: '软路由游戏配置教程', href: '/guides/soft-router-setup/', note: '学习用旁路由/主路由统一接管主机联机。' },
      { title: 'NAT 异常专项排错', href: '/troubleshooting/nat-error/', note: '定位双层 NAT 与运营商 CGNAT。' },
    ],
    backlogTopics: [],
    faq: [
      { q: '给 PS5 或 Xbox 开 DMZ 会不会让主机中病毒？', a: '主机系统高度封闭，不存在普通 PC 的勒索木马风险；但切记不要把 PC 或 NAS 放进 DMZ，且 DMZ 只能指定给单台固定 IP 主机。' },
      { q: '为什么给主机配了电脑共享加速，测试连接却获取 IP 失败？', a: '常见于手填子网掩码、默认网关或 DNS 输错一位，或者 Windows 防火墙拦截了局域网入站转发请求。' },
      { q: '家里同时有 PS5 和 Switch，可以同时给两台都开 DMZ 吗？', a: '不行，家用路由器通常只能设置一个 DMZ 目标；多主机家庭必须使用 UPnP 或借助软路由/加速盒分设备管理。' },
    ],
    dataNote: '设置项名称以主流家用千兆路由器与 OpenWrt 界面为参考。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'soft-router-setup',
    seoTitle: '软路由游戏网络配置教程专题：主路由 vs 旁路由拓扑、UDP 转发与防火墙避坑',
    seoDescription: '系统讲解 OpenWrt 软路由用于游戏加速的架构选择：对比主路由与旁路由优缺点，强调单插件原则、fw4 nftables 兼容与仅按需指定主机网关。',
    h1: '软路由配置教程专题（游戏联机拓扑与避坑指南）',
    topicType: '进阶部署教程型',
    primaryKeyword: '软路由游戏网络优化',
    longTailKeywords: ['软路由主路由旁路由区别', 'OpenWrt 主机游戏加速', '旁路由打游戏掉包'],
    searchIntent: '规划稳定不折腾全屋断网的软路由游戏网络架构',
    keywordBoundary: '本页聚焦软路由物理拓扑规划与游戏分流配置思路；5 款 OpenWrt 具体插件档案（OpenClash/Nikki/HomeProxy 等）见 /clients/openwrt/。',
    directAnswer: '家庭软路由服务游戏主机与 PC，最核心的架构决策是“主路由 vs 旁路由”：新手怕折腾断网影响家人，推荐用**旁路由**架构（家人继续走原主路由直连，仅把游戏主机/PC 的网关与 DNS 手动指向旁路由）；追求极致低开销与 SQM 全局流控的高阶玩家，则推荐**光猫桥接 + x86/ARM 软路由做主路由**，且全机严禁同时启用两个透明代理插件。',
    sections: [
      {
        id: 'main-vs-side',
        heading: '一、主路由模式 vs 旁路由模式深度对比',
        paragraphs: ['两种拓扑没有绝对优劣，取决于你对家庭容错率与 SQM 流控的需求：'],
        table: {
          headers: ['架构维度', '软路由做主路由（拨号 + 路由）', '旁路由（单臂网关）模式'],
          rows: [
            ['家庭容错性', '软路由崩了全屋断网，对运维要求高', '极高！旁路由关机只需把主机网关改回主路由即可恢复'],
            ['SQM / CAKE 队列控制', '完美掌控全局上下行，彻底消除 Bufferbloat', '无法控制不经旁路由的其他家庭设备抢网'],
            ['UDP 转发与不对称路由', '流量天然进出对称，游戏 UDP 最省心', '若未开 IP 动态伪装或关闭主路由重定向，极易触发 UDP 丢包'],
          ],
        },
      },
      {
        id: 'soft-router-rules',
        heading: '二、软路由玩游戏不翻车的五条铁律',
        paragraphs: ['绝大多数“旁路由玩游戏比直连还卡”的问题，都踩中了以下五条之一：'],
        bullets: [
          '单插件原则：同一台 OpenWrt 只能启用一个代理插件（如 OpenClash、PassWall2、Nikki 或 HomeProxy 其一），绝不能混开抢防火墙链；',
          '核对内核与防火墙版本：OpenWrt 22.03+ 已迁移至 nftables（fw4），例如 Nikki 项目明确要求 OpenWrt 24.10 及以上版本，刷错插件直接断流；',
          '显式开启 UDP 转发与 FullCone：确认所用节点与插件均开启 UDP 代理，否则游戏能进大厅却无法进入实时对局；',
          '关闭旁路由 DHCP 服务：旁路由模式下务必由主路由统一分配 IP，避免局域网双 DHCP 冲突；',
          '国内大流量与游戏更新分流：把 Steam/主机大补丁 CDN 合理分流，避免几百 GB 更新把跨境节点流量瞬间刷干。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'OpenWrt 软路由客户端档案（5款）', href: '/clients/openwrt/', note: '查看 OpenClash、PassWall2、Nikki、HomeProxy 与 v2rayA 详情。' },
      { title: 'NAT 与 QoS（SQM）技术专题', href: '/network-tech/nat-qos/', note: '了解主路由配合 CAKE 算法压低全屋抖动。' },
      { title: '主机网络设置教程', href: '/guides/console-setup/', note: '在主机上手填旁路由网关与 DNS 的具体步骤。' },
    ],
    backlogTopics: [
      { title: 'OpenWrt 旁路由关闭 ICMP 重定向与开启 Masquerade 解决游戏 UDP 断流', keyword: '旁路由 游戏 UDP 断流', intent: '进阶排错', priority: 'P1' },
      { title: '双网口 N100 软路由搭配无线 AP 的标准家庭游戏网络布线图', keyword: 'N100 软路由 拓扑', intent: '硬件方案', priority: 'P2' },
    ],
    faq: [
      { q: '软路由搭了跨境代理节点，能完全替代专业游戏加速器吗？', a: '不一定。这取决于你所订阅的节点是否支持低抖动 FullCone UDP 转发及目标游戏服优化；普通侧重流媒体下载的机场节点拿来打高强度 FPS 往往不如专用游戏加速器稳。' },
      { q: '旁路由模式下，电脑和手机都需要改设置吗？', a: '不需要全部改。最稳妥的做法是主路由正常服务全家，只给需要走软路由的游戏主机或指定电脑手动填写旁路由 IP 作为默认网关与 DNS。' },
      { q: '软路由硬件性能不够会影响游戏延迟吗？', a: '在开启加密隧道或 SQM 时，若老旧低端路由 CPU 跑满 100%，会直接引入数十毫秒处理抖动，建议关注高负载时的软中断（SIRQ）占用。' },
    ],
    dataNote: 'OpenWrt 版本兼容要求（如 Nikki 需 24.10+）同步自本站 `src/data/clients.json`。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'wifi-optimization',
    seoTitle: 'Wi-Fi 游戏优化教程专题：5GHz 信道规划、频宽选择与避开同频干扰实操',
    seoDescription: '无法拉网线时的最佳补救手册：教你在路由器拆分双频合一、挑选干净 5GHz 信道、合理设置 80MHz 频宽并规避蓝牙与穿墙衰减。',
    h1: 'Wi-Fi 游戏优化教程专题（无线低抖动配置）',
    topicType: '分步实操教程型',
    primaryKeyword: 'Wi-Fi 游戏优化',
    longTailKeywords: ['路由器 5GHz 信道选择', '关闭双频合一 打游戏', 'Wi-Fi 跳 Ping 优化'],
    searchIntent: '在只能连 Wi-Fi 的环境下把无线抖动压到最低',
    keywordBoundary: '本页聚焦无线路由器参数配置实操；有线改造见 /guides/ethernet-optimization/，无线与有线底层物理差异见 /network-tech/wifi-vs-ethernet-gaming/。',
    directAnswer: '无线环境打游戏最怕的不是信号少一格，而是“同频竞争排队”和“在 2.4GHz 与 5GHz 间反复漫游切换”。优化 Wi-Fi 联机立竿见影的四步是：① 在路由器关闭“双频合一”，让游戏设备锁定独立 5GHz Wi-Fi；② 将 5GHz 信道手动固定在干扰较少的高频段（如 149/153/157/161）；③ 穿墙较重时把 160MHz 频宽降回 80MHz 换取更高抗干扰能力；④ 将路由器摆放在高处开阔位置，远离金属弱电箱与微波炉。',
    sections: [
      {
        id: 'wifi-settings',
        heading: '一、家用路由器游戏向 Wi-Fi 参数推荐表',
        paragraphs: ['对照下表逐项检查你家路由器后台的无线设置：'],
        table: {
          headers: ['设置项', '游戏向推荐配置', '背后的工程原因'],
          rows: [
            ['双频合一（Smart Connect）', '关闭（拆分独立 2.4G / 5G 名称）', '防止隔一堵墙时设备自动掉回拥堵的 2.4GHz 引发切频断流'],
            ['5GHz 信道', '优先 149–161 或 36–48（避开邻居扎堆与 DFS 雷达信道）', 'DFS 信道（52–144）检测到雷达信号会强制退避断网数秒'],
            ['5GHz 频宽', '80MHz（穿墙稳定首选）', '160MHz 覆盖窄且易与邻居家重叠干扰，打游戏看重稳而非千兆峰值'],
            ['路由器摆放', '客厅/房间桌面高处，绝不关进金属弱电箱', '金属门与承重墙会造成 15–30dB 信号暴跌与疯狂重传'],
          ],
        },
      },
      {
        id: 'wifi-mesh-note',
        heading: '二、大户型 Mesh 组网玩游戏的两个隐藏坑',
        paragraphs: [
          '如果你家里用了多台路由器做无线 Mesh 组网，注意无线回程每多中继一跳都会成倍放大空口竞争与抖动。务必尽可能采用“有线回程 Mesh”（主副路由间用网线连接），并且游戏主机/电脑直接插在副路由的 LAN 网口上，体验远好于纯无线连接。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'Wi-Fi 与有线网络的游戏差距分析', href: '/network-tech/wifi-vs-ethernet-gaming/', note: '理解半双工 CSMA/CA 冲突避让为何必然产生抖动。' },
      { title: '有线网络优化教程', href: '/guides/ethernet-optimization/', note: '如何低成本把房间无线改成千兆有线。' },
      { title: '路由器导致游戏卡顿排查', href: '/troubleshooting/router-causing-game-lag/', note: '判断老旧路由器是否已成性能瓶颈。' },
    ],
    backlogTopics: [
      { title: 'Wi-Fi 6（OFDMA）与 Wi-Fi 7（MLO）对实时联机游戏低延迟的真实提升评估', keyword: 'WiFi7 游戏延迟', intent: '硬件科普', priority: 'P2' },
    ],
    faq: [
      { q: '为什么买了千元电竞 Wi-Fi 6 路由器，隔两堵承重墙打游戏还是跳 Ping？', a: '无线电波穿过两堵钢筋混凝土墙后衰减极惨，无论路由器多贵都无法违背电磁波物理衰减定律，此时必须拉网线或部署有线回程 Mesh。' },
      { q: '无线网卡天线方向怎么摆信号最好？', a: '全向天线信号呈“甜甜圈”垂直于天线杆水平辐射，同楼层把天线竖直摆放即可，不要把天线尖端直接指着电脑。' },
      { q: '游戏设备连 5GHz 满格信号，延迟还不如有线吗？', a: '满格同房间 5GHz 通常仅比有线多 2–4ms 且大部分时候很稳，但在邻居信道干扰或多人连同一 Wi-Fi 看视频时，偶发抖动仍不如全双工有线绝对稳定。' },
    ],
    dataNote: '信道推荐基于中国大陆地区 Wi-Fi 5GHz 常用开放频段规范。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'ethernet-optimization',
    seoTitle: '有线网络优化教程专题：Cat5e/Cat6 网线选型、光猫改桥接与局域网拓扑建议',
    seoDescription: '打造电竞级零丢包家庭内网的终极教程：避开劣质扁平线与假千兆水晶头，完成光猫桥接改独立路由器拨号与千兆交换机规范组网。',
    h1: '有线网络优化教程专题（千兆布线与光猫桥接）',
    topicType: '分步实操教程型',
    primaryKeyword: '有线网络优化',
    longTailKeywords: ['游戏网线选超五类还是六类', '光猫改桥接好处', '家庭有线千兆降延迟'],
    searchIntent: '通过有线布线与光猫桥接彻底消除局域网物理损耗',
    keywordBoundary: '本页聚焦网线、交换机与光猫桥接物理层实操；无线环境优化见 /guides/wifi-optimization/，Windows 网卡设置见 /guides/windows-setup/。',
    directAnswer: '把游戏设备接入千兆全双工有线网络，是性价比最高、效果最持久的“物理外挂”。标准做法是：选用无氧铜国标 Cat5e（超五类）或 Cat6（六类）成品圆线（避开无屏蔽劣质扁平线），将运营商弱电箱光猫改为“桥接模式”交由独立高性能千兆路由器拨号，再用千兆网线直连 PC 与游戏主机。',
    sections: [
      {
        id: 'cable-guide',
        heading: '一、游戏网线怎么选？别被“八类电竞金丝线”收智商税',
        paragraphs: ['家庭 50 米以内的千兆/2.5G 宽带布线，看清材质与标准远比追求虚高数字重要：'],
        table: {
          headers: ['网线规格', '家庭短距实测能力', '选购建议'],
          rows: [
            ['Cat5e（超五类无氧铜）', '100 米稳跑千兆，30 米内可跑 2.5G', '性价比最高，明线穿管最柔软好走线'],
            ['Cat6（六类无氧铜圆线）', '稳跑千兆/2.5G，短距支持万兆', '新装修与主力游戏机直连首选，抗串扰更好'],
            ['劣质超薄扁平线 / 铜包铝线', '极易氧化降级至百兆或频繁物理错包', '强烈避坑！哪怕标称“七类/八类”扁线也不推荐长距离使用'],
          ],
        },
      },
      {
        id: 'bridge-mode',
        heading: '二、为什么强烈建议“光猫改桥接 + 独立路由器拨号”？',
        paragraphs: [
          '运营商免费送的光猫大多塞在闷热的弱电箱里，芯片性能孱弱却同时扛着光信号解调、拨号、NAT 转发与 Wi-Fi 四项任务。将其改为纯桥接后，它只负责把光信号转为电信号，NAT 转发与队列调度全部交给通风良好的独立千兆路由器，既能消除双层 NAT，又能大幅降低光猫高温死机和晚高峰卡顿。',
        ],
      },
    ],
    relatedLinks: [
      { title: '本地网络逐层自检指南', href: '/guides/local-network-inspection-guide/', note: '核查网线降速、光猫温度与端口协商。' },
      { title: 'NAT 异常与双层 NAT 修复', href: '/troubleshooting/nat-error/', note: '光猫桥接解决主机 NAT 严格的原理。' },
      { title: 'Wi-Fi 与有线游戏对比', href: '/network-tech/wifi-vs-ethernet-gaming/', note: '看懂为什么千兆有线能把内网延迟锁在 1ms 内。' },
    ],
    backlogTopics: [
      { title: '租房无法钻孔走明线时，隐形光纤 vs 电力猫 vs 有线回程 Mesh 实测对比', keyword: '租房拉网线替代方案', intent: '布线方案', priority: 'P1' },
    ],
    faq: [
      { q: '七类、八类网线打游戏比六类网线延迟更低吗？', a: '完全不会！10 米网线里的电信号传输只需约 50 纳秒（0.00005 毫秒），只要线材合格无丢包，超五类、六类与八类网线的游戏 Ping 值完全一致；且家用路由器无真实接地，盲买屏蔽七/八类线反而可能引入干扰。' },
      { q: '光猫改桥接自己不会操作怎么办？', a: '直接拨打电信/联通/移动官方客服电话，报宽带账号要求“将光猫改为桥接模式并核对宽带拨号账号密码”，通常装维师傅几分钟即可远程下发完成。' },
      { q: '房间墙面只有一个网口，接一台百元千兆傻瓜交换机给 PC 和 PS5 共用会增加延迟吗？', a: '正规千兆无网管交换机的端口转发延迟仅微秒级（< 0.05ms），对游戏延迟零感知，完全放心使用。' },
    ],
    dataNote: '线材传输标准遵循 TIA/EIA-568 与 IEEE 802.3 以太网规范。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'guides',
    slug: 'dns-configuration',
    seoTitle: 'DNS 配置教程专题：Windows、手机、主机与路由器安全修改与回滚步骤',
    seoDescription: '汇总全平台 DNS 标准配置操作路径与国内高可用公共 DNS 参考，附修改后清缓存验证方法及异常回滚步骤。',
    h1: 'DNS 配置教程专题（全平台修改与验证）',
    topicType: '分步实操教程型',
    primaryKeyword: '游戏 DNS 配置',
    longTailKeywords: ['游戏 DNS 填什么好', 'PS5 Switch DNS 设置', '路由器修改 DNS 教程'],
    searchIntent: '在不同设备上正确填写与测试游戏常用 DNS',
    keywordBoundary: '本页聚焦跨设备修改 DNS 的具体步骤与选值参考；DNS 底层协议见 /network-tech/dns/，故障排查见 /troubleshooting/dns-error/。',
    directAnswer: '为游戏设备配置 DNS 应遵循“优先运营商默认，异常再切国内大厂公共 DNS”原则。常用稳定候选为阿里 DNS（`223.5.5.5` / `223.6.6.6`）与腾讯 DNSPod（`119.29.29.29`）。修改后务必清空系统缓存并用 `nslookup` 验证，切忌不加测试直接把海外 `8.8.8.8` 设为国内直连主 DNS。',
    sections: [
      {
        id: 'dns-candidates',
        heading: '一、国内玩家常用公共 DNS 参考表',
        paragraphs: ['建议主备填写同一家服务商的两个地址，避免混搭导致 CDN 节点漂移：'],
        table: {
          headers: ['DNS 服务商', 'IPv4 主/备地址', '特点与适用场景'],
          rows: [
            ['运营商自动获取（DHCP）', '由宽带下发', '正常无劫持时首选，本省游戏补丁 CDN 匹配最准确'],
            ['阿里云公共 DNS', '223.5.5.5 / 223.6.6.6', '国内解析速度快、支持 ECS 与 DoH/DoT，排错首选替代'],
            ['腾讯 DNSPod', '119.29.29.29 / 119.28.28.28', '对腾讯系与国内主流 CDN 友好，可用性高'],
            ['114 DNS', '114.114.114.114 / 114.114.115.115', '老牌备用解析，适合作为临时对比排错候选'],
          ],
        },
      },
      {
        id: 'dns-platform-paths',
        heading: '二、四大平台修改与还原操作路径',
        paragraphs: ['如果修改后反而下载变慢，将对应位置切回“自动获取”即可秒级恢复：'],
        bullets: [
          'Windows 10/11：设置 → 网络和 Internet → 以太网/WLAN → DNS 服务器分配 → 编辑为手动 → 填入主备 IPv4 → 终端运行 `ipconfig /flushdns`；',
          'PS5 / Xbox / Switch：主机网络设置 → 选当前连接 → 高级/更改设置 → DNS 设置改为手动 → 填入主备 DNS 后重新运行连接测试；',
          'iOS / Android：点击当前 Wi-Fi 详情 → 配置 DNS / 静态 IP → 填入主备 DNS 并重连 Wi-Fi；',
          '家用路由器全局生效：登录路由器后台 → WAN 口或 DHCP 设置 → 手动填写主备 DNS → 保存后让终端断网重连获取新配置。',
        ],
      },
    ],
    relatedLinks: [
      { title: '改 DNS 真的能治好游戏网络问题吗？', href: '/troubleshooting/changing-dns-effectiveness/', note: '理性评估改 DNS 的有效范围。' },
      { title: 'DNS 诊断专题', href: '/diagnostics/dns-check/', note: '修改前后用 nslookup 验证解析速度与返回结果。' },
      { title: 'DNS 错误排查手册', href: '/troubleshooting/dns-error/', note: '处理 Hosts 残留与解析彻底失败。' },
    ],
    backlogTopics: [
      { title: 'Windows 11 原生启用阿里/腾讯 DoH 加密 DNS 防止运营商劫持图文步骤', keyword: 'Win11 设置 DoH DNS', intent: '进阶设置', priority: 'P2' },
    ],
    faq: [
      { q: '路由器改了 DNS，电脑上也手动填了 DNS，以哪个为准？', a: '以电脑本地手动填写的为准。想要统一由路由器下发管理，须将终端设备保持为“自动获取 DNS”。' },
      { q: '为什么有人推荐 Switch 填韩国或日本公共 DNS 加速 eShop？', a: '该做法本质是试图影响 CDN 解析结果，但跨国发明文 DNS 包本身丢包率高且极不稳定，往往今天有效明天超时，长期使用仍建议保持国内可靠 DNS 或配合主机加速方案。' },
      { q: '改完 DNS 后必须重启路由器吗？', a: '如果在设备本机修改，刷新 DNS 缓存或开关一次飞行模式/网卡即可；如果在路由器修改，需重启路由器或让终端重新连接 Wi-Fi 以获取新的 DHCP 租约。' },
    ],
    dataNote: '公共 DNS 地址为各厂商长期公开服务 IP，请勿使用来历不明的私人小众 DNS 以防流量劫持。',
    updatedAt: '2026-11-29',
  },
];
