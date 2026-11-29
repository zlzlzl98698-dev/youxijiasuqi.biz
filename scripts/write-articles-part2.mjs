import fs from 'node:fs';
import path from 'node:path';

const BASE = path.join(process.cwd(), 'src', 'content', 'articles');

function writeArticle(section, slug, frontmatter, body) {
  const dir = path.join(BASE, section);
  fs.mkdirSync(dir, { recursive: true });
  const yaml = [
    '---',
    `title: ${JSON.stringify(frontmatter.title)}`,
    `description: ${JSON.stringify(frontmatter.description)}`,
    `section: ${JSON.stringify(section)}`,
    `subcategory: ${JSON.stringify(frontmatter.subcategory)}`,
    `primaryKeyword: ${JSON.stringify(frontmatter.primaryKeyword)}`,
    `secondaryKeywords: ${JSON.stringify(frontmatter.secondaryKeywords || [])}`,
    `contentSystem: ${JSON.stringify(frontmatter.contentSystem)}`,
    `dataStatus: ${JSON.stringify(frontmatter.dataStatus || 'Vendor Data')}`,
    `directAnswer: ${JSON.stringify(frontmatter.directAnswer)}`,
    `publishedAt: "2026-11-29"`,
    `updatedAt: "2026-11-29"`,
    `relatedLinks: ${JSON.stringify(frontmatter.relatedLinks || [])}`,
    `faq: ${JSON.stringify(frontmatter.faq || [])}`,
    `howToSteps: ${JSON.stringify(frontmatter.howToSteps || [])}`,
    '---',
    '',
    body.trim(),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(dir, `${slug}.md`), yaml, 'utf8');
}

