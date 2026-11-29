import type { SecondaryTopicData } from './types';

export const DIAGNOSTICS_L2: SecondaryTopicData[] = [
  {
    section: 'diagnostics',
    slug: 'ping-test',
    seoTitle: 'Ping 延迟测试专题：ICMP 与 UDP 局内延迟区别、各游戏阈值与本地基线测量',
    seoDescription: '系统解读 Ping（RTT）测量原理：明确浏览器无法执行真实 ICMP Ping 的技术边界，提供 FPS/MOBA/MMO 延迟参考阈值与本地对照采样命令。',
    h1: 'Ping 延迟测试专题（RTT 测量与阈值评估）',
    topicType: '网络指标诊断型',
    primaryKeyword: 'Ping 延迟测试',
    longTailKeywords: ['Ping 值多少适合游戏', '游戏延迟测试方法', 'ICMP 与 UDP 延迟区别'],
    searchIntent: '判断当前 Ping 是否正常并掌握正确测量方式',
    keywordBoundary: '本页聚焦往返延迟（RTT）原理、测量边界与游戏类型阈值；方差波动见 /diagnostics/jitter-test/，掉包排查见 /diagnostics/packet-loss-test/。',
    directAnswer: 'Ping 代表数据包从本机往返目标服务器的耗时（RTT，毫秒）。FPS 射击与格斗竞技通常建议稳定在 50ms 以内，MOBA 与常规动作网游 80ms 内手感良好，MMO/回合制 120ms 内可流畅游玩。需注意网页端受沙箱限制无法发起真实 ICMP/UDP 游戏服探测，准确基线必须在本地终端或游戏内网络监视器采集。',
    sections: [
      {
        id: 'ping-thresholds',
        heading: '一、不同游戏品类的 Ping 体感阈值参考',
        paragraphs: ['Ping 没有放之四海而皆准的“绝对及格线”，取决于游戏同步架构与客户端预测机制：'],
        table: {
          headers: ['游戏品类', '流畅竞技区间', '勉强可玩区间', '高延迟典型症状'],
          rows: [
            ['战术 FPS / 格斗（CS2、Valorant 等）', '≤ 45 ms', '45–80 ms', '掩体后被击杀、吞子弹、对枪判定明显滞后'],
            ['MOBA / 动作竞技（LOL、DOTA2）', '≤ 65 ms', '65–110 ms', '技能前摇手感发黏、闪现躲技能困难'],
            ['大逃杀 / 生存（Apex、PUBG）', '≤ 75 ms', '75–120 ms', '捡物资延迟、开门回弹、近距离瞬移'],
            ['MMO / 合作 PVE / 卡牌策略', '≤ 110 ms', '110–180 ms', '副本机制躲红圈延迟、跨图加载变慢'],
          ],
        },
      },
      {
        id: 'icmp-vs-game-rtt',
        heading: '二、为什么命令行 Ping 很低，进游戏却显示延迟很高？',
        paragraphs: [
          '操作系统自带的 `ping` 命令发送的是 ICMP Echo 请求，而绝大多数多人联机游戏采用 UDP 或定制 TCP 会话，且真正承载对局的往往是独立的 Battle Server，并非官网域名。',
          '部分运营商或游戏机房会对 ICMP 报文做低优先级限速，或者给官网接入就近 CDN，导致你 Ping 官网只有 20ms，实际对局连东京/新加坡机房却在 90ms 以上。正确做法是始终以游戏内实时显示的 RTT/Latency 曲线为第一依据。',
        ],
      },
      {
        id: 'local-ping-cmd',
        heading: '三、本地三段基线 Ping 采样命令（排除本机与路由器干扰）',
        paragraphs: ['在判断跨国延迟前，先用 50 次连续采样区分家庭内网与公网问题：'],
        codeBlock: {
          label: 'Windows PowerShell 分段延迟基线采样',
          code: `# 1. 探测本地路由器网关（有线正常应 <=1ms，5GHz Wi-Fi 应 <=5ms）
ping 192.168.1.1 -n 50

# 2. 探测国内公共节点，检查省内宽带是否拥堵
ping 223.5.5.5 -n 50`,
        },
      },
    ],
    relatedLinks: [
      { title: 'Ping 值多少适合游戏（完整指南）', href: '/diagnostics/what-is-good-ping-for-gaming/', note: '结合不同同步机制拆解体感分界点。' },
      { title: '游戏延迟与下载速度的区别', href: '/diagnostics/ping-vs-download-speed/', note: '解释为何千兆宽带依然可能高 Ping。' },
      { title: '游戏延迟高排查手册', href: '/troubleshooting/high-ping/', note: '按四层模型定位延迟飙升的真实位置。' },
    ],
    backlogTopics: [
      { title: '单向延迟（OWD）与往返延迟（RTT）不对称对 FPS 判定的影响', keyword: '单向延迟 游戏判定', intent: '进阶原理', priority: 'P2' },
      { title: '如何开启主流 PC 竞技游戏内置网络监视器（Telemetry HUD）', keyword: '游戏显示实时延迟设置', intent: '实操教程', priority: 'P1' },
    ],
    faq: [
      { q: '为什么网站自带的“在线测 Ping 工具”往往不准？', a: '浏览器安全沙箱禁止直接发送 ICMP 或裸 UDP 包，网页工具只能通过 HTTP/WebSocket 请求估算时间，极易混入 TLS 握手与浏览器调度耗时，不能替代本地与局内实测。' },
      { q: '跨洲连美服或欧服，加速器能把 Ping 压到 50ms 以下吗？', a: '不可能。受光缆物理光速传播限制，中国大陆至美西单向物理传播加路由转发往返通常在 130ms 以上，任何声称突破光速的展示均不可信。' },
      { q: '测试 Ping 应该测几次才靠谱？', a: '至少连续采样 50–100 个包，且需在白天闲时与晚间 20:00–23:00 高峰期各测一次对比。' },
    ],
    dataNote: '页面上方的规则自查工具仅用于辅助排查，不伪造真实 ICMP Ping 数据。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'jitter-test',
    seoTitle: '网络抖动（Jitter）测试专题：为何稳定 70ms 比 30–120ms 乱跳更跟手',
    seoDescription: '深入解析网络抖动（Jitter）的计算方式、游戏客户端插值缓冲机制以及造成无线/晚高峰周期性跳 Ping 的根源与排查方法。',
    h1: '网络抖动测试专题（Jitter 波动分析）',
    topicType: '网络指标诊断型',
    primaryKeyword: 'Jitter 抖动',
    longTailKeywords: ['网络抖动多少正常', '游戏跳 Ping 原因', '游戏网络抖动测试'],
    searchIntent: '理解抖动对游戏卡顿的影响并定位抖动源头',
    keywordBoundary: '本页聚焦连续数据包的到达时间方差（Jitter）；静态平均延迟见 /diagnostics/ping-test/，长时 P95/P99 统计见 /diagnostics/stability/。',
    directAnswer: '抖动（Jitter）衡量相邻数据包延迟的变化幅度。竞技游戏通常要求 Jitter 控制在 5–10ms 以内；若延迟在 35ms 与 110ms 之间反复剧烈摆动，游戏客户端会被迫拉大插值缓冲（Interpolation Buffer），导致人物拉回、技能判定漂移，实际手感远差于恒定 70ms 的直线网络。',
    sections: [
      {
        id: 'jitter-impact',
        heading: '一、为什么游戏引擎最怕 Jitter 而不是恒定延迟？',
        paragraphs: [
          '现代联机引擎的滞后补偿（Lag Compensation）与运动预测算法依赖“到达间隔可预期”。当网络恒定在 65ms 时，引擎只需很小的缓冲队列即可平滑渲染；一旦相邻包间隔在 10ms 到 90ms 间随机跳跃，队列不断欠载或堆积，玩家就会感受到肉眼可见的瞬移与开枪延迟感不一致。',
        ],
        table: {
          headers: ['抖动区间（Jitter）', '联机手感评价', '常见触发根源'],
          rows: [
            ['≤ 5 ms', '优秀（电竞级平滑）', '千兆有线连接 + 无队列积压 + 稳定线路'],
            ['5 – 15 ms', '良好（常规可玩）', '高质量 5GHz Wi-Fi 或轻微跨省路由波动'],
            ['15 – 40 ms', '明显发黏/偶发拉回', '2.4GHz 干扰、局域网有人刷视频/上传、晚高峰轻微拥堵'],
            ['> 40 ms', '严重失控/频繁瞬移', '上行 Bufferbloat 缓冲膨胀、无线穿墙弱信号、国际出口重度拥堵'],
          ],
        },
      },
      {
        id: 'jitter-sources',
        heading: '二、三大高频抖动源快速区分法',
        paragraphs: ['通过同时监测“网关延迟”和“目标服延迟”，三分钟即可锁定抖动出自哪一层：'],
        bullets: [
          '如果连本地路由器（192.168.1.1）都出现周期性 1ms→60ms 尖峰：问题 100% 在本机无线网卡扫描、Wi-Fi 同频干扰或网线/路由器过热；',
          '如果网关平稳但一有人传文件/云盘备份全网跳 Ping：典型家庭宽带上行 Bufferbloat（队列膨胀），需在路由器开启 SQM/QoS 限速留出 10% 上行余量；',
          '如果仅在晚 20:00–23:00 且只针对海外服务器抖动：属于运营商国际出口拥堵或加速节点超售。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'Jitter 抖动对游戏的影响深度解读', href: '/diagnostics/jitter-impact-on-gaming/', note: '拆解客户端插值缓冲与延迟方差的关系。' },
      { title: '突然跳 Ping 故障排查', href: '/troubleshooting/sudden-ping-spike-fix/', note: '按步骤定位周期性尖峰。' },
      { title: '带宽与缓冲膨胀（Bufferbloat）专题', href: '/diagnostics/bandwidth/', note: '理解为何闲置上行不足会引爆全屋抖动。' },
    ],
    backlogTopics: [
      { title: 'Windows WLAN AutoConfig 周期性后台扫描导致每 60 秒跳 Ping 修复', keyword: 'Windows 定时跳 Ping', intent: '系统排错', priority: 'P1' },
      { title: 'macOS AWDL 隔空投送接口引发周期性无线抖动排查', keyword: 'Mac AWDL 跳 Ping', intent: '系统排错', priority: 'P2' },
    ],
    faq: [
      { q: '为什么平均 Ping 只有 40ms，打起架来却像 200ms？', a: '因为平均值掩盖了瞬时尖峰。若 95% 的包是 35ms，但关键对枪那 5% 飙到 180ms（高 Jitter / 高 P99），体感就会出现明显卡顿与判定丢失。' },
      { q: '拉网线能消除所有抖动吗？', a: '有线连接能几乎彻底消除家庭局域网无线层的抖动，但无法消除同网段设备占满上行带宽或运营商国际出口晚高峰造成的公网抖动。' },
      { q: '游戏内如何查看实时抖动？', a: '在游戏设置中开启网络延迟曲线图或详细网络统计（如 CS2 的 Telemetry、Valorant 的 Network RTT Jitter 图表），观察曲线是否为平滑直线。' },
    ],
    dataNote: '抖动判定需连续采样至少 60 秒以上，单次快照无法反映真实波动。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'packet-loss-test',
    seoTitle: '丢包率（Packet Loss）测试专题：区分真丢包、上下行方向与中间跳限速误判',
    seoDescription: '教玩家科学测量与判读游戏丢包率：识别中间路由 ICMP 限速伪丢包，区分上行丢包与下行丢包对操作和画面的不同破坏。',
    h1: '丢包率测试专题（Packet Loss 科学判读）',
    topicType: '网络指标诊断型',
    primaryKeyword: '游戏丢包率测试',
    longTailKeywords: ['丢包率怎么测', '游戏丢包多少算正常', 'MTR 伪丢包识别'],
    searchIntent: '准确测量丢包率并避免被中间路由误导',
    keywordBoundary: '本页聚焦丢包测量方法论与上下行/伪丢包鉴别；实际排错修复流程见 /troubleshooting/packet-loss/。',
    directAnswer: '实时联机游戏的理想丢包率应严格为 0%；持续超过 1% 即可明显感知吞操作、人物回弹或语音断续，超过 3% 基本无法正常竞技。使用 MTR 排查时须牢记核心原则：只有“某一跳开始出现丢包并一路延续到最终目标跳”，才构成真实链路丢包；仅中间单跳丢包而终点为 0% 属于路由器 ICMP 限速，并非故障。',
    sections: [
      {
        id: 'up-vs-down-loss',
        heading: '一、上行丢包 vs 下行丢包：局内表现完全不同',
        paragraphs: ['许多游戏监视器会分别显示 Inbound（下行）和 Outbound（上行）丢包率，两者的排查优先级截然不同：'],
        table: {
          headers: ['丢包方向', '局内典型现象', '高频排查重点'],
          rows: [
            ['上行丢包（Outbound）', '自己按技能没反应、开枪不扣弹/吞枪、走路突然被拉回原位，但看别人动得挺顺', '本机无线信号弱、家庭上行被网盘/直播/下载软件上传塞满、光猫发送端故障'],
            ['下行丢包（Inbound）', '其他玩家突然原地踏步后瞬间瞬移、敌人凭空冒出、语音变成电音或直接静音', '运营商国际回程拥堵、加速器回程节点负载过高、本地防火墙/QoS 异常丢包'],
          ],
        },
      },
      {
        id: 'false-packet-loss',
        heading: '二、用 MTR 排查时最容易踩的坑：伪丢包（Control Plane Policing）',
        paragraphs: [
          '骨干网核心路由器为了防止遭受 Ping 洪水攻击，普遍会对发往路由器自身 CPU 的 ICMP TTL 超时回复进行速率限制。这会导致你在 MTR 报告的第 4 跳或第 7 跳看到高达 40% 的丢包，但最后到达游戏服务器的第 15 跳丢包率却是 0%。',
          '这种现象只是核心路由器“懒得回你的探测包”，并不代表它丢弃了经过它的游戏业务数据。真正需要警惕的，是从某一跳出现非零丢包且后续每一跳直到终点都维持或放大丢包率的情况。',
        ],
      },
    ],
    relatedLinks: [
      { title: '游戏丢包率如何科学判断', href: '/diagnostics/how-to-measure-packet-loss/', note: '完整对比 Ping、MTR 与游戏内统计的差异。' },
      { title: '网速正常但游戏丢包怎么办', href: '/troubleshooting/packet-loss-with-normal-speed/', note: '解析为何测速满带宽依然丢包。' },
      { title: '游戏丢包专项排查中心', href: '/troubleshooting/packet-loss/', note: '从物理网线到跨境链路逐层排除。' },
    ],
    backlogTopics: [
      { title: 'UDP Flood 限速与 QoS 策略导致的特定端口丢包检测方法', keyword: '运营商 UDP 限速丢包', intent: '深度排错', priority: 'P1' },
      { title: '光猫光衰过大（收光功率低于 -27dBm）引发间歇性丢包判断', keyword: '光衰过大 游戏丢包', intent: '硬件排错', priority: 'P1' },
    ],
    faq: [
      { q: '为什么测速软件跑满 500M，进游戏却 5% 丢包？', a: '测速走的是国内近距离多并发 TCP 大包测试，重传机制会掩盖丢包；而游戏走海外低并发 UDP 小包，哪怕 2% 丢包都会直接暴露为吞指令与卡顿。' },
      { q: '丢包率 0.5% 需要折腾排查吗？', a: '对于普通休闲游戏可忽略；但如果是高分段 FPS 竞技，建议先检查是否为 Wi-Fi 引起，换有线测试能否归零。' },
      { q: '重装系统能解决游戏丢包吗？', a: '绝大多数丢包发生在网卡驱动、局域网硬件或公网路由环节，盲目重装系统往往无法根治，应先分段 Ping 网关定位责任层。' },
    ],
    dataNote: '请结合游戏内统计与本机连续 MTR 报告交叉验证，避免以单跳限速误判骨干故障。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'traceroute',
    seoTitle: '路由追踪（Traceroute / MTR）专题：看懂每一跳 AS 号、绕路特征与瓶颈定位',
    seoDescription: '手把手教玩家使用 Windows tracert、WinMTR 与 NextTrace 追踪游戏服务器路由：识别 163/4837/CMI/CN2 跳点与中美欧绕路。',
    h1: '路由追踪专题（Traceroute / MTR 实战）',
    topicType: '工具实操诊断型',
    primaryKeyword: 'Traceroute 路由追踪',
    longTailKeywords: ['如何查看游戏服务器路由', 'WinMTR 怎么看', 'NextTrace 路由追踪'],
    searchIntent: '通过路由追踪定位延迟暴增或绕路的具体跳点',
    keywordBoundary: '本页聚焦路由追踪工具选择与结果判读方法；具体路由协议原理见 /network-tech/international-routing/，完整图文步骤见 /guides/traceroute-tutorial/。',
    directAnswer: '路由追踪通过逐级递增 TTL 值揭示数据包从你家到目标服务器的完整路径。相比单次 `tracert`，玩家排查游戏问题更推荐使用 `WinMTR` 或 `NextTrace`：前者能连续发包同时展示每跳平均/最差延迟与丢包，后者能直接标注每一跳的地理位置与运营商 AS 编号，一眼识破是否绕道欧美。',
    sections: [
      {
        id: 'trace-tools',
        heading: '一、三款主流路由追踪工具如何选？',
        paragraphs: ['按操作系统与诊断深度选择合适的工具，避免只看单次快照下结论：'],
        table: {
          headers: ['工具名称', '适用系统', '核心优势', '典型局限'],
          rows: [
            ['系统自带 tracert / traceroute', '全平台原生', '无需安装，30 秒快速看大致路径', '每跳仅探测 3 次，无法反映连续丢包与抖动'],
            ['WinMTR / mtr', 'Windows / macOS / Linux', '持续发包统计 Loss%、Avg、Worst，最适合抓偶发丢包', '默认不带国内精细 GeoIP 与骨干网别名'],
            ['NextTrace', '全平台开源 CLI', '自动标注物理城市、AS 号与骨干网（163/CN2/4837/CMI），支持 TCP/UDP 探测', '需在命令行运行，新手需熟悉基础参数'],
          ],
        },
      },
      {
        id: 'trace-reading',
        heading: '二、看懂路由追踪结果的四个关键分段',
        paragraphs: ['一份典型的跨境路由表通常可划分为四段，每段跳变都有明确物理意义：'],
        bullets: [
          '第 1–2 跳（家庭内网与光猫/小区接入）：正常应低于 3ms，若此处高延迟或丢包，先查网线、Wi-Fi 与光猫；',
          '第 3–6 跳（地市城域网至省会/三大国际出口）：常见北上广出口节点，延迟通常在 10–40ms 区间；',
          '第 7–10 跳（跨境出海与海底光缆段）：这里延迟跨步最明显，需重点观察是否直飞香港/东京/新加坡，还是先绕去了美国西海岸（延迟瞬间飙升 150ms+）；',
          '最后数跳（海外机房接入与目标服）：部分游戏机房禁 Ping，最后几跳出现 `* * *` 属正常防火墙策略，不代表断网。',
        ],
      },
      {
        id: 'trace-cmd',
        heading: '三、常用路由追踪命令模板',
        paragraphs: ['排查时建议加上 `-d`（禁用反向 DNS 解析）以大幅加快输出速度：'],
        codeBlock: {
          label: 'Windows / macOS / Linux 路由追踪示例',
          code: `# Windows 快速路由追踪（-d 跳过主机名解析）
tracert -d <目标服务器IP>

# macOS / Linux TCP 模式追踪（绕过部分 ICMP 禁 Ping）
traceroute -n <目标服务器IP>`,
        },
      },
    ],
    relatedLinks: [
      { title: '如何查看游戏服务器路由', href: '/diagnostics/how-to-check-game-server-route/', note: '包含如何通过资源监视器获取当前游戏对局 IP。' },
      { title: 'Windows 资源监视器提取对局 IP 实战', href: '/diagnostics/find-game-server-ip-resource-monitor/', note: '30 秒区分大厅 CDN 与真实 UDP 战斗服 IP。' },
      { title: 'Traceroute 完整上手教程', href: '/guides/traceroute-tutorial/', note: '逐步演示解读真实跳点与归因。' },
      { title: '国际网络路由与海缆绕路原理', href: '/network-tech/international-routing/', note: '理解为何会出现跨洲绕路。' },
    ],
    backlogTopics: [
      { title: '去程路由与回程路由不对称（Asymmetric Routing）实战分析', keyword: '去程回程路由不一致', intent: '进阶排查', priority: 'P1' },
    ],
    faq: [
      { q: '为什么路由追踪时中间某几跳全是星号（* * *），但游戏能正常连？', a: '星号仅表示该跳路由器不回应 ICMP TTL 超时包（出于安全策略隐藏自身），只要后续跳点能继续响应并到达目标，就完全正常。' },
      { q: '追踪出来的路由能看出回程怎么走吗？', a: '不能！你在本机执行的 Traceroute 只能看到“去程路由（你 → 服务器）”，服务器发回给你的“回程路由”可能走了完全不同的海缆和运营商。' },
      { q: '开了游戏加速器再跑 tracert 有用吗？', a: '如果加速器仅采用进程/驱动级分流且只代理游戏主程序，命令行 `tracert` 仍走本地直连，不会经过加速通道，因此需注意测试口径是否一致。' },
    ],
    dataNote: '路由追踪需以本机实时获取的游戏区服 IP 为准，切勿盲目用官网域名替代对局服。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'stability',
    seoTitle: '网络稳定性评估专题：P50/P95/P99 尾延迟、晚高峰采样与断线重连指标',
    seoDescription: '建立科学的长期网络稳定性评估体系：用 P95/P99 尾延迟替代平均值幻觉，覆盖晚高峰 20:00–23:00 连续采样与长会话稳定性验证。',
    h1: '网络稳定性评估专题（长时采样与尾延迟指标）',
    topicType: '评测方法论型',
    primaryKeyword: '游戏网络不稳定',
    longTailKeywords: ['P95 延迟含义', '游戏晚高峰稳定性', '网络长时稳定性测试'],
    searchIntent: '学会区分真稳定与短时测速假象',
    keywordBoundary: '本页聚焦长时段稳定性指标（P50/P95/P99 与晚高峰衰减）；单次测试规范见 /diagnostics/test-methods/，稳定型加速器选型见 /accelerators/stable/。',
    directAnswer: '判断一条线路或一款加速器稳不稳，绝不能看白天闲时 10 秒钟的“平均 Ping”。真正决定竞技手感的，是晚间 20:00–23:00 连续 30 分钟以上的 P95/P99 尾延迟、最大连续丢包时长以及是否触发局内断线重连。',
    sections: [
      {
        id: 'percentile-metrics',
        heading: '一、为什么专业评测必须看 P50 / P95 / P99？',
        paragraphs: [
          '在一局 30 分钟的竞技对局中，客户端可能收发数万个状态更新包。哪怕 98% 的时间延迟都在 45ms，只要每隔两分钟出现一次 2 秒钟的 300ms 尖峰或连续丢包，玩家依然会在关键团战中直接阵亡。',
        ],
        table: {
          headers: ['统计分位', '工程含义', '对游戏体验的真实意义'],
          rows: [
            ['P50（中位数）', '50% 的样本低于此值', '反映常态下最基础的物理路由距离'],
            ['P95（95 分位）', '95% 的样本低于此值', '衡量绝大多数对局时间内的手感上限，最适合横向对比稳定性'],
            ['P99（99 分位）', '最差的 1% 尾部样本', '直接暴露瞬时卡顿、抽帧拉回与偶发拥堵尖峰'],
            ['最长连续丢包', '连续未收到回应的包数', '决定是否会直接触发游戏踢出对局/断线重连'],
          ],
        },
      },
      {
        id: 'peak-hour-audit',
        heading: '二、晚高峰 20:00–23:00 的“黄金压测窗口”',
        paragraphs: [
          '家庭宽带共享城域网出口，跨国链路共享海缆与中转带宽。工作日上午 10 点的测试结果几乎没有区分度，廉价超售线路也能跑出漂亮曲线。任何打算购买季卡或年卡的服务，都必须在周五至周日晚 20:30–22:30 连续打满至少 3 局完整对局后再做决定。',
        ],
      },
    ],
    relatedLinks: [
      { title: '如何科学评估加速器稳定性', href: '/accelerators/how-to-evaluate-stability/', note: '落地到加速器筛选的稳定性考核清单。' },
      { title: '晚高峰拥堵诊断指南', href: '/guides/network-congestion-diagnosis/', note: '区分小区宽带拥堵与跨境出口拥堵。' },
      { title: '延迟忽高忽低排错指南', href: '/troubleshooting/unstable-ping-troubleshooting/', note: '排查长时波动的具体诱因。' },
    ],
    backlogTopics: [
      { title: '运营商 PPPoE 48 小时强制重拨对挂机与长对局断线的影响', keyword: '宽带定时断线重拨', intent: '宽带机制', priority: 'P1' },
      { title: '家用路由器 NAT 连接数表项老化与高并发内存泄漏监测', keyword: '路由器长时间卡顿重启', intent: '硬件维护', priority: 'P2' },
    ],
    faq: [
      { q: '为什么同样是晚 9 点，周一到周四很稳，周五周六晚就掉包？', a: '周末晚间家庭娱乐、流媒体直播与游戏并发流量叠加达到全周峰值，普通 163 出口及超售中转带宽最容易在周末晚间击穿。' },
      { q: '看测速网站的“下载速度曲线平稳”能代表游戏稳吗？', a: '不能。下载测速以大包高吞吐为目标，允许短时缓冲重传；游戏稳定性关注毫秒级连续小包的到达纪律。' },
      { q: '路由器每隔一两周就变卡，重启就好了是怎么回事？', a: '常见于低端光猫或老旧路由器内存不足、NAT 会话表堆积或散热不良，建议改光猫桥接并搭配散热良好的独立千兆路由器。' },
    ],
    dataNote: '本站未来发布的游戏加速对比测试将统一采用 P50/P95/P99 与晚高峰长时采样口径。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'bandwidth',
    seoTitle: '带宽测试与缓冲膨胀（Bufferbloat）专题：为何千兆宽带玩游戏依然卡顿',
    seoDescription: '拆解下载带宽、上行带宽与游戏实际流量需求的真相，深度科普 Bufferbloat 缓冲膨胀原理及 SQM/QoS 消除排队延迟的方案。',
    h1: '带宽测试专题（吞吐量与 Bufferbloat 缓冲膨胀）',
    topicType: '网络原理诊断型',
    primaryKeyword: '游戏延迟与带宽',
    longTailKeywords: ['千兆宽带游戏卡顿', 'Bufferbloat 缓冲膨胀', '游戏需要多少上行带宽'],
    searchIntent: '理解带宽与延迟的关系并解决合租/多设备抢网',
    keywordBoundary: '本页聚焦带宽容量、上下行不对称与队列排队延迟；具体路由器 QoS 配置见 /network-tech/nat-qos/，更新下载限速见 /troubleshooting/update-failed/。',
    directAnswer: '绝大多数多人联机游戏对局本身仅消耗 0.1–1 Mbps 双向小包流量，远低于百兆或千兆宽带上限。千兆宽带依然卡顿，核心原因几乎不是“下载带宽不够”，而是“家庭上行带宽窄（通常仅 30–50 Mbps）”，一旦云盘备份、BT 上传、直播推流或微信传视频把上行塞满，路由器队列瞬间积压引发数百毫秒的 Bufferbloat（缓冲膨胀）。',
    sections: [
      {
        id: 'bandwidth-myth',
        heading: '一、下行 1000M ≠ 游戏低延迟：认清家宽不对称短板',
        paragraphs: [
          '运营商宣传的“千兆宽带”通常指下行峰值 1000 Mbps，但上行带宽往往仅给到 30–50 Mbps（上下行比例高达 20:1）。当家中另一台手机开启相册自动备份，或电脑后台悄悄做 P2P 上传时，仅需 4–5 MB/s 就会彻底打满上行管道，所有游戏操作指令被迫排在巨大视频数据包后面等待发送。',
        ],
        table: {
          headers: ['使用场景', '典型带宽占用', '是否容易触发游戏卡顿'],
          rows: [
            ['纯联机对局（不含语音）', '下行 100–600 Kbps / 上行 50–300 Kbps', '极低，20M 宽带也绰绰有余'],
            ['语音开黑 + 在线听歌', '约 0.3–1 Mbps', '极低，对延迟基本无影响'],
            ['手机相册云备份 / 网盘同步 / BT 做种', '瞬间打满全部 30–50 Mbps 上行', '极高！最常见的合租/家庭跳 Ping 元凶'],
            ['Steam / 主机满速下载大型补丁', '打满下行并产生大量 TCP ACK 上行回包', '高！未限速下载时极易拖垮同网联机'],
          ],
        },
      },
      {
        id: 'bufferbloat-fix',
        heading: '二、三招彻底消除 Bufferbloat 排队延迟',
        paragraphs: ['不需要盲目升级更贵的 2000M 宽带，按以下顺序即可低成本根治：'],
        bullets: [
          '下载软件主动限速：在 Steam、战网、BT 客户端中将下载上限设为宽带峰值的 75%，上传上限设为家庭上行的 50% 以内；',
          '排查隐蔽上行大户：关闭 Windows 传递优化、网盘后台 P2P 加速与电视盒子后台插件；',
          '路由器启用 SQM（CAKE / fq_codel）：在支持 OpenWrt 或智能 QoS 的路由器上将上下行整形为实测值的 85%–90%，让游戏 UDP 小包永远享有插队优先权。',
        ],
      },
    ],
    relatedLinks: [
      { title: '游戏延迟与下载速度的本质区别', href: '/diagnostics/ping-vs-download-speed/', note: '进一步对比吞吐量与往返延迟。' },
      { title: 'NAT 与 QoS（SQM/CAKE）技术专题', href: '/network-tech/nat-qos/', note: '深入理解主动队列管理机制。' },
      { title: '游戏更新下载慢排查', href: '/troubleshooting/update-failed/', note: '解决补丁下载限速与磁盘写入瓶颈。' },
    ],
    backlogTopics: [
      { title: '使用 Waveform Bufferbloat 工具读懂满载延迟增量评级', keyword: 'Bufferbloat 测试方法', intent: '工具使用', priority: 'P1' },
      { title: '游戏直播推流（OBS）同时保持低延迟联机的上行带宽分配方案', keyword: '直播打游戏 跳 Ping', intent: '进阶场景', priority: 'P2' },
    ],
    faq: [
      { q: '从 300M 宽带升级到 1000M，打游戏延迟会降低吗？', a: '不会直接降低物理路由延迟。只有在原套餐上行太小经常被家人占满、升级后上行同步翻倍时，才会间接减少拥堵卡顿。' },
      { q: '测速网站跑出 900Mbps，是不是说明我家网络打游戏没问题？', a: '不代表。你需要关注的是“满载测速时的延迟增量（Loaded Latency）”，很多千兆网络空载 15ms，一旦上传跑满延迟直接飙到 300ms+。' },
      { q: '开启路由器 QoS 会不会降低千兆下载跑分？', a: '普通家用硬路由开启传统 QoS 可能关闭硬件转发（NAT Offload）导致千兆测速掉到 300–500M，但只要游戏时段低抖动、下载时限速或换用高性能软路由运行 CAKE 即可兼得。' },
    ],
    dataNote: '家庭宽带上下行配比因地区与运营商套餐差异而异，请以本机实测为准。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'dns-check',
    seoTitle: 'DNS 诊断专题：排查域名解析超时、CDN 调度偏移与登录接口异常',
    seoDescription: '教玩家使用 nslookup 与 dig 诊断游戏域名解析延迟、DNS 污染及 CDN 错配问题，划清 DNS 能解决与不能解决的边界。',
    h1: 'DNS 诊断专题（域名解析与调度排查）',
    topicType: '故障诊断型',
    primaryKeyword: 'DNS 优化',
    longTailKeywords: ['游戏 DNS 诊断', 'nslookup 排查教程', 'DNS 调度偏移'],
    searchIntent: '排查游戏登录慢、更新连不上是否由 DNS 异常引起',
    keywordBoundary: '本页聚焦 DNS 解析故障检测与判断方法；DNS 底层协议与 ECS 原理见 /network-tech/dns/，各平台修改步骤见 /guides/dns-configuration/。',
    directAnswer: 'DNS 负责把游戏登录域名或补丁 CDN 域名翻译成 IP 地址。DNS 配置直接决定“能不能连上登录服、更新包是不是分配到最近的高速 CDN”，但一旦进入对局连上固定游戏服 IP，改 DNS 并不能突破物理光缆去降低局内 Ping。',
    sections: [
      {
        id: 'dns-scope',
        heading: '一、什么情况值得做 DNS 诊断？什么情况别白费力气？',
        paragraphs: ['把时间花在刀刃上，先用对照表判断故障是否在 DNS 管辖范围内：'],
        table: {
          headers: ['故障现象', '与 DNS 相关性', '诊断建议'],
          rows: [
            ['登录器转圈超时、提示无法解析主机名', '极高', '立即用 nslookup 对比本地运营商 DNS 与公共 DNS 返回结果'],
            ['Steam/主机补丁下载只有几十 KB/s', '高', '检查是否被错误调度到了海外冷门 CDN 节点（ECS 偏移）'],
            ['对局内人物顺畅但 Ping 固定 120ms', '几乎无关', '局内走固定对局 IP，改 DNS 无法降 Ping，应排查跨境路由'],
            ['刚卸载代理软件后全网打不开或游戏报错', '极高', '检查网卡是否残留 198.18.x.x Fake-IP 或 127.0.0.1 代理 DNS'],
          ],
        },
      },
      {
        id: 'dns-cmd',
        heading: '二、三条原生命令快速体检当前 DNS 健康度',
        paragraphs: ['无需下载第三方测速软件，在终端即可查明当前生效的 DNS 服务器与返回结果：'],
        codeBlock: {
          label: 'Windows / macOS DNS 诊断命令',
          code: `# 1. 查看当前网卡实际生效的 DNS 服务器（Windows）
ipconfig /all | findstr /i "DNS"

# 2. 对比默认 DNS 与指定公共 DNS 的解析结果
nslookup store.steampowered.com
nslookup store.steampowered.com 223.5.5.5`,
        },
      },
    ],
    relatedLinks: [
      { title: 'DNS 是否能够降低游戏延迟？', href: '/network-tech/does-dns-reduce-ping/', note: '澄清“改 DNS 暴降延迟”的常见误区。' },
      { title: 'DNS 配置实操教程', href: '/guides/dns-configuration/', note: 'PC、手机与主机修改与回滚步骤。' },
      { title: 'DNS 错误专项排错', href: '/troubleshooting/dns-error/', note: '清理缓存、Hosts 残留与代理劫持。' },
    ],
    backlogTopics: [
      { title: '代理客户端 Fake-IP 模式异常退出后导致域名解析全部失效恢复指南', keyword: 'Fake-IP 断网修复', intent: '故障恢复', priority: 'P1' },
      { title: 'EDNS Client Subnet（ECS）如何影响游戏 CDN 节点的就近分配', keyword: 'ECS DNS CDN 调度', intent: '进阶科普', priority: 'P2' },
    ],
    faq: [
      { q: '网上流传的“游戏最强 DNS：8.8.8.8 / 1.1.1.1”国内直接填好用吗？', a: '往往适得其反！国内宽带直接填海外公共 DNS，既可能触发跨境高延迟丢包，还容易让国内及港台 CDN 误判你的所在地，反而把补丁下载调度到海外慢节点。' },
      { q: '为什么改了路由器 DNS 后电脑测试没生效？', a: '电脑端存在本地 DNS 缓存，且浏览器或系统可能启用了独立 DoH（加密 DNS）；修改后请执行 `ipconfig /flushdns` 并检查系统网卡是否设为自动获取。' },
      { q: '运营商本地 DNS 就一定比公共 DNS 差吗？', a: '不一定。在没有劫持的前提下，运营商本地 DNS 对本省 CDN 的调度往往最精准，只有遇到解析超时或异常跳转时才建议切换对比。' },
    ],
    dataNote: 'DNS 诊断结果受本地宽带运营商与是否开启加密 DNS（DoH/DoT）影响。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'quality-reports',
    seoTitle: '网络质量报告库专题：已留存跨境测速快照档案与游戏对照实测状态公示',
    seoDescription: '集中公开本站留存的 17 份 2026-08-11 跨境节点单日测速快照档案，严格标注 Measured Data 与游戏加速 Not Tested 状态边界。',
    h1: '网络质量报告专题（实测证据与数据审计库）',
    topicType: '实测证据档案型',
    primaryKeyword: '游戏网络质量报告',
    longTailKeywords: ['跨境节点测速快照', '游戏加速器实测报告', '网络质量证据归档'],
    searchIntent: '查阅真实留存的测速原图与测试状态透明度',
    keywordBoundary: '本页为原始实测证据的统一归档与边界说明中心；测试执行规范见 /diagnostics/test-methods/，各品牌完整档案见 /network-services/database/。',
    directAnswer: '本页坚持“有图才算 Measured Data，未测就如实写 Not Tested”的数据红线：下方已归档 2026-08-11 批次共 17 份跨境网络服务节点测速原始快照（含光速云等品牌），但上述截图属于单日下载/流媒体快照，不能直接作为横向排名依据，更不代表专用游戏加速器实测结论；游戏加速器跨运营商受控对照实验目前仍处于待建状态（Not Tested）。',
    sections: [
      {
        id: 'evidence-boundary',
        heading: '一、如何正确阅读本页收录的 17 份测速快照？',
        paragraphs: [
          '所有归档快照均保留原始截图未经任何二次涂改，但读者在参考时必须牢记以下四条证据边界：',
        ],
        bullets: [
          '单日时效性：2026-08-11 批次快照反映的是采集当日的节点通断与吞吐表现，线路质量会随节点增减与晚高峰负载动态变化；',
          '非统一基线：各份快照并非同一小时、同一宽带入口下的受控同台并发测试，禁止直接按单图峰值拉踩排序；',
          '品类隔离红线：截图中的跨境节点下载速率与流媒体解锁表现，不等于《CS2》《Valorant》《Apex》等实时联机游戏的 UDP 抖动与防掉线表现；',
          '异常坦诚披露：资料审计中发现的异常记录（如某品牌资料包疑似错贴模板表）均在对应品牌页与风险中心公开标注，不作隐瞒。',
        ],
      },
      {
        id: 'data-status-legend',
        heading: '二、全站统一五级数据状态标签说明',
        paragraphs: ['本站所有报告与品牌档案均严格执行以下五类标签，杜绝模糊包装：'],
        table: {
          headers: ['状态标签', '严格定义', '允许用途'],
          rows: [
            ['Measured Data', '具备留存原始实测截图与采集日期记录', '作为对应时段的客观证据展示，须附带局限说明'],
            ['Vendor Data', '来自品牌官方页面或公开资料包的自述参数', '作为产品规格参考，不作为独立性能背书'],
            ['Historical Data', '较早期采集且尚未完成当期复测的历史记录', '仅作历史演变参考，下单前须核实官网现状'],
            ['Conflict', '不同资料来源在价格、流量或优惠码上存在矛盾', '双源并列公示，提示用户以官网结算页为准'],
            ['Not Tested', '本站尚未完成受控对照实验（如全部游戏加速项）', '明确提醒缺口，不给出虚假评分或虚构延迟表'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '游戏网络测试方法论（20项规范）', href: '/diagnostics/test-methods/', note: '查看本站受控游戏对照测试的严格立项标准。' },
      { title: '品牌风险与冲突审计中心', href: '/network-services/risks/', note: '集中核查所有存在资料冲突与信息缺口的品牌。' },
      { title: '光速云主推品牌独立档案', href: '/network-services/guangsuyun/', note: '查看含 6 份原图证据与流量记录冲突公示的完整档案。' },
    ],
    backlogTopics: [
      { title: '首期主流游戏加速器（电信/联通/移动）晚高峰日服/港服对照实测报告', keyword: '游戏加速器晚高峰实测', intent: '独立实测', priority: 'P0' },
      { title: '跨境专线节点 UDP 转发稳定性与主流网游适配专题实验', keyword: 'IEPL 玩游戏实测', intent: '独立实测', priority: 'P0' },
    ],
    faq: [
      { q: '为什么游戏加速器实测目前全部标注 Not Tested？', a: '因为本站拒绝凭空编造“平均降延迟 40ms、0% 丢包”的营销假表。在搭建起覆盖三网运营商、固定测试机、晚高峰连续采样并保留原始日志的受控环境前，必须如实标注未测。' },
      { q: '为什么光速云有 6 份原图，其他部分品牌没有实测截图？', a: '原始资料包本身存在采集覆盖差异，本站遵循“有几份展示几份、缺测如实标注”原则，不会为了版面整齐伪造任何品牌截图。' },
      { q: '我可以自己按本站标准给本地宽带做对比测试吗？', a: '完全可以！请直接参考下方《游戏网络测试方法》或《加速前后对比测试》指南，用同一游戏、同一时段做 A/B 对照。' },
    ],
    dataNote: '实测证据清单与 `src/data/tests.json` 实时同步，所有原图保留在 `/images/reports/`。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'diagnostics',
    slug: 'test-methods',
    seoTitle: '游戏网络测试方法论专题：加速前后 A/B 对照实验与 20 项标准采样维度',
    seoDescription: '公开本站游戏网络评测实验规范：涵盖 20 项必记环境参数、晚高峰时段控制、本地基准剥离与防止数据造假的审计红线。',
    h1: '游戏网络测试方法论专题（20 项受控实验规范）',
    topicType: '评测方法论型',
    primaryKeyword: '游戏网络测试方法',
    longTailKeywords: ['游戏加速前后对比测试', '如何科学测加速器', '游戏网络评测标准'],
    searchIntent: '掌握科学严谨的游戏网络对照测试流程',
    keywordBoundary: '本页定义受控评测的方法论框架与记录维度；已归档的快照证据见 /diagnostics/quality-reports/，玩家自测实操见 /diagnostics/before-after-accelerator-testing/。',
    directAnswer: '科学评估任何一款游戏加速器或跨境线路，唯一有效的方法是“控制变量的 A/B 对照实验”：在同一台有线电脑、同一宽带运营商、同一晚高峰时段（20:00–23:00）内，对同一款游戏的同一个区服连续采样裸连与加速两种状态下的 P50/P95/P99 延迟、上下行丢包与断线次数，且完整公开 20 项环境元数据。',
    sections: [
      {
        id: 'twenty-dimensions',
        heading: '一、受控测试必须完整记录的 20 项核心维度',
        paragraphs: ['脱离环境上下文的孤立延迟数字毫无参考价值，每轮规范测试均须登记四大类共 20 项信息：'],
        table: {
          headers: ['分类模块', '必须记录的字段清单'],
          rows: [
            ['测试环境（5 项）', '测试日期与精确时段、所在城市、宽带运营商（电信/联通/移动）、接入方式（强制千兆有线）、本机操作系统与网卡型号'],
            ['目标对象（5 项）', '游戏名称、目标区服（港/日/韩/新/美/欧）、对局服务器 IP/ASN、协议类型（UDP/TCP）、游戏版本号'],
            ['对比方案（5 项）', '裸连基线状态、加速器/客户端名称与版本、所选接入节点、转发模式（进程/驱动/TUN/软路由）、是否关闭后台占网程序'],
            ['核心指标（5 项）', '连续采样时长（≥15 分钟）、P50/P95/P99 RTT、Jitter 抖动、上行/下行丢包率、局内断线/重连与反作弊异常记录'],
          ],
        },
      },
      {
        id: 'anti-bias-rules',
        heading: '二、防止自我欺骗的四条实验纪律',
        paragraphs: ['玩家自测或媒体评测最容易犯的四个统计学错误，必须提前规避：'],
        bullets: [
          '禁止跨时段对比：不能拿中午 12 点的裸连数据和晚上 9 点的加速器数据比（或反过来），必须在 30 分钟内交替完成 A/B/A 轮测；',
          '禁止用加速器 UI 面板的“显示延迟”当最终成绩：部分客户端仅展示本机到国内中转入口的延迟，必须以游戏内真实 Telemetry 读数为准；',
          '强制排除无线变量：测试期间必须拔除 Wi-Fi 改插千兆网线，确保局域网网关延迟恒定 ≤1ms；',
          '跨服区需单独标记：日服表现极佳不代表美服或港服同样优秀，每一区服结论严格限定在本区服内。',
        ],
      },
    ],
    relatedLinks: [
      { title: '如何进行游戏加速前后对比测试', href: '/diagnostics/before-after-accelerator-testing/', note: '适合普通玩家的精简版 15 分钟对照自测流程。' },
      { title: '如何判断问题来自运营商还是本地', href: '/diagnostics/isp-vs-local-network-issue/', note: '做对照测试前先确保本地内网无暗病。' },
      { title: '网络质量实测报告库', href: '/diagnostics/quality-reports/', note: '查看现有归档数据与五级标签体系。' },
    ],
    backlogTopics: [
      { title: '开源网络抓包与游戏 UDP 延迟日志自动统计脚本设计思路', keyword: '游戏 UDP 延迟统计脚本', intent: '测试工程', priority: 'P2' },
      { title: '多运营商（电信/联通/移动）并发对照实验架设方案', keyword: '三网游戏延迟对比', intent: '实验室建设', priority: 'P1' },
    ],
    faq: [
      { q: '为什么不能直接看加速器软件界面上写的“加速后 28ms”？', a: '软件界面显示的可能是到国内入口的 Ping 或估算值，甚至不含回程延迟；唯一能反映真实游戏体验的是游戏客户端内置网络监视器显示的端到端延迟。' },
      { q: '普通玩家自测需要做满 20 项记录吗？', a: '个人选购可简化为：固定晚高峰时段 + 插网线 + 同一区服裸连打 1 局、加速打 2 局，重点看游戏内延迟曲线是否平稳及是否丢包。' },
      { q: '为什么评测必须要求至少连续测 15 分钟以上？', a: '因为很多超售节点在前 1–2 分钟连接池空载时表现正常，持续会话 10 分钟后才暴露周期性限速或瞬断。' },
    ],
    dataNote: '本方法论同时作为本站 `docs/TEST-METHODOLOGY.md` 的公开执行标准。',
    updatedAt: '2026-11-29',
  },
];