// ==========================================
// 05 网络测速与诊断 (7 articles)
// ==========================================
const sec05 = [
  {
    slug: 'what-is-good-ping-for-gaming',
    fm: {
      title: 'Ping 值多少适合游戏：按游戏类型划分的延迟阈值与体感标准',
      description: '用毫秒区间清晰界定竞技 FPS、MOBA、MMO 与回合制游戏的最佳 Ping 范围，并解释为何恒定 60ms 优于剧烈跳动的 30ms。',
      subcategory: 'ping-test',
      primaryKeyword: 'Ping 值多少适合游戏',
      secondaryKeywords: ['游戏延迟多少正常', 'Ping 延迟标准'],
      contentSystem: 'review',
      dataStatus: 'Vendor Data',
      directAnswer: '竞技射击与格斗游戏理想 Ping 为 50ms 以内（60–80ms 可玩）；MOBA 与动作联机 60–90ms 内体验良好；MMORPG 在 120–150ms 以内只要 0 丢包仍可顺畅下本；回合制/卡牌 200ms 以上亦无明显卡顿。',
      relatedLinks: [
        { title: '交互式游戏网络自查工具', href: '/diagnostics/' },
        { title: 'Jitter 抖动对游戏有什么影响', href: '/diagnostics/jitter-impact-on-gaming/' },
      ],
      faq: [
        { q: '为什么游戏里 5ms 和 25ms 几乎感觉不出差别？', a: '人类视觉与操作神经反应时间通常在 150–250ms 级别，且 60Hz 显示器单帧时间已达 16.7ms，因此在无丢包前提下，30ms 以内的细微差距多数玩家难以察觉。' },
      ],
    },
    body: `
## 一、主流游戏类型延迟阈值对照表

| Ping 区间 (RTT) | 竞技 FPS / 格斗 | MOBA / 体育竞技 | MMORPG / 共斗 | 回合制 / 策略 |
|---|---|---|---|---|
| < 30ms | 极佳（电竞级） | 极佳 | 极佳 | 极佳 |
| 30–60ms | 良好（主流顺畅区间） | 良好 | 极佳 | 极佳 |
| 60–100ms | 可玩，高分段对枪有体感差 | 较流畅 | 良好 | 极佳 |
| 100–150ms | 明显滞后、掩体回溯 | 技能释放延迟感明显 | 可正常游玩（需 0 丢包） | 流畅 |
| > 180ms | 不推荐竞技排位 | 体验显著受损 | 需提前预判机制 | 基本可用 |

## 二、决定手感的不仅是 Ping 平均值

如果延迟在 25ms 与 120ms 之间剧烈跳动，游戏客户端的插值预测会不断失效，体验远不如恒定 65ms 的稳定线路。务必同时关注 Jitter（抖动）与 Packet Loss（丢包率）。
`,
  },
  {
    slug: 'ping-vs-download-speed',
    fm: {
      title: '游戏延迟与网络下载速度有什么区别：为什么千兆宽带打游戏依然卡',
      description: '用“车道宽度 vs 车速与红绿灯”通俗又准确地解释带宽（Mbps）与延迟（ms）的本质区别，说明何时升级宽带毫无帮助。',
      subcategory: 'bandwidth',
      primaryKeyword: '游戏延迟与网络下载速度有什么区别',
      secondaryKeywords: ['千兆宽带打游戏卡', '带宽与Ping区别'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '下载速度（Mbps）衡量单位时间能传输的数据量，决定游戏更新快慢；游戏延迟（ms）衡量单个小数据包往返服务器的时间，决定操作响应快慢。常规联机游戏每小时仅消耗几十到百余 MB 流量，升级千兆宽带几乎不能降低海外服 Ping。',
      relatedLinks: [
        { title: 'Steam 下载速度与游戏延迟区别', href: '/platforms/steam-download-vs-ping/' },
        { title: '游戏丢包但网速正常怎么办', href: '/troubleshooting/packet-loss-with-normal-speed/' },
      ],
      faq: [
        { q: '打联机游戏到底需要多少兆宽带？', a: '绝大多数 PC/主机联机游戏实时占用仅 0.2–2 Mbps（上行与下行合计）。只要没有同网其他设备占满带宽，50Mbps 稳定宽带与 1000Mbps 宽带的游戏延迟本身几乎无差异。' },
      ],
    },
    body: `
## 一、带宽 ≠ 延迟：两个正交的物理指标

- **带宽（Bandwidth，单位 Mbps / MB/s）**：类似高速公路有几条车道，决定下载 80GB 游戏安装包需要 15 分钟还是 2 小时。
- **延迟（Latency / Ping，单位 ms）**：类似一辆车从起点开到终点再返回需要多久，取决于路程长短（物理光缆距离）、是否绕远路（BGP 路由）和收费站是否堵车（队列拥堵）。

## 二、为什么宽带测速跑出 900Mbps 依然丢包卡顿？

1. **测速服务器就在你本市**（距离几十公里，延迟 5ms），而游戏服务器在东京或洛杉矶；
2. **Speedtest 走多线程 TCP**，允许重传补齐；而游戏走**实时 UDP**，丢包就会直接掉帧回弹；
3. **家庭上行偏小**：千兆宽带往往只给 30–50Mbps 上行，一旦开启网盘同步或直播推流，上行队列塞满就会引发 Bufferbloat，令游戏 Ping 瞬间拉高。
`,
  },
  {
    slug: 'how-to-measure-packet-loss',
    fm: {
      title: '游戏丢包率如何判断：区分真丢包、上行丢包与中间路由 ICMP 限速',
      description: '教玩家正确读取游戏内 Net Graph、区分真实端到端丢包与 Tracert 中间跳点无害 ICMP 限速，避免误判故障源。',
      subcategory: 'packet-loss-test',
      primaryKeyword: '游戏丢包率如何判断',
      secondaryKeywords: ['丢包率测试', 'ICMP 限速误判'],
      contentSystem: 'review',
      dataStatus: 'Vendor Data',
      directAnswer: '判断真实游戏丢包应以游戏内实时的上行/下行丢包统计或对最终目的地址的连续探测为准；如果路由追踪中某一中间跳显示 50% 丢包，但后续跳点和终点保持 0% 丢包，那只是中间路由器的 ICMP 限速保护，并非真实故障。',
      relatedLinks: [
        { title: '游戏丢包但网速正常怎么办', href: '/troubleshooting/packet-loss-with-normal-speed/' },
        { title: '如何使用路由追踪', href: '/guides/traceroute-tutorial/' },
      ],
      faq: [
        { q: '为什么游戏里显示 2% 丢包就已经很难受了？', a: '在 60Hz 刷新率的竞技游戏里，每秒发送 60 个状态包，2% 丢包意味着平均每秒丢失 1 个以上操作或位置同步包，足以造成瞬移或判定丢失。' },
      ],
    },
    body: `
## 一、如何区分“真丢包”与“伪丢包”

使用 MTR 或 PathPing 测试时，最常见的误读是看到第 4 跳显示 \`40% Loss\` 就以为线路崩溃了。
- **伪丢包（无害）**：仅第 4 跳显示丢包，第 5 跳直到最终目标全部是 \`0% Loss\`。这是因为骨干网核心路由器把回复低优先级 ICMP 超时包放在极低优先级，正常转发业务流量丝毫未受影响。
- **真丢包（故障点）**：从第 4 跳开始出现丢包，且第 5、6 跳直至终点持续维持相同或更高的丢包率。

## 二、上行丢包 vs 下行丢包体感差异

- **上行丢包**：你的开枪、走位、放技能指令没发到服务器，表现为“按了没反应、子弹吞伤害”；
- **下行丢包**：服务器同步的敌人位置没送到你电脑，表现为“敌人瞬间闪现、倒地延迟弹出”。
`,
  },
  {
    slug: 'jitter-impact-on-gaming',
    fm: {
      title: 'Jitter 抖动对游戏有什么影响：为什么延迟波动比恒定高 Ping 更致命',
      description: '剖析网络抖动（延迟方差）如何破坏游戏客户端预测与缓冲机制，提供量化参考阈值与路由器 SQM 治理方向。',
      subcategory: 'jitter-test',
      primaryKeyword: 'Jitter 抖动对游戏有什么影响',
      secondaryKeywords: ['网络抖动', '游戏延迟不稳定'],
      contentSystem: 'review',
      dataStatus: 'Vendor Data',
      directAnswer: 'Jitter（抖动）是连续数据包延迟的变化幅度。游戏客户端可以适应稳定的 65ms 延迟，但无法准确预测在 40ms–110ms 间随机跳动的网络；当 Jitter 持续超过 15–20ms 时，就会出现画面瞬移、准星拉回与音频卡顿。',
      relatedLinks: [
        { title: '游戏延迟不稳定如何排查', href: '/troubleshooting/unstable-ping-troubleshooting/' },
        { title: 'Wi-Fi 与有线网络的区别', href: '/network-tech/wifi-vs-ethernet-gaming/' },
      ],
      faq: [
        { q: '如何用最简单的方法看出自己有没有抖动？', a: '在终端对本地网关或目标地址连续 Ping 100 次，观察最小延迟（Min）与最大延迟（Max）的落差；若频繁出现高于均值 20ms 以上的尖峰，即存在显著抖动。' },
      ],
    },
    body: `
## 一、抖动参考分级标准

- **< 5ms**：优秀，常见于有线千兆直连且线路负载充裕环境；
- **5–15ms**：可接受，多数游戏客户端抖动缓冲（Jitter Buffer）能够平滑吸收；
- **> 20ms**：明显劣化，客户端被迫拉大缓冲或触发频繁纠偏回弹（Rubberbanding）。

## 二、制造抖动的三大常见源头

1. **Wi-Fi 无线信道争抢**：邻居路由器同频干扰、微波炉或隔墙重传；
2. **路由器缓冲膨胀（Bufferbloat）**：家人在看视频缓存或上传照片时，缺乏队列管理的路由器把游戏小包堵在大包后面；
3. **跨境出口晚高峰拥塞**：商用线路超售导致晚间排队时间剧烈起伏。
`,
  },
  {
    slug: 'how-to-check-game-server-route',
    fm: {
      title: '如何查看游戏服务器路由：获取目标 IP 与读懂每一跳的物理含义',
      description: '从资源监视器获取游戏实时连接 IP，到使用 tracert / MTR / NextTrace 查看 ASN、运营商与城市节点，完整还原数据包路径。',
      subcategory: 'traceroute',
      primaryKeyword: '如何查看游戏服务器路由',
      secondaryKeywords: ['查看游戏IP', '路由追踪解读'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '在 Windows 中通过“资源监视器 → 网络 → 网络活动”定位游戏主进程正在通信的远程 IP，随后使用系统自带 `tracert -d` 或开源可视化工具 NextTrace 追踪该 IP，即可看清数据包在哪个省份或海外节点开始延迟暴涨。',
      relatedLinks: [
        { title: '如何使用路由追踪教程', href: '/guides/traceroute-tutorial/' },
        { title: '海外游戏服务器路由分析', href: '/regions/overseas-server-route-analysis/' },
      ],
      faq: [
        { q: '为什么路由追踪里有些跳点全是星号（* * *）？', a: '星号仅代表该跳防火墙配置为不响应 ICMP 超时探测包，只要后面跳点继续正常返回并抵达终点，就不代表网络中断。' },
      ],
    },
    body: `
## 一、第一步：找到游戏服务器的真实 IP

1. 启动游戏并进入实际对局（大厅 IP 与战斗服 IP 常不相同）；
2. 按 \`Ctrl + Shift + Esc\` 打开任务管理器 → 性能 → 底部打开“资源监视器”；
3. 切换到“网络”页签，勾选你的游戏主程序，在“网络活动”或“TCP 连接”中记录持续有双向字节吞吐的远程地址。

## 二、第二步：执行路由追踪并分层读图

\`\`\`powershell
tracert -d <游戏服务器IP>
\`\`\`

- **第 1 跳（通常 192.168.x.x）**：你的家庭主路由器，有线应 < 2ms；
- **第 2–4 跳**：光猫及本地城域网/省网接入点，正常 3–15ms；
- **中段关键跳（如 202.97.* 电信 163、59.43.* CN2、219.158.* 联通）**：出国关口局，重点观察是否从此跳开始延迟翻倍；
- **末尾跳点**：海外机房（AWS/GCP/游戏厂商专属 AS），核对城市是否符合你选择的区服。
`,
  },
  {
    slug: 'isp-vs-local-network-issue',
    fm: {
      title: '如何判断网络问题来自运营商还是本地：三段二分法快速定界',
      description: '用本地网关、国内公共基准点与海外游戏目标三段对照测试，5 分钟内明确该修路由器、找宽带师傅还是评估加速器。',
      subcategory: 'stability',
      primaryKeyword: '判断网络问题来自运营商还是本地',
      secondaryKeywords: ['本地网络故障排查', '运营商出口问题'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '采用“三段二分法”即可 100% 定界：第一段 Ping 路由器网关异常 = 本地 Wi-Fi/网线/路由器故障；第一段正常但第二段 Ping 本省国内基准异常 = 宽带光猫或运营商城域网故障；前两段均正常仅海外服异常 = 跨境路由或游戏服问题。',
      relatedLinks: [
        { title: '如何检查本地网络问题教程', href: '/guides/local-network-inspection-guide/' },
        { title: '交互式游戏网络诊断工具', href: '/diagnostics/' },
      ],
      faq: [
        { q: '发现是运营商本地线路丢包，报修时该提供什么证据？', a: '保留“有线直连光猫/主路由时对本地网关正常、但对本省运营商 DNS 或省网关连续丢包”的截屏，并注明具体发生时段，宽带运维处理效率会大幅提升。' },
      ],
    },
    body: `
## 一、三段定界对照表

| 测试目标 | 正常标准 | 若此段异常，责任归属 | 对应修复方向 |
|---|---|---|---|
| 第一段：本地主路由网关（如 192.168.1.1） | 有线 < 2ms / 0% 丢包 | 你的网线、网卡、Wi-Fi 或路由器 | 换网线、改 5GHz、重启/换路由 |
| 第二段：国内就近大厂公共 IP（如 223.5.5.5） | 稳定 5–30ms / 0% 丢包 | 光猫过热、光纤衰耗过大或本地 ISP 故障 | 检查光猫光衰、重启光猫、联系运营商报修 |
| 第三段：海外游戏区服目标 | 取决于地理物理距离 | 国际出口拥堵、跨境绕路或游戏服自身故障 | 更换区服或测试专项游戏加速路由 |
`,
  },
  {
    slug: 'before-after-accelerator-testing',
    fm: {
      title: '如何进行游戏加速前后对比测试：20 项受控实验标准与反虚构规范',
      description: '公开本站游戏网络实验室的加速前后对照测试规范：控制变量、样本时长、统计口径及严禁以机场测速替代的红线。',
      subcategory: 'test-methods',
      primaryKeyword: '游戏加速前后对比测试',
      secondaryKeywords: ['加速器评测方法', '对照测试规范'],
      contentSystem: 'review',
      dataStatus: 'Vendor Data',
      directAnswer: '科学评估游戏加速器必须执行同设备、同有线网络、同运营商、同游戏区服、同晚高峰时间窗内的 A/B 对照采样，每次采样不少于 10–15 分钟，记录 P50/P95 延迟、Jitter、丢包率与断线次数，严禁拿非同时段数据宣称“降延迟 XX%”。',
      relatedLinks: [
        { title: '测试方法与证据分级说明', href: '/methodology/' },
        { title: '网络质量报告库', href: '/diagnostics/quality-reports/' },
      ],
      faq: [
        { q: '为什么不能拿下午 2 点的加速后数据和晚上 9 点的裸连数据对比？', a: '因为不同时段公网负载差异极大，跨时段对比会把时段红利错误归功于加速器，失去任何评测说服力。' },
      ],
    },
    body: `
## 一、受控实验必录 20 项元数据

任何进入本站正式评测报告的游戏加速数据，必须如实记录：
1. 游戏名称与游戏版本号；
2. 游戏服务器地区；
3. 用户所在城市、网络运营商与接入方式（强制优先有线）；
4. 测试设备、操作系统与加速器客户端版本；
5. 测试日期、具体时间窗（明确标注平峰或 20:00–23:00 晚高峰）；
6. 测试工具与统计样本量；
7. 裸连基线与加速后的 **P50 中位数、P95 尾延迟、Jitter 抖动、Packet Loss 丢包率、路由跳点变化及断线次数**。

## 二、数据透明与反造假底线

- 尚未执行上述受控采样前，页面统一标注 \`Not Tested\`；
- 下载吞吐测速（Mbps / MB/s）与 AI/流媒体解锁结果一律不作为游戏加速证明。
`,
  },
];

// ==========================================
// 06 线路与网络技术 (8 articles)
// ==========================================
const sec06 = [
  {
    slug: 'what-is-bgp-route',
    fm: {
      title: 'BGP 线路是什么：多线互联、智能选路与游戏网络稳定性原理解析',
      description: '通俗拆解边界网关协议（BGP）的工作方式、国内多线 BGP 入口为何能改善跨网延迟，以及 BGP 并非万能专线的前提条件。',
      subcategory: 'bgp',
      primaryKeyword: 'BGP 线路是什么',
      secondaryKeywords: ['BGP 网络', 'BGP 智能选路'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: 'BGP（边界网关协议）是互联网不同自治系统（AS）之间交换路由信息的协议。机房接入多线 BGP 后，可让电信、联通、移动用户各自沿最短直连入口进入同一服务器，并在某条上游线路中断时自动切换备份路由。',
      relatedLinks: [
        { title: 'CN2 与普通国际线路区别', href: '/network-tech/cn2-vs-standard-international/' },
        { title: '品牌线路资料库', href: '/network-services/routes/' },
      ],
      faq: [
        { q: '商家宣传“BGP 线路”就等于低延迟专线吗？', a: '不是。BGP 只是路由协议，实际质量取决于机房花钱购买了哪些上游运营商带宽（普通公网还是优质直连/专线）以及带宽是否超售。' },
      ],
    },
    body: `
## 一、BGP 解决了什么问题？

早期单线机房只接了电信带宽，联通和移动用户访问时必须经过漫长的跨网结算口，导致跨网延迟高、丢包重。接入三网 BGP 后，机房同时广播路由至电信、联通、移动三大运营商，玩家流量可以就近进入，显著减少国内跨网损耗。

## 二、局限与识别要点

BGP 的选路默认偏向“AS 跳数少”与“商业成本低”，并不自动等于“物理延迟最低”。只有配合低负载优质上游带宽与主动质量监测调度，BGP 才能转化为游戏体验提升。
`,
  },
  {
    slug: 'cn2-vs-standard-international',
    fm: {
      title: 'CN2 与普通国际线路区别：163 骨干网、CN2 GT 与 CN2 GIA 全解析',
      description: '从 AS 号、跳点特征（202.97 vs 59.43）与晚高峰拥堵表现，讲透中国电信普通 163、CN2 GT 和 CN2 GIA 的真实差别。',
      subcategory: 'cn2',
      primaryKeyword: 'CN2 与普通国际线路区别',
      secondaryKeywords: ['CN2 GIA', '电信 163 骨干网'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '普通电信 163（202.97.*）承载海量民用宽带流量，晚高峰国际出口极易拥堵；CN2（AS4809，59.43.*）是中国电信下一代承载网，其中 CN2 GIA 去回程全程走低负载高速通道，晚高峰稳定性显著高于普通 163 与半程的 CN2 GT。',
      relatedLinks: [
        { title: 'IEPL 与 IPLC 有什么区别', href: '/network-tech/iepl-vs-iplc-differences/' },
        { title: '不同运营商连接海外服务器的区别', href: '/regions/isp-overseas-routing-differences/' },
      ],
      faq: [
        { q: '联通和移动用户走 CN2 GIA 节点也一样快吗？', a: '需看该线路是否针对三网做了回程优化。部分纯电信 CN2 GIA 机房对联通/移动走的是各自普通骨干网，实际表现需实测核对。' },
      ],
    },
    body: `
## 一、三种常见电信出海路径对照

| 线路类型 | 典型路由跳点特征 | 晚高峰拥堵倾向 | 带宽成本层级 |
|---|---|---|---|
| 普通 163 骨干网 | 全程 \`202.97.*\` | 高（民用主力通道） | 常规 |
| CN2 GT（半程） | 省级走 202.97，国际段切换 59.43 | 中高（省级出口仍可能堵） | 中等 |
| CN2 GIA（全程） | 省网即切入 \`59.43.*\` 直达海外 | 较低（企业级高优先级） | 高 |

## 二、理性边界提醒

线路名称只是架构参考。即使接入了 CN2 GIA，如果服务商在单台服务器上超售了过多用户导致端口跑满，晚高峰依然会掉速和跳 Ping。
`,
  },
  {
    slug: 'iepl-vs-iplc-differences',
    fm: {
      title: 'IEPL 与 IPLC 有什么区别：二层以太网专线、内网传输与游戏适用边界',
      description: '从 OSI 封装层级、弹性扩展、抗公网拥堵原理与游戏联机真实局限出发，客观科普 IEPL 与 IPLC 专线技术。',
      subcategory: 'iepl',
      primaryKeyword: 'IEPL 与 IPLC 有什么区别',
      secondaryKeywords: ['IEPL 专线', 'IPLC 专线'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: 'IPLC（国际专线电路）偏传统点对点电路级专线，而 IEPL（国际以太网专线）是基于以太网二层帧封装的新一代专线，带宽扩容更灵活且更适配现代数据中心架构。两者均通过运营商内网直达跨境端点以避开普通公网拥堵，但专线名称本身并不自动保证游戏低延迟。',
      relatedLinks: [
        { title: '专线是否一定能够降低游戏延迟', href: '/network-tech/does-leased-line-lower-ping/' },
        { title: '跨境网络服务品牌档案', href: '/network-services/cross-border/' },
      ],
      faq: [
        { q: '为什么很多机场都宣传自己是 IEPL/IPLC 专线？', a: '因为内网跨境传输可以减少公网出口抖动。但作为普通用户无法仅凭页面文字验证真伪，仍需结合晚高峰实测表现与数据来源核实，本站统一将商家自述标为 Vendor Data。' },
      ],
    },
    body: `
## 一、IEPL 与 IPLC 的技术定位差异

- **IPLC（International Private Leased Circuit）**：传统物理/时分复用级国际专线，点对点独占通道特征鲜明，成本极高且带宽调整周期长。
- **IEPL（International Ethernet Private Line）**：基于以太网（Ethernet）二层端到端透明传输，兼具高隔离性与灵活的带宽阶梯扩容能力，是当前跨境企业互联与高端中转机房更常用的架构。

## 二、不要把专线名词等同于实测性能

1. **入口与落地同样关键**：专线只解决“国内入口机房 → 海外出口机房”这一段跨境传输；如果国内入口距离你所在省份很远，或海外落地机房本身性能弱、UDP 受限，游戏体验依然会打折。
2. **超售风险**：一条 1Gbps 专线如果塞进数千并发重度下载用户，晚高峰的排队延迟同样会飙升。
`,
  },
  {
    slug: 'does-leased-line-lower-ping',
    fm: {
      title: '专线是否一定能够降低游戏延迟：入口距离、落地质量与超售瓶颈分析',
      description: '破除“只要是 IEPL/IPLC 专线打游戏就一定低延迟”的误区，用端到端链路模型讲清专线的真实增益条件。',
      subcategory: 'iepl',
      primaryKeyword: '专线是否一定能够降低游戏延迟',
      secondaryKeywords: ['IEPL 打游戏', '专线游戏延迟'],
      contentSystem: 'review',
      dataStatus: 'Vendor Data',
      directAnswer: '不一定。专线仅优化跨境骨干段，如果专线国内入口远离你所在城市（例如东北玩家绕深圳入口）、落地节点与游戏服机房不在同地、或共享带宽被晚高峰下载用户挤占，总延迟甚至可能高于优质直连。',
      relatedLinks: [
        { title: 'IEPL 与 IPLC 有什么区别', href: '/network-tech/iepl-vs-iplc-differences/' },
        { title: '如何进行游戏加速前后对比测试', href: '/diagnostics/before-after-accelerator-testing/' },
      ],
      faq: [
        { q: '专线对游戏最大的真实价值是什么？', a: '在设计合理且未超售的前提下，专线最大的价值往往是消除晚高峰公网出口丢包和剧烈抖动，让延迟保持一条平稳直线。' },
      ],
    },
    body: `
## 一、决定专线游戏表现的四个前提条件

1. **就近接入点**：华北玩家走上海/青岛入口连日服，远优于绕去深圳入口再折返日本；
2. **落地贴近游戏服**：目标游戏服在东京，专线落地也应直达东京而非落在香港再经公网转东京；
3. **支持 FullCone UDP 与低封装开销**：游戏联机对 UDP 转发与 NAT 映射高度敏感；
4. **带宽余量充足**：未被高并发大文件下载占满队列。

因此本站坚持原则：**任何跨境网络服务在未完成受控游戏实测前，游戏适配状态一律标为 Not Tested。**
`,
  },
  {
    slug: 'how-routing-affects-ping',
    fm: {
      title: '游戏网络路由如何影响 Ping：跳数、绕路、Peering 与非对称路径',
      description: '解释为何物理距离近的两地有时 Ping 很高，厘清路由跳数（Hops）与真实物理路径的关系。',
      subcategory: 'international-routing',
      primaryKeyword: '游戏网络路由如何影响 Ping',
      secondaryKeywords: ['路由绕道高Ping', 'Peering 对等互联'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '决定 Ping 的核心不是跳数多少，而是路由器把数据包送往了哪条物理光缆路径。缺乏直连 Peering 导致数据包跨洲绕行，或途经高负载拥堵节点，才是延迟暴涨的根本原因。',
      relatedLinks: [
        { title: '如何查看游戏服务器路由', href: '/diagnostics/how-to-check-game-server-route/' },
        { title: '海外游戏服务器路由分析', href: '/regions/overseas-server-route-analysis/' },
      ],
      faq: [
        { q: '路由跳数越多，延迟一定越高吗？', a: '不一定。同城内部经过 6 个高速核心路由器可能总共只耗时 3ms，而仅经过 1 个跨太平洋海底光缆跳点就需要 70ms 以上。' },
      ],
    },
    body: `
## 一、影响路由延迟的三个关键机制

1. **IXP 与直连 Peering**：两家运营商如果在同一交换中心直连，流量直接交接；若没有直连，就需要通过第三方 Tier-1 运营商绕远转接。
2. **热土豆路由（Hot-Potato Routing）**：运营商倾向尽快把流量甩给对方网络以节约自家骨干带宽，这经常制造去回程严重绕远路。
3. **动态拥堵排队**：即使物理路径最短，只要某一跳链路利用率持续逼近 100%，排队延迟也会线性甚至指数级上升。
`,
  },
  {
    slug: 'nat-type-console-gaming',
    fm: {
      title: 'NAT 类型对主机游戏的影响：PS5 / Xbox / Switch 联机架构全解',
      description: '从 RFC NAT 分类（FullCone / Restricted / Symmetric）讲透为何 NAT 严格会导致主机无法组队、语音断连与匹配困难。',
      subcategory: 'nat-qos',
      primaryKeyword: 'NAT 类型对主机游戏的影响',
      secondaryKeywords: ['FullCone NAT', '主机 NAT 严格修复'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: 'NAT（网络地址转换）决定了外部玩家能否主动向你的游戏主机发起点对点（P2P）UDP 通信。开放/中等型（FullCone / Type 2 / NAT A-B）可顺畅联机，而对称型（Symmetric / Type 3 / NAT D）会为每个目标随机变换映射端口，导致 P2P 打洞失败。',
      relatedLinks: [
        { title: 'PS5 网络连接优化', href: '/platforms/ps5-network-optimization/' },
        { title: 'Switch NAT 类型说明', href: '/platforms/switch-nat-type-guide/' },
      ],
      faq: [
        { q: '为什么同样用宽带，PC 打专属服游戏不挑 NAT，Switch 却经常报错？', a: 'PC 大型网游多采用中心专用服务器（C/S 架构），只要你能连上服务器即可；而许多主机联机与语音派对依赖玩家之间的 P2P 直连，极度依赖宽松的 NAT 端口映射。' },
      ],
    },
    body: `
## 一、跨平台 NAT 命名对照

| 联机友好度 | PS5 / PS4 | Xbox | Nintendo Switch | 技术 NAT 类型近似 |
|---|---|---|---|---|
| 最佳 | Type 1 | 开放（Open） | Type A | 公网直连 / FullCone |
| 良好（主流达标） | Type 2 | 中等（Moderate） | Type B | Restricted / Port Restricted |
| 受限（需优化） | Type 3 | 严格（Strict） | Type C / D / F | Symmetric（对称型）或双层 NAT |

## 二、家庭侧改善 NAT 的核心步骤

1. **消灭双层 NAT**：光猫改桥接，主路由拨号；
2. **开启主路由 UPnP**：允许主机按需动态申请端口映射；
3. **确认宽带公网属性**：如处于运营商 CGNAT 大内网且无法变更，再结合支持 FullCone UDP 的加速方案或软路由优化。
`,
  },
  {
    slug: 'does-dns-reduce-ping',
    fm: {
      title: 'DNS 是否能够降低游戏延迟：解析原理、CDN 调度与常见误区纠偏',
      description: '澄清“换一个 DNS 就能把游戏延迟从 120ms 降到 30ms”的常见误区，准确说明 DNS 何时有效、何时无效。',
      subcategory: 'dns',
      primaryKeyword: 'DNS 是否能够降低游戏延迟',
      secondaryKeywords: ['换 DNS 降延迟', '游戏 DNS 设置'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '更换 DNS **不会**直接加速已建立连接的战斗服务器数据包传输；只有在你当前 DNS 错误地把多节点游戏域名或下载 CDN 解析到了地理位置很远的机房，或发生域名解析超时时，换用支持精准 EDNS 调度的本地/公共 DNS 才能间接改善连接。',
      relatedLinks: [
        { title: '更换 DNS 是否有效排查', href: '/troubleshooting/changing-dns-effectiveness/' },
        { title: 'DNS 配置教程', href: '/guides/dns-configuration/' },
      ],
      faq: [
        { q: '直接把 DNS 改成国外 8.8.8.8 打游戏会更快吗？', a: '恰恰相反，很多国内用户盲目改用海外 DNS 会导致国内游戏/Steam CDN 失去本地精准调度，反而出现下载变慢或跨网解析绕路。' },
      ],
    },
    body: `
## 一、DNS 在游戏启动过程中只做“查电话簿”的工作

当你启动游戏客户端时，DNS 负责把域名（如 \`login.example-game.com\`）翻译成 IP 地址。一旦拿到 IP 并进入对局，后续成千上万个游戏实时数据包均直接发往该 IP，与 DNS 服务器不再发生交互。

## 二、何时更换 DNS 真正有效？

- 游戏登录界面长时间转圈、提示域名解析失败或商店图片刷不出来；
- 运营商默认 DNS 发生劫持或把 Steam/游戏补丁解析到跨省慢速 CDN；
- 解决上述问题时，应优先对比**本省运营商默认 DNS** 与 **国内正规公共 DNS（如 223.5.5.5 / 119.29.29.29）**，并通过实际下载和登录速度验证。
`,
  },
  {
    slug: 'wifi-vs-ethernet-gaming',
    fm: {
      title: 'Wi-Fi 与有线网络的区别：半双工空口竞争、信道干扰与竞技联机选择',
      description: '从物理层全双工有线与半双工无线冲突机制出发，说明即使 Wi-Fi 6/7 速率很高，有线网线为何仍是联机稳定性金标准。',
      subcategory: 'nat-qos',
      primaryKeyword: 'Wi-Fi 与有线网络的区别',
      secondaryKeywords: ['网线打游戏优势', 'Wi-Fi 6 游戏抖动'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '有线以太网采用全双工独占介质，延迟稳定在 1ms 内且几乎零抖动；Wi-Fi 属于共享半双工无线空口，即便 Wi-Fi 6/7 峰值带宽超过千兆，在穿墙、邻居同频干扰或多设备并发时仍会产生瞬时重传与 10–50ms 抖动尖峰。',
      relatedLinks: [
        { title: '有线网络优化专题', href: '/guides/ethernet-optimization/' },
        { title: 'Wi-Fi 优化专题', href: '/guides/wifi-optimization/' },
      ],
      faq: [
        { q: '家里实在拉不了明线，如何把无线联机影响降到最低？', a: '优先选择 5GHz/6GHz 频段减少隔墙，用 Wi-Fi 分析工具避开拥挤信道，并尽量使用正规有线回程 Mesh 节点靠近游戏主机/电脑。' },
      ],
    },
    body: `
## 一、为什么千兆 Wi-Fi 依然输给百兆/千兆网线？

- **全双工 vs 半双工**：网线收发同时独立进行；Wi-Fi 同一瞬间同一信道只能一个设备发声，多台手机/电视共用路由器时必须排队竞争空口（CSMA/CA）。
- **物理干扰免疫**：网线不受承重墙、邻居路由器、蓝牙设备和微波炉影响。

## 二、实操建议

PC 桌面主机与 PS5/Xbox 等固定位置设备，**强烈优先使用 Cat5e / Cat6 成品成品网线直连主路由**；移动设备与无法布线场景务必锁定 5GHz 独立频段并关闭路由器省电限频。
`,
  },
];

// ==========================================
// 08 使用教程 (8 articles)
// ==========================================
const sec08 = [
  {
    slug: 'accelerator-install-complete-guide',
    fm: {
      title: '游戏加速器安装完整教程：安全下载、模式选择与异常回滚步骤',
      description: '涵盖从官方渠道核验安装包、LSP/WFP/TUN 加速模式理解、首次联机对照测试到卸载清理驱动的完整实操教程。',
      subcategory: 'accelerator-install',
      primaryKeyword: '游戏加速器安装完整教程',
      secondaryKeywords: ['加速器安装步骤', '加速模式怎么选'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '安全安装游戏加速器需坚持四步：仅从官网或正规应用商店下载、安装前关闭其他代理软件防虚拟网卡冲突、优先选用默认智能路由/进程模式并在首次体验期完成裸连对照测试，异常时通过内置网络修复工具一键回滚 LSP/路由表。',
      relatedLinks: [
        { title: '游戏加速器连接不上怎么办', href: '/troubleshooting/accelerator-cannot-connect/' },
        { title: '游戏加速器应该怎么选', href: '/accelerators/how-to-choose-game-accelerator/' },
      ],
      howToSteps: [
        { name: '核验官网下载来源', text: '避开搜索引擎仿冒下载站，直接从厂商官网或系统官方应用商店获取安装包。' },
        { name: '清理冲突网络工具', text: '退出正在运行的代理软件、VPN 或旧版加速器，避免多个虚拟网卡争抢路由表。' },
        { name: '选择游戏与目标区服节点', text: '搜索对应游戏并手动选择物理距离邻近区服（如港服/日服），再启动游戏。' },
        { name: '异常回滚与网络重置', text: '如卸载或异常断网，使用客户端自带“网络重置/LSP 修复”或在管理员终端执行 netsh winsock reset 后重启电脑。' },
      ],
      faq: [
        { q: '安装加速器时安全软件提示安装虚拟网卡驱动正常吗？', a: '正规加速器需要通过虚拟网卡或系统过滤驱动接管游戏进程流量，前提是安装包来自官方渠道且具备有效数字签名。' },
      ],
    },
    body: `
## 一、适用环境与前置检查

- 适用系统：Windows 10/11（64位）、macOS、Android、iOS；
- 前置要求：确保操作系统时间准确，且本地宽带裸连可以正常打开网页。

## 二、标准安装与首次配置步骤

1. **官网获取正版安装包**：核对网址域名，拒绝第三方高速下载器捆绑包。
2. **理解常见加速模式**：
   - **进程路由/驱动模式**：只加速选中的游戏进程，不影响网页与国内语音软件，推荐默认首选；
   - **虚拟网卡模式（TUN）**：适合部分子进程较多或 UWP/微软商店游戏，注意与代理工具互斥。
3. **先开加速，再开游戏**：保证游戏登录握手与战斗服连接均纳入优化路径。

## 三、故障恢复与完全卸载方法

若加速后出现断网或网页打不开，关闭加速后在管理员权限 PowerShell 中执行：
\`\`\`powershell
netsh winsock reset
netsh int ip reset
ipconfig /flushdns
\`\`\`
执行完毕重启电脑即可恢复 Windows 默认网络栈。
`,
  },
  {
    slug: 'windows-game-network-guide',
    fm: {
      title: 'Windows 游戏网络优化教程：从网卡驱动到防火墙放行的实操清单',
      description: '提供可逐条勾选执行的 Windows 10/11 游戏网络配置教程，包含命令行核验与恢复默认值方法。',
      subcategory: 'windows-setup',
      primaryKeyword: 'Windows 游戏网络优化教程',
      secondaryKeywords: ['Windows 网络调优步骤', '网卡设置教程'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '按“物理有线 → 网卡省电禁用 → 传递优化限速 → 防火墙核验 → 网关 50 次 Ping 验收”五步配置 Windows，可在不破坏系统稳定性的前提下消除 90% 的本机侧延迟抖动诱因。',
      relatedLinks: [
        { title: 'Windows 游戏网络优化原理', href: '/platforms/windows-network-optimization/' },
        { title: '防火墙问题排查', href: '/troubleshooting/firewall/' },
      ],
      howToSteps: [
        { name: '检查物理链路协商速率', text: '在“设置 → 网络和 Internet → 以太网”确认链接速度显示为 1000/1000 Mbps 而非降速至 100 Mbps。' },
        { name: '关闭网卡节能', text: '在设备管理器禁用节能以太网与网卡电源关闭选项。' },
        { name: '关闭 P2P 更新上传', text: '关闭 Windows 传递优化与后台云同步软件。' },
      ],
      faq: [
        { q: '为什么我的千兆网线在 Windows 里只显示 100/100 Mbps？', a: '通常是网线内部 8 芯中有某根断线、水晶头氧化接触不良，或插在了光猫的百兆口（非千兆口）上，更换 Cat5e/Cat6 网线并核对光猫接口标识即可解决。' },
      ],
    },
    body: `
## 一、核查物理连接速率

打开 Windows \`设置 → 网络和 Internet → 以太网\`，确认“聚合链接速度（接收/传输）”为 \`1000/1000 (Mbps)\` 或 \`2500/2500 (Mbps)\`。若跌落至 \`100/100\`，说明网线或端口存在物理降级，易伴随隐性丢包。

## 二、逐项配置清单

1. **禁用网卡节能**：设备管理器 → 网络适配器 → 属性 → 关闭 EEE 与电源自动关闭；
2. **核验 Windows Defender 防火墙**：确保游戏主程序同时勾选了“专用网络”放行；
3. **验证无残留代理**：打开 \`设置 → 网络和 Internet → 代理\`，确保手动代理服务器为关闭状态（除非正在刻意使用）。

## 三、回滚方式

上述均为标准系统开关，无任何不可逆注册表魔改；如需还原，重新开启对应开关或执行“网络重置”即可。
`,
  },
  {
    slug: 'mobile-game-network-guide',
    fm: {
      title: '手机游戏网络设置教程：Android 与 iOS 稳定低抖动实操指南',
      description: '整合安卓与 iPhone 玩家的 Wi-Fi 频段选择、防自动切网、发热降频隔离与后台权限配置全步骤。',
      subcategory: 'android-setup',
      primaryKeyword: '手机游戏网络设置',
      secondaryKeywords: ['手游网络设置', '手机打游戏不跳Ping'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '手机游戏稳定的三大铁律：连独立 5GHz Wi-Fi（不与蓝牙抢 2.4GHz）、关闭 Wi-Fi/蜂窝自动无缝切换（避免换 IP 强制掉线）、以及游玩前暂停相册云同步并控制机身发热。',
      relatedLinks: [
        { title: 'Android 游戏网络设置', href: '/platforms/android-game-network-settings/' },
        { title: 'iPhone 游戏网络设置', href: '/platforms/iphone-game-network-settings/' },
      ],
      howToSteps: [
        { name: '拆分并连接 5GHz Wi-Fi', text: '在路由器后台关闭双频合一，手机游戏专用连接 5GHz 独立信号。' },
        { name: '关闭自动切网功能', text: 'iOS 关闭无线局域网助理，Android 关闭智能切换移动数据。' },
        { name: '设置后台保活与散热', text: '开启系统游戏免打扰模式，保持良好通风散热防止基带降功率。' },
      ],
      faq: [
        { q: '在宿舍用 5G 流量玩手游还是用宿舍 Wi-Fi 更好？', a: '若宿舍 Wi-Fi 晚间共享拥堵且丢包严重，窗边信号满格的 5G 蜂窝网络抖动可能反而更低，建议两者在同一时段分别实测两局对比。' },
      ],
    },
    body: `
## 一、通用优化步骤（Android + iOS 适用）

1. **尽量坐在使用同一房间的 5GHz 路由附近**：5GHz 穿两堵承重墙后衰减剧烈，极易丢包；
2. **关闭自动切换蜂窝数据**：防止游戏对局中出口 IP 改变触发重连惩罚；
3. **关闭后台云相册备份与系统更新下载**；
4. **控制机身温度**：手机过热降频会同时造成画面掉帧与 Wi-Fi 射频模块降速。
`,
  },
  {
    slug: 'local-network-inspection-guide',
    fm: {
      title: '如何检查本地网络问题：5 分钟排查光猫、路由器、网线与占网设备',
      description: '零门槛本机排查教程：教你查默认网关、跑连续 Ping、看光猫散热与路由器连接数，彻底排除家庭内网故障。',
      subcategory: 'ethernet-optimization',
      primaryKeyword: '如何检查本地网络问题',
      secondaryKeywords: ['家庭内网排查', '网关丢包检查'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '检查本地网络只需三步：第一步 `ipconfig` 找到默认网关并连续 `ping -n 50` 确认网关 < 2ms 且 0 丢包；第二步观察路由器实时流量监控排除隐藏上传设备；第三步摸查光猫/路由器是否过热并测试重启或更换网线。',
      relatedLinks: [
        { title: '判断问题来自运营商还是本地', href: '/diagnostics/isp-vs-local-network-issue/' },
        { title: '路由器导致游戏卡顿的原因', href: '/troubleshooting/router-causing-game-lag/' },
      ],
      howToSteps: [
        { name: '查询本地默认网关 IP', text: '打开终端运行 ipconfig（macOS 用 route -n get default）记录默认网关地址。' },
        { name: '连续 50 次探测网关', text: '运行 ping <网关IP> -n 50，观察是否存在超时或超过 5ms 尖峰。' },
        { name: '核查实时上行带宽占用', text: '登录路由器后台查看设备流量榜，暂停所有大流量上传设备。' },
      ],
      faq: [
        { q: '光猫摸起来烫手会影响游戏延迟吗？', a: '会。许多弱电箱封闭不透气导致光猫长期高温，芯片触发热保护后会频繁掉包、延迟飙升甚至重启。改善弱电箱散热或改桥接减轻光猫 CPU 负担非常有效。' },
      ],
    },
    body: `
## 一、5 分钟标准自检命令

\`\`\`powershell
# 查看默认网关
ipconfig

# 对默认网关执行连续 50 次测试（示例地址 192.168.1.1，请替换为你实际网关）
ping 192.168.1.1 -n 50
\`\`\`

### 结果判读
- **有线连接**：正常应全部 \`<= 1ms\`，丢包 \`0%\`。若出现 \`> 5ms\` 或丢包，重点查网线、网卡驱动与路由器 CPU 负载。
- **Wi-Fi 连接**：正常 5GHz 应在 \`2–6ms\`，若频繁跳至 \`30–100ms\` 或请求超时，立刻排查无线信道干扰或穿墙衰减。
`,
  },
  {
    slug: 'traceroute-tutorial',
    fm: {
      title: '如何使用路由追踪（Tracert / MTR / NextTrace）：从命令到瓶颈定位实战',
      description: '手把手教学在 Windows、macOS 与 Linux 运行路由追踪，读懂 ASN、星号跳点、出国口拥堵与绕路特征。',
      subcategory: 'windows-setup',
      primaryKeyword: '如何使用路由追踪',
      secondaryKeywords: ['tracert 教程', 'MTR 路由追踪'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '在 Windows 运行 `tracert -d <目标IP>`（macOS/Linux 运行 `traceroute -n <目标IP>`），逐跳观察延迟首次出现大幅阶跃的位置，即可区分瓶颈位于家庭内网、本省运营商、国际出口还是海外目标机房。',
      relatedLinks: [
        { title: '如何查看游戏服务器路由', href: '/diagnostics/how-to-check-game-server-route/' },
        { title: '游戏丢包率如何判断', href: '/diagnostics/how-to-measure-packet-loss/' },
      ],
      howToSteps: [
        { name: '使用 -d / -n 跳过反向域名解析', text: '加上 -d（Windows）或 -n（macOS/Linux）参数可大幅加快追踪速度。' },
        { name: '识别延迟跃升跳点', text: '重点对比相邻两跳的毫秒差值，找出异常飙升超过 60ms 的临界跳点。' },
        { name: '结合持续采样工具验证丢包', text: '使用 pathping 或 WinMTR 持续采样 100 包以上，区分中间限速与持续真丢包。' },
      ],
      faq: [
        { q: '为什么路由追踪只测 3 个包不够看丢包？', a: '单次 tracert 每跳仅发 3 个探测包，偶然性太大；判断偶发丢包必须使用 WinMTR / MTR / pathping 进行上百次连续采样。' },
      ],
    },
    body: `
## 一、跨平台常用路由追踪命令

\`\`\`bash
# Windows（禁用域名反查，速度快）
tracert -d 1.1.1.1

# Windows 持续丢包追踪（需等待约 2 分钟）
pathping -n 1.1.1.1

# macOS / Linux
traceroute -n 1.1.1.1
\`\`\`

## 二、快速读懂输出的三条法则

1. **看第 1 跳**：高于 10ms 先查本地 Wi-Fi 或路由器；
2. **看中间突增跳**：例如第 5 跳 18ms，第 6 跳突然跳到 165ms，说明第 5→6 跳之间跨越了海底光缆或遭遇出口严重拥堵；
3. **不恐慌孤立星号**：中间出现 \`* * *\` 但下一跳延迟正常且能通到终点，属于正常防火墙禁 Ping 策略。
`,
  },
  {
    slug: 'network-congestion-diagnosis',
    fm: {
      title: '如何判断网络拥堵：晚高峰时间窗对比与 Bufferbloat 缓冲膨胀检测',
      description: '教你区分“自家宽带上行塞满导致的本地拥堵”与“晚高峰 20:00–23:00 运营商国际出口拥堵”。',
      subcategory: 'wifi-optimization',
      primaryKeyword: '如何判断网络拥堵',
      secondaryKeywords: ['晚高峰网络拥堵', 'Bufferbloat 检测'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '判断拥堵只需做两次对照：1）空载 vs 满载上行下载时的 Ping 差值（若满载时 Ping 飙升超过 50ms，属于本地路由器 Bufferbloat 缓冲膨胀）；2）下午 14:00 vs 晚间 21:00 同目标的空载 Ping/丢包对比（仅晚间劣化即运营商出口拥堵）。',
      relatedLinks: [
        { title: '游戏延迟不稳定如何排查', href: '/troubleshooting/unstable-ping-troubleshooting/' },
        { title: '路由器导致游戏卡顿的原因', href: '/troubleshooting/router-causing-game-lag/' },
      ],
      faq: [
        { q: '本地缓冲膨胀怎么根治？', a: '在支持 SQM（Smart Queue Management，如 OpenWrt 的 CAKE / fq_codel）的路由器中，将上下行限速设为实际带宽的 85%–90%，即可防止单设备占满缓冲池拉高游戏延迟。' },
      ],
    },
    body: `
## 一、两类拥堵的精准区分

- **本地家庭拥堵（Bufferbloat）**：特征是不分白天黑夜，只要家里有人发大文件、开云备份或看高码率视频缓存，游戏延迟立刻飙红；关闭占用设备即恢复。
- **运营商/跨境出口拥堵**：特征是全屋仅有你一台游戏设备运行，白天 14:00 延迟平稳 45ms，一到每晚 20:00–23:00 延迟爬升至 100ms+ 且伴随 2%–10% 随机丢包。

## 二、对症处理

本地拥堵靠**有线 + 路由器 QoS/SQM 限速**解决；跨境晚高峰拥堵则需更换直连表现更好的运营商、切换负载较低区服，或实测专线中转方案。
`,
  },
  {
    slug: 'how-to-choose-game-region',
    fm: {
      title: '如何选择游戏服务器地区：延迟、丢包、语言匹配与时段综合决策',
      description: '结合中国不同省份出海方向、主流国际服机房分布与玩家活跃时段，建立理性的游戏选服方法。',
      subcategory: 'console-setup',
      primaryKeyword: '如何选择游戏服务器地区',
      secondaryKeywords: ['国际服选区指南', '游戏区服选择'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '选服应遵循“物理就近 → 晚高峰实测零丢包 → 匹配池人数充足”三步优先级：华南首选港/新，华东与华北首选日/韩/港，仅在明确需要特定语言环境或陪跨洲好友开黑时再考虑美西或欧服。',
      relatedLinks: [
        { title: '香港服务器与日本服务器如何选择', href: '/regions/hk-vs-jp-game-server/' },
        { title: '游戏区服与跨区专题', href: '/regions/' },
      ],
      faq: [
        { q: '游戏里“自动选择服务器”靠谱吗？', a: '部分游戏自动匹配仅参考登录瞬间的单次延迟或队列空位，容易把你分到晚高峰丢包的邻区甚至跨洲冷门服，建议手动锁定经过实测的 1–2 个稳定大区。' },
      ],
    },
    body: `
## 一、常见海外游戏大区选服原则

1. **优先剔除有丢包的大区**：65ms 零丢包永远好于 30ms 但丢包 3%；
2. **考虑时差与匹配活跃度**：国内晚 20:00–24:00 正好对应亚太（港/台/日/韩/新）晚间黄金在线高峰，排位等待短、匹配段位更均衡；
3. **避开盲目跨洲**：国内直连美东/欧服天然高于 160–220ms，对实时竞技体验影响不可逆。
`,
  },
  {
    slug: 'game-update-download-fix',
    fm: {
      title: '游戏更新下载异常处理：速度归零、校验循环与 CDN 节点切换教程',
      description: '解决 Steam、Epic、战网与主机端游戏更新极慢、下载停滞 0B/s 与文件校验卡死的系统化排查步骤。',
      subcategory: 'dns-configuration',
      primaryKeyword: '游戏更新下载异常处理',
      secondaryKeywords: ['游戏更新慢怎么办', 'Steam 校验卡死'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '游戏更新下载卡慢多由三类原因导致：平台分配的下载 CDN 节点拥堵、本机硬盘写入速度拖慢解压缩进度、或本机 DNS/Hosts 干扰下载域名解析。先查磁盘占用，再切换邻近下载节点并清理下载缓存是最快解法。',
      relatedLinks: [
        { title: 'Steam 下载速度与游戏延迟区别', href: '/platforms/steam-download-vs-ping/' },
        { title: '游戏更新失败排查', href: '/troubleshooting/update-failed/' },
      ],
      howToSteps: [
        { name: '查看任务管理器磁盘占用', text: '确认是否因固态盘缓存耗尽或机械硬盘 100% 占用导致网络暂停等待写入。' },
        { name: '切换平台下载地区并清缓存', text: '在 Steam/平台设置中切换至相邻城市或邻近稳定地区节点，清除下载缓存重启客户端。' },
        { name: '刷新 DNS 与排查安全软件拦截', text: '执行 ipconfig /flushdns 并检查杀毒软件是否持续扫描正在解压的大体积补丁包。' },
      ],
      faq: [
        { q: '下载游戏更新需要开游戏加速器吗？', a: '多数主流平台在国内已有高速 CDN，正常裸连往往比走跨境代理更快；只有当特定海外独立启动器国内 CDN 彻底中断时，才需短时启用下载加速。' },
      ],
    },
    body: `
## 一、快速定位更新卡顿原因

- **网络曲线周期性掉 0 + 磁盘 100%**：纯硬盘解压写入瓶颈，非网络故障，换加速器无用；
- **网络持续几百 KB/s + 磁盘空闲**：CDN 节点限速或 DNS 调度偏差，尝试切换下载地区并恢复运营商默认 DNS；
- **卡在校验 / 安装失败**：核查目标分区剩余空间（大型游戏增量补丁常需要至少 1.5–2 倍空闲空间用于解包替换）。
`,
  },
];

// ==========================================
// 09 故障排查 (8 articles — Strict 6-part structure!)
// 问题现象 → 可能原因 → 检查方法 → 解决步骤 → 结果验证 → FAQ
// ==========================================
const sec09 = [
  {
    slug: 'sudden-ping-spike-fix',
    fm: {
      title: '游戏 Ping 突然变高怎么办：从局内突升排查到快速恢复指南',
      description: '按“问题现象 → 可能原因 → 检查方法 → 解决步骤 → 结果验证 → FAQ”六步定位游戏延迟突然飙升的真正元凶。',
      subcategory: 'high-ping',
      primaryKeyword: '游戏 Ping 突然变高怎么办',
      secondaryKeywords: ['游戏高延迟', '打游戏突然跳 Ping'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '游戏原本延迟正常却突然飙高，优先按以下顺序排查：1）局域网内突发大流量上传（网盘/备份/更新）；2）Wi-Fi 频段切换或干扰；3）晚高峰运营商路由动态绕道。5 分钟内用网关 Ping 和任务管理器即可精准锁定。',
      relatedLinks: [
        { title: '交互式游戏网络诊断工具', href: '/diagnostics/' },
        { title: '如何判断网络拥堵', href: '/guides/network-congestion-diagnosis/' },
      ],
      howToSteps: [
        { name: '排查本机与局域网占网', text: '打开任务管理器检查是否有后台上传进程，登录路由器查看是否有其他设备跑满上行。' },
        { name: '探测本地网关延迟', text: '运行 ping <网关IP> -n 30，确认内网段未出现高延迟。' },
        { name: '路由追踪比对变动', text: '对目标服务器运行 tracert -d，查看是否临时切换至绕路出口。' },
      ],
      faq: [
        { q: '重启光猫和路由器真的能降 Ping 吗？', a: '如果异常是由光猫过热、内存泄漏或分配到了拥堵的 PPPoE 出口网段引起，断电冷却 2 分钟后重拨确实可能恢复正常。' },
      ],
    },
    body: `
## 一、问题现象

原本稳定在 40–60ms 的游戏对局，在未更换区服的情况下突然飙升至 150–300ms 以上，技能响应明显滞后，或每晚固定时段延迟翻倍。

## 二、可能原因

1. **突发上行占满（Bufferbloat）**：本机或同屋设备触发网盘自动同步、相册备份、系统更新或 P2P 上传；
2. **无线频段漂移**：双频合一 Wi-Fi 悄然从 5GHz 跌落至拥挤的 2.4GHz；
3. **运营商晚高峰动态改道**：20:00–23:00 国际出口拥堵导致 BGP 临时切换至绕行路径；
4. **加速器节点故障或自动切到了高负载备用线**。

## 三、检查方法

1. 打开任务管理器 → 性能 → 查看以太网/WLAN 的发送速率是否异常偏高；
2. 终端执行 \`ping <路由器网关> -n 30\`，判断本地链路是否稳定；
3. 执行 \`tracert -d <游戏服务器IP>\`，核查延迟从哪一跳开始突增。

## 四、解决步骤

1. 暂停本机与局域网其他终端的上传、同步与下载任务；
2. 切换有线网线连接，或把无线固定至独立 5GHz SSID；
3. 若确认故障发生在出国跳点，手动切换游戏加速器同区其他低负载接入点，或尝试重拨宽带更换出口网段。

## 五、结果验证

重新进入训练场或对局，连续观察 5 分钟游戏内延迟面板：延迟回落至历史正常区间且 P95 波动收窄，无持续红字告警即修复成功。
`,
  },
  {
    slug: 'unstable-ping-troubleshooting',
    fm: {
      title: '游戏延迟不稳定如何排查：治本消除忽高忽低的跳 Ping 波动',
      description: '针对延迟在 40ms–160ms 之间锯齿状剧烈跳动的故障，提供标准化六段式定位与路由器/无线修复方案。',
      subcategory: 'lag-stutter',
      primaryKeyword: '游戏延迟不稳定如何排查',
      secondaryKeywords: ['跳 Ping 怎么办', '游戏网络不稳定'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '延迟忽高忽低（高 Jitter 抖动）最常见的根因是 Wi-Fi 同频干扰、路由器缺乏 QoS 队列管理以及网卡节能降频。先拉有线测试隔离无线因素，再开启路由器 SQM/QoS 即可解决绝大多数家庭侧跳 Ping。',
      relatedLinks: [
        { title: 'Jitter 抖动对游戏有什么影响', href: '/diagnostics/jitter-impact-on-gaming/' },
        { title: 'Wi-Fi 与有线网络的区别', href: '/network-tech/wifi-vs-ethernet-gaming/' },
      ],
      howToSteps: [
        { name: '有线对照隔离 Wi-Fi', text: '临时用网线直连主路由测试 10 分钟，确认波动是否立刻消失。' },
        { name: '调整无线信道与关闭网卡节能', text: '无法布线时改选空闲 5GHz 信道，并禁用电脑网卡节能选项。' },
        { name: '开启路由器 QoS/SQM', text: '在路由器启用游戏优先或 SQM 队列管理，防止其他设备突发流量抢占。' },
      ],
      faq: [
        { q: '为什么只有开语音连麦时游戏延迟才开始跳动？', a: '部分系统/耳机同时占用 2.4GHz 蓝牙与 Wi-Fi，或低配路由器开启实时语音上行转发引发排队波动，改用 5GHz/有线连接可明显缓解。' },
      ],
    },
    body: `
## 一、问题现象

游戏内延迟数值无法稳定在一条平线上，每隔几秒就在 40ms、90ms、150ms 之间剧烈跳动，角色移动出现顿挫与回拉。

## 二、可能原因

1. 2.4GHz 无线干扰或 5GHz 穿墙信号弱（RSSI 低于 -70dBm）；
2. 局域网多设备同时刷短视频/直播造成间歇性突发缓冲；
3. 网卡驱动异常或节能以太网（EEE）频繁切换状态；
4. 跨境中转节点负载不均。

## 三、检查方法

对本地路由器网关执行 \`ping 192.168.1.1 -n 100\`，若最大值（Max）频繁冲破 20ms，故障确定在家庭本地段；若网关全程 ≤ 2ms，则故障在外部宽带或中转节点。

## 四、解决步骤

1. 优先改用 Cat5e/Cat6 网线直连主路由；
2. 无线环境下关闭“双频合一”，更换非拥挤 5GHz 信道（如 36/40/149/153）；
3. 关闭电脑网卡省电设置，并在路由器开启 QoS / SQM；
4. 若本地段完全平稳，更换加速器节点或排查宽带光猫散热。

## 五、结果验证

连续 100 次本地网关探测抖动 < 3ms，且游戏内 10 分钟连续对局延迟曲线平稳无锯齿尖峰。
`,
  },
  {
    slug: 'packet-loss-with-normal-speed',
    fm: {
      title: '游戏丢包但网速正常怎么办：UDP 丢包定位与端到端修复手册',
      description: '解释为何百兆/千兆测速满分却在游戏里持续红字丢包，按六段排错规范定位网线、光猫与跨境出口 UDP 丢包。',
      subcategory: 'packet-loss',
      primaryKeyword: '游戏丢包但网速正常怎么办',
      secondaryKeywords: ['网速正常游戏丢包', '游戏丢包怎么办'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '测速走多连接 TCP 可自动重传，掩盖了轻微物理层或出口丢包；游戏走实时 UDP 对 1% 丢包都极其敏感。应分段检测网线/光猫光衰与跨境路由持续丢包，切忌盲目升级更高带宽套餐。',
      relatedLinks: [
        { title: '游戏丢包率如何判断', href: '/diagnostics/how-to-measure-packet-loss/' },
        { title: '游戏延迟与网络下载速度有什么区别', href: '/diagnostics/ping-vs-download-speed/' },
      ],
      howToSteps: [
        { name: '分段连续 Ping 100 次', text: '依次测试本地网关、国内基准 IP 与游戏区服 IP，确认丢包从哪一段开始出现。' },
        { name: '核查物理线材与光猫光衰', text: '更换测试网线并登录光猫查看接收光功率是否超出正常范围（通常 -8 至 -25 dBm）。' },
        { name: '排查 UDP 限流或切换优化路径', text: '关闭路由器异常防火墙限速；如确属国际出口 UDP 丢包，通过对照测试验证专线中转。' },
      ],
      faq: [
        { q: '光猫收光功率异常（光衰过大）会导致丢包吗？', a: '会。如果光猫光功率弱于 -27 dBm 或光纤弯折受损，物理层就会产生大量误码与随机丢包，必须联系运营商上门熔纤处理。' },
      ],
    },
    body: `
## 一、问题现象

Speedtest 下载速度轻松跑满宽带签约值，看 4K 视频毫无卡顿，但进入游戏对局后左上角持续出现 2%–15% 丢包图标，人物瞬移、技能放不出。

## 二、可能原因

1. 网线氧化、水晶头压接不良或网卡物理错包；
2. 光猫过热或光纤链路光衰超标；
3. 运营商国际出口晚高峰对 UDP 大量丢弃；
4. 路由器防火墙 SPI/UDP Flood 误判游戏高频小包为攻击而拦截。

## 三、检查方法

1. 使用 \`ping -n 100\` 依次检测本地网关与国内公共 IP；
2. 如有条件，运行 \`pathping -n <目标IP>\` 观察哪一跳起出现**延续到终点的持续丢包**；
3. 检查路由器日志是否存在 \`UDP Flood dropped\` 拦截记录。

## 四、解决步骤

1. 更换一根完好的 Cat6 成品网线，排除网口接触故障；
2. 改善弱电箱散热，检查光猫光功率，若本地段或国内段已丢包则直接报修运营商；
3. 在路由器中关闭过激的 DoS/UDP 洪水误拦阈值；
4. 若丢包仅出现在海外出口，先尝试更换相邻低负载区服，再对比测试游戏加速线路。

## 五、结果验证

开启游戏内网络统计界面完整游玩 15 分钟，上行与下行 Packet Loss 持续稳定在 \`0%\`。
`,
  },
  {
    slug: 'accelerator-cannot-connect',
    fm: {
      title: '游戏加速器连接不上怎么办：虚拟网卡冲突、防火墙与系统代理修复',
      description: '解决游戏加速器一直转圈、加速失败、提示虚拟网卡驱动异常或加速后断网的完整六段排错指南。',
      subcategory: 'connection-failed',
      primaryKeyword: '游戏加速器连接不上怎么办',
      secondaryKeywords: ['加速器加速失败', '虚拟网卡驱动错误'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '游戏加速器连不上绝大多数由三类本机冲突引起：与其他 VPN/代理软件（Clash/v2rayN）争抢虚拟网卡与路由表、系统时间偏差导致证书校验失败、或杀毒软件拦截加速驱动安装。逐一清理冲突并重置 Winsock 通常即可恢复。',
      relatedLinks: [
        { title: '游戏加速器安装完整教程', href: '/guides/accelerator-install-complete-guide/' },
        { title: '防火墙问题专题', href: '/troubleshooting/firewall/' },
      ],
      howToSteps: [
        { name: '退出所有冲突代理软件', text: '彻底关闭 Clash、v2rayN、公司 VPN 等工具并确认系统代理已关闭。' },
        { name: '核对系统时间与服务状态', text: '同步 Windows 自动时间，并以管理员身份运行加速器客户端。' },
        { name: '重置网络栈与修复驱动', text: '使用加速器内置网络修复工具或运行 netsh winsock reset 后重启电脑。' },
      ],
      faq: [
        { q: '为什么卸载代理软件后加速器还是连不上？', a: '部分软件卸载时未恢复 Windows 系统代理开关或残留了虚拟网卡适配器，需到系统代理设置关闭代理并在设备管理器清理残留虚拟网卡。' },
      ],
    },
    body: `
## 一、问题现象

点击开始加速后长时间停在“正在连接节点/初始化驱动”，报错“连接服务器失败”“LSP 异常”或显示已加速但游戏完全无法联网。

## 二、可能原因

1. 与第三方代理客户端（如开启了 TUN 模式的 Clash/Hiddify）或企业 VPN 路由冲突；
2. Windows 安全中心或第三方杀软拦截了加速器虚拟网卡驱动；
3. 本机 Hosts 被修改或系统时间误差过大；
4. 校园网/公司内网封锁了加速器控制端口。

## 三、检查方法

1. 打开 \`设置 → 网络和 Internet → 代理\`，检查是否被残留写入了 \`127.0.0.1:7890\` 等本地端口；
2. 检查任务栏托盘与网络连接面板（\`ncpa.cpl\`）是否存在多个活跃虚拟网卡；
3. 尝试手机开 5G 热点连接电脑短测，判断是否属于当前校园/企业网防火墙封锁。

## 四、解决步骤

1. 彻底退出其他所有代理与 VPN 软件，关闭残留系统代理；
2. 在加速器设置中切换“加速模式”（例如在驱动模式与虚拟网卡模式之间切换）或切换备用接入协议；
3. 运行客户端内置的“修复网络 / 重置 LSP”功能，或在管理员终端执行 \`netsh winsock reset\` 后重启电脑；
4. 将加速器主目录加入杀软白名单并重装官方最新版。

## 五、结果验证

重启后单开加速器启动游戏，节点握手耗时在数秒内完成且游戏大厅与对局通信正常。
`,
  },
  {
    slug: 'global-server-login-failed',
    fm: {
      title: '游戏国际服无法登录怎么办：认证超时、DNS 异常与证书排错指南',
      description: '针对国际服卡加载转圈、登录报错、人机验证刷不出与账号认证超时的标准化六段故障排查方案。',
      subcategory: 'login-failed',
      primaryKeyword: '游戏国际服无法登录怎么办',
      secondaryKeywords: ['国际服登录超时', '海外游戏登不上'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '国际服无法登录需优先区分“官方服务器维护”与“本机认证链路受阻”。先核对官方状态页，再依次排查系统时间同步、清理 DNS 缓存与 Hosts 残留、以及登录器是否被纳入了加速范围。',
      relatedLinks: [
        { title: '国际服游戏连接优化', href: '/platforms/global-server-connection-optimization/' },
        { title: 'DNS 错误排查', href: '/troubleshooting/dns-error/' },
      ],
      howToSteps: [
        { name: '确认官方服务器状态', text: '查询游戏官方公告或状态页，排除停服维护或大面积宕机。' },
        { name: '同步系统时间并刷新 DNS', text: '开启自动同步网络时间，执行 ipconfig /flushdns 清理旧解析缓存。' },
        { name: '核验启动器与登录模块加速覆盖', text: '确保不仅加速了游戏本体，也覆盖了对应平台启动器与账号验证组件。' },
      ],
      faq: [
        { q: '人机验证码（CAPTCHA）一直加载不出来怎么办？', a: '登录验证页面常加载海外前端验证域名，若仅加速了战斗进程而未覆盖登录器或系统代理异常拦截，就会导致验证框空白；请检查网络连通性并勿使用任何违规绕过手段。' },
      ],
    },
    body: `
## 一、问题现象

点击国际服开始游戏后一直停在“正在连接认证服务器”、提示 Login Timeout、Error Code 报错，或账号密码输入后无限循环返回登录界。

## 二、可能原因

1. 游戏官方正在维护或登录认证集群突发故障；
2. 登录器域名解析异常或本机 Hosts 存在历史残留；
3. 本机系统时钟偏移超过数分钟，导致 HTTPS/TLS 认证握手失败；
4. 仅加速了游戏主程序，未覆盖平台启动器/反作弊认证进程。

## 三、检查方法

1. 查看游戏官方社媒/状态公告；
2. 检查右下角系统日期与时间是否与北京时间误差超过 1 分钟；
3. 检查 \`C:\\Windows\\System32\\drivers\\etc\\hosts\` 是否存在过期的第三方加速条目。

## 四、解决步骤

1. 在系统时间设置点击“立即同步”；
2. 清理过期 Hosts 记录并执行 \`ipconfig /flushdns\`；
3. 完全退出游戏与平台启动器，开启对应国际服加速选项后再重新拉起启动器登录；
4. 若提示账号区域受限或安全验证，按官方指引完成合规验证。

## 五、结果验证

启动器顺利通过认证握手，进入游戏主大厅且好友列表与区服延迟列表正常刷新。
`,
  },
  {
    slug: 'frequent-disconnection-check',
    fm: {
      title: '游戏频繁断线如何检查：PPPoE 重拨、网卡休眠与 NAT 超时排查',
      description: '针对每隔十来分钟或一小时规律性掉线的隐蔽故障，提供光猫日志、网卡电源与路由器租约六段排查手册。',
      subcategory: 'disconnection',
      primaryKeyword: '游戏频繁断线如何检查',
      secondaryKeywords: ['游戏掉线怎么办', '规律性断网排查'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '游戏规律性掉线最常藏在四个地方：路由器或光猫 PPPoE 频繁掉线重拨、Windows 网卡节能休眠断连、Wi-Fi DHCP 租约或漫游切换、以及 NAT 会话表溢出。查看路由器系统日志即可一眼抓到“WAN 口重连”铁证。',
      relatedLinks: [
        { title: '如何检查本地网络问题', href: '/guides/local-network-inspection-guide/' },
        { title: '路由器导致游戏卡顿的原因', href: '/troubleshooting/router-causing-game-lag/' },
      ],
      howToSteps: [
        { name: '检查路由器系统日志', text: '查看掉线时间点是否存在 WAN 口断开或 PPPoE 重新拨号记录。' },
        { name: '关闭网卡休眠与节能', text: '取消设备管理器中网卡的自动节电关闭勾选。' },
        { name: '排查路由器 NAT 会话上限与过热', text: '关闭全屋 P2P 下载测试，触摸检查路由器与光猫是否过热重启。' },
      ],
      faq: [
        { q: '每隔 24 或 48 小时固定整点掉线一次是什么原因？', a: '部分地区运营商对家用 PPPoE 宽带实施固定周期（如 48 小时）强制重拨回收 IP，可在非游戏时段（如凌晨 5 点）主动重拨一次把强制重拨窗口错开晚间。' },
      ],
    },
    body: `
## 一、问题现象

平时延迟正常，但每玩 10–30 分钟就突然提示“与服务器失去连接”，几秒钟后又能重新连上。

## 二、可能原因

1. 宽带光猫/路由器 WAN 口频繁掉线重拨（光纤接头松动或过热）；
2. 电脑有线/无线网卡触发节能休眠（EEE）；
3. 同网设备 P2P 下载占满低配路由器 NAT 连接数上限；
4. 中转节点不稳定引发 UDP 会话重置。

## 三、检查方法

1. 掉线后立刻登录主路由器后台查看“系统日志”与“WAN 在线时长”；
2. 打开 Windows 事件查看器（系统日志），筛选网络适配器断开（Link Down）记录。

## 四、解决步骤

1. 若 WAN 在线时长刚清零：排查光猫供电、散热与入户光纤，必要时联系运营商检修线路；
2. 若仅电脑侧断开：关闭网卡节能、更新官网原厂网卡驱动并更换网线；
3. 清理同网 BT/网盘并发连接数，重启路由器释放 NAT 表项；
4. 若本地全网未断且仅游戏断线，更换游戏加速节点或协议模式。

## 五、结果验证

路由器 WAN 口持续在线无重拨，连续完成 2 小时游戏对局无中途掉线重连提示。
`,
  },
  {
    slug: 'changing-dns-effectiveness',
    fm: {
      title: '更换 DNS 是否有效：从实测判定到 Windows / 路由器正确配置与回滚',
      description: '客观界定更换 DNS 能解决和不能解决的游戏问题，提供 nslookup 检测方法、安全 DNS 清单与异常回滚步骤。',
      subcategory: 'dns-error',
      primaryKeyword: '更换 DNS 是否有效',
      secondaryKeywords: ['换 DNS 有用吗', 'DNS 故障修复'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '更换 DNS 对“登录域名超时、商店加载失败、补丁 CDN 分配错误”有效，但对“进局后物理路由绕路引起的高 Ping 或丢包”几乎无效。配置前先用 `nslookup` 测解析耗时，换完反而变慢应立刻切回自动获取。',
      relatedLinks: [
        { title: 'DNS 是否能够降低游戏延迟', href: '/network-tech/does-dns-reduce-ping/' },
        { title: 'DNS 配置教程', href: '/guides/dns-configuration/' },
      ],
      howToSteps: [
        { name: '使用 nslookup 测现状', text: '在终端输入 nslookup <目标域名> 观察解析是否超时或返回异常 IP。' },
        { name: '优先测试国内主流公共 DNS', text: '如 223.5.5.5（阿里）或 119.29.29.29（腾讯），避免盲目只填海外 DNS 破坏国内 CDN。' },
        { name: '刷新缓存并对比验证', text: '执行 ipconfig /flushdns 后复测登录与下载速度，无效则恢复自动获取。' },
      ],
      faq: [
        { q: '为什么改了 1.1.1.1 后国内游戏和视频反而变慢了？', a: '因为海外公共 DNS 对中国大陆运营商的细粒度本地 CDN 调度支持不如本省运营商 DNS 和国内公共 DNS，容易把你分到跨省或海外缓存节点。' },
      ],
    },
    body: `
## 一、问题现象

游戏启动器提示无法解析服务器域名、商店页面长期空白，或怀疑换 DNS 能否降低当前 150ms 的对局延迟。

## 二、可能原因

1. 本地运营商 DNS 临时抖动或缓存过期；
2. 此前安装过代理/修改器，DNS 被固定写成了已失效的本地端口（如 127.0.0.1）；
3. 对 DNS 作用存在误解，试图靠 DNS 解决跨境光缆绕路问题。

## 三、检查方法

\`\`\`powershell
# 查看当前网卡正在使用的 DNS 地址
ipconfig /all

# 测试域名解析响应速度
nslookup store.steampowered.com
\`\`\`

## 四、解决步骤

1. 若当前 DNS 为失效的自定义地址，先恢复为“自动获取 DNS 服务器地址”；
2. 若自动 DNS 确实解析缓慢，尝试主选 \`223.5.5.5\`、备选 \`119.29.29.29\`；
3. 运行 \`ipconfig /flushdns\` 刷新系统缓存。

## 五、结果验证

再次运行 \`nslookup\` 解析耗时降至 20ms 以内且商店/登录秒开；若对局 Ping 无变化，说明瓶颈在于路由段而非 DNS，应转入路由排查。
`,
  },
  {
    slug: 'router-causing-game-lag',
    fm: {
      title: '路由器导致游戏卡顿的原因：老旧芯片、NAT 瓶颈、过热与无线冲突排错',
      description: '拆解家用路由器制造隐性延迟抖动与卡顿的五大硬件/配置瓶颈，给出无需盲目花大钱的排查与优化步骤。',
      subcategory: 'lag-stutter',
      primaryKeyword: '路由器导致游戏卡顿的原因',
      secondaryKeywords: ['路由器卡顿', '游戏路由器设置'],
      contentSystem: 'tutorial',
      dataStatus: 'Vendor Data',
      directAnswer: '家用路由器引发游戏卡顿通常源于五个原因：光猫+路由双层 NAT、低配路由器 CPU 在高并发下载下满载、固件缺少 QoS/SQM 造成缓冲膨胀、机身散热不良降频、以及开启了易干扰的 2.4GHz 双频合一。',
      relatedLinks: [
        { title: '如何检查本地网络问题', href: '/guides/local-network-inspection-guide/' },
        { title: 'OpenWrt 软路由客户端库', href: '/clients/openwrt/' },
      ],
      howToSteps: [
        { name: '直连光猫/换口交叉验证', text: '排查网关 Ping 是否在多设备在线时飙升，确认是否为路由器转发瓶颈。' },
        { name: '关闭双频合一并调优无线', text: '拆分 2.4GHz 与 5GHz，为游戏设备优先拉网线直连 LAN 口。' },
        { name: '开启硬件加速或 QoS 并改善散热', text: '检查路由器 CPU 占用，清理机身灰尘保持通风，必要时升级支持 SQM 的稳定固件。' },
      ],
      faq: [
        { q: '一定要买几千元的“电竞路由器”才能不卡吗？', a: '不需要。只要芯片稳定、支持千兆有线、散热良好且配合正确桥接与 QoS 配置，主流两三百元级稳定路由器通过网线连接即可提供 < 1ms 的极低本地延迟。' },
      ],
    },
    body: `
## 一、问题现象

全屋多台手机电视同时在线时，电脑或主机打游戏明显卡顿、技能延迟；但深夜只剩一台设备时网络又变得非常顺滑。

## 二、可能原因

1. **缺乏队列管理（Bufferbloat）**：大流量视频缓存或上传塞满路由器 FIFO 队列，把游戏小包挤在最后；
2. **路由器硬件性能不足或过热**：早期百元单核路由在千兆宽带叠加多设备 NAT 转发时 CPU 飙升至 100%；
3. **双层 NAT 叠加**：光猫路由模式 + 无线路由器二级路由增加转发开销并破坏主机 NAT；
4. **无线配置不当**：双频合一导致频繁切频、160MHz 频宽在复杂公寓环境中遭遇邻频雷达退避（DFS）。

## 三、检查方法

1. 在电脑打开持续 \`ping <路由器网关> -t\`；
2. 用另一台手机同时跑一次宽带满速测速；
3. 如果测速瞬间，电脑 Ping 路由器的延迟从 1ms 飙升至 30ms+ 甚至丢包，即可坐实路由器排队/性能瓶颈。

## 四、解决步骤

1. 优先将运营商光猫改桥接，由性能较好的主路由器单独拨号；
2. 固定游戏设备走有线 LAN 口；
3. 在路由器后台开启合理的 QoS / 游戏加速优先策略（OpenWrt 用户推荐配置 SQM CAKE 并将限速设为实测带宽 85%–90%）；
4. 路由器放置在通风桌面，避免塞进密闭金属弱电箱。

## 五、结果验证

再次在手机满速测速的同时观察电脑网关 Ping 与游戏内延迟：网关保持稳定低延迟，对局中不再因家人看视频而出现跳 Ping 卡顿。
`,
  },
];

for (const item of sec05) writeArticle('diagnostics', item.slug, item.fm, item.body);
for (const item of sec06) writeArticle('network-tech', item.slug, item.fm, item.body);
for (const item of sec08) writeArticle('guides', item.slug, item.fm, item.body);
for (const item of sec09) writeArticle('troubleshooting', item.slug, item.fm, item.body);

console.log(`Part 2 complete: ${sec05.length + sec06.length + sec08.length + sec09.length} articles generated.`);
