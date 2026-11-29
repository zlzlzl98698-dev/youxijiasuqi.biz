import type { SecondaryTopicData } from './types';

export const NETWORK_TECH_L2: SecondaryTopicData[] = [
  {
    section: 'network-tech',
    slug: 'bgp',
    seoTitle: 'BGP 线路技术专题：多线互联原理、Anycast 选路与游戏加速中的真实作用',
    seoDescription: '通俗拆解 BGP 边界网关协议如何消除电信/联通/移动跨网高延迟，讲清国内多线 BGP 入口与海外 BGP 线路的本质区别与局限。',
    h1: 'BGP 线路技术专题（边界网关协议与多线接入）',
    topicType: '网络技术科普型',
    primaryKeyword: 'BGP 网络',
    longTailKeywords: ['BGP 线路是什么', 'BGP 多线游戏加速', '三网 BGP 入口原理'],
    searchIntent: '理解 BGP 线路含义及其对游戏延迟的实际价值',
    keywordBoundary: '本页聚焦 BGP 路由协议与国内/海外多线机房接入机制；电信专线见 /network-tech/cn2/，二层跨境专线见 /network-tech/iepl/。',
    directAnswer: 'BGP（边界网关协议）是互联网不同运营商自治系统（AS）之间交换路由信息的协议。在游戏网络中，国内“三网 BGP 入口机房”的核心价值是让电信、联通、移动玩家都能走最短路径直连同一个加速入口，消除国内跨网绕路；但 BGP 本身只管选路，无法保证跨境出口在晚高峰一定不拥堵。',
    sections: [
      {
        id: 'bgp-how-it-works',
        heading: '一、BGP 线路为什么能解决“跨网高延迟”？',
        paragraphs: [
          '国内早期单线机房只接了电信或联通一家宽带，移动用户连电信单线往往要跨省绕经北京/上海互联点，延迟平白增加 30–60ms 且丢包严重。BGP 机房同时向电信、联通、移动、教育网等运营商广播自己的 IP 段，玩家发起连接时自动匹配同运营商最优入口，且某条上游光缆中断时可在数十秒内自动收敛切换。',
        ],
        table: {
          headers: ['部署位置', '典型形态', '对游戏玩家的实际意义'],
          rows: [
            ['国内 BGP 入口', '北上广深/华东多线 BGP 接入点', '确保电信/联通/移动玩家到加速入口的“第一公里”低延迟不跨网'],
            ['香港/日本海外 BGP', '接入多家国际 Tier-1 与 IXP 交换中心', '保证落地机房到各大海外游戏服务器（AWS/GCP/Valve 等）互联顺畅'],
            ['普通单线机房', '仅接入单一运营商普通民用/商宽', '同网表现尚可，跨网玩家晚高峰极易出现高抖动'],
          ],
        },
      },
      {
        id: 'bgp-limits',
        heading: '二、识破“BGP 线路”营销的两个常见误区',
        paragraphs: ['看到宣传页写着“BGP 多线”时，务必核实两个底层前提：'],
        bullets: [
          'BGP ≠ 专线：国内 BGP 入口解决的是“你到入口快不快”，从入口到海外游戏服这一段跨境链路依然取决于走普通公网、CN2 还是 IEPL/IPLC 专线；',
          '动态 BGP vs 静态多线：真 BGP 在上游故障时自动切换路由，而廉价静态多线或“假 BGP”在某条线路拥堵时无法及时切走，仍会出现大面积断流。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'BGP 线路是什么（深度解析）', href: '/network-tech/what-is-bgp-route/', note: '结合 AS 号与自治系统图解 BGP 选路。' },
      { title: '网络中转隧道原理专题', href: '/network-tech/relay/', note: '了解“国内 BGP 入口 + 跨境通道”的完整串联架构。' },
      { title: '品牌线路声明对照表', href: '/network-services/routes/', note: '查看 32 家跨境服务声明的线路架构标注。' },
    ],
    backlogTopics: [
      { title: 'Anycast 任播 BGP 在游戏匹配与反 DDoS 高防架构中的双刃剑效应', keyword: 'Anycast 游戏延迟', intent: '进阶技术', priority: 'P2' },
      { title: '如何用 AS 号查询验证机房是否真接多线 BGP', keyword: '查询机房 BGP 线路', intent: '实操验证', priority: 'P1' },
    ],
    faq: [
      { q: '标称“三网 BGP 中转”的线路打游戏一定不丢包吗？', a: '不一定。BGP 仅保证你进国内入口顺畅；若中转机房本身带宽超售严重，或跨境出海段仍走拥挤的普通 163 线路，晚高峰照样丢包。' },
      { q: '校园网/广电宽带连 BGP 入口有优势吗？', a: '有明显优势。优质多线 BGP 通常同时对教育网、移动与联通做了互联优化，能减少校园网出口绕路。' },
      { q: 'BGP 路由收敛切换时游戏会掉线吗？', a: '若上游故障触发 BGP 重新收敛，切换过程通常持续数秒至数十秒，对实时 UDP 游戏可能造成一次瞬时卡顿或重连，但远胜于单线彻底断网。' },
    ],
    dataNote: '本页为 BGP 协议技术科普，具体商家的 BGP 接入质量须以实测路由为准。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'cn2',
    seoTitle: 'CN2 线路技术专题：163 骨干网、CN2 GT 与 CN2 GIA 的路由跳点与拥堵差异',
    seoDescription: '精准辨别中国电信 163（AS4134）、CN2 GT（半程 59.43）与 CN2 GIA（全程 59.43）的跳点特征、成本差异以及对联通/移动玩家的真实表现。',
    h1: 'CN2 线路技术专题（163 / CN2 GT / CN2 GIA 鉴别）',
    topicType: '运营商线路科普型',
    primaryKeyword: 'CN2 线路',
    longTailKeywords: ['CN2 GT 与 GIA 区别', '59.43 路由跳点', 'CN2 玩游戏怎么样'],
    searchIntent: '分辨真假 CN2 线路并评估其游戏适用性',
    keywordBoundary: '本页聚焦中国电信 CN2（AS4809）骨干网体系；二层跨国以太网专线见 /network-tech/iepl/，三网公网对比见 /network-tech/direct/。',
    directAnswer: 'CN2 是中国电信下一代承载网（AS4809），特点是路由节点出现 `59.43.*.*` 跳点且优先保障政企级流量。其中只有“双向 CN2 GIA”能在晚高峰全程避开拥挤的 163 民用骨干网（`202.97.*.*`）；而“CN2 GT”在省际和国际出口段仍混走 163，晚高峰拥堵改善极其有限。',
    sections: [
      {
        id: 'cn2-comparison',
        heading: '一、163 / CN2 GT / CN2 GIA 三代电信国际链路核心对比',
        paragraphs: ['通过路由追踪（Traceroute）中的特征 IP 段，玩家可以轻松拆穿“拿 GT 当 GIA 卖”的宣传话术：'],
        table: {
          headers: ['线路级别', '路由特征 IP', '晚高峰拥堵特征', '典型适用场景'],
          rows: [
            ['普通 163（AS4134）', '全程 202.97.*.*', '晚 20:00–23:00 跨国出口极易高丢包、高抖动', '普通网页浏览、对延迟不敏感的大流量下载'],
            ['CN2 GT（Global Transit）', '国内段 202.97，出海前转 59.43', '因国内及出口段共用 163 通道，晚高峰仍会明显波动', '中端建站与轻度跨境，竞技游戏性价比一般'],
            ['CN2 GIA（Global Internet Access）', '省级接入即进入全程 59.43.*.*', '独立高优先级承载网，晚高峰丢包与抖动控制优秀', '电信玩家直连港/日/美西高质量低抖动通信'],
          ],
        },
      },
      {
        id: 'cn2-caveats',
        heading: '二、电信以外的玩家用 CN2 GIA 效果如何？',
        paragraphs: [
          'CN2 GIA 是中国电信体系的高级路由，对电信宽带体验提升最直接；如果联通或移动玩家使用走 CN2 GIA 的节点，需要看机房是否提供了优质的去回程直连（例如去程走联通 4837/9929 或移动 CMI，回程走各自优化路由），否则一旦发生跨网转接电信，延迟和抖动反而可能不如联通自家的 AS9929 或直连优质专线。',
          '同时切记：即使宣传“CN2 GIA”，仍属于公网三层 IP 路由（经过常规国际出口审查与互联拥堵波动），且单 Mbps 采购成本高昂，低价超售的所谓“无限流量 CN2”往往名不副实。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'CN2 与普通国际线路详细对比', href: '/network-tech/cn2-vs-standard-international/', note: '进一步解析 AS4134 与 AS4809 的网络分层。' },
      { title: 'Traceroute 路由追踪专题', href: '/diagnostics/traceroute/', note: '实操查看你的线路是否真走了 59.43 跳点。' },
      { title: '专线是否一定能降低游戏延迟？', href: '/network-tech/does-leased-line-lower-ping/', note: '理解路由标签与实际游戏手感的边界。' },
    ],
    backlogTopics: [
      { title: '中国联通 AS9929（CUII）与电信 CN2 GIA 游戏路由实测口径对比', keyword: 'AS9929 对比 CN2 GIA', intent: '线路对比', priority: 'P1' },
      { title: '中国移动 CMIN2 高端路由发展现状与跨国联机观察', keyword: 'CMIN2 游戏线路', intent: '线路科普', priority: 'P2' },
    ],
    faq: [
      { q: '为什么路由里看到了 59.43 跳点，晚高峰还是卡？', a: '两个常见原因：一是去程走了 59.43 但回程绕回了普通 163（单程 CN2）；二是你买到的是半程 CN2 GT，或者节点本身严重超售导致服务器端口打满。' },
      { q: 'CN2 GIA 和 IEPL 专线谁玩游戏更好？', a: '无超售前提下，IEPL 属于二层内网专线点对点传输，抗跨境公网波动能力更强；CN2 GIA 胜在端到端三层直连简洁。但两者都怕服务商带宽超售，最终仍看实测 P95 与丢包。' },
      { q: '游戏加速器用的都是 CN2 GIA 吗？', a: '不是。主流专业游戏加速器多采用多地 BGP 接入 + 运营商合作游戏专线/IEPL 混合调度，并非单一依赖 CN2。' },
    ],
    dataNote: '路由特征以国内三大运营商公开 AS 架构为准，商家自称 CN2 均按 Vendor Data 标注。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'iepl',
    seoTitle: 'IEPL 专线技术专题：二层以太网点对点原理、成本结构与游戏适用边界',
    seoDescription: '深入解读 IEPL 国际以太网专线的工作机制：为什么它能避开公网跨境拥堵，为何“标称 IEPL”不等于游戏一定稳，以及超售与 UDP 转发风险。',
    h1: 'IEPL 专线技术专题（国际以太网专线解析）',
    topicType: '专线架构科普型',
    primaryKeyword: 'IEPL 专线',
    longTailKeywords: ['IEPL 专线是什么', 'IEPL 玩游戏稳吗', '深港 IEPL 延迟'],
    searchIntent: '理解 IEPL 专线技术本质并理性看待商家宣传',
    keywordBoundary: '本页聚焦 IEPL 二层以太网专线架构与商业边界；传统电路级专线对比见 /network-tech/iplc/，品牌线路汇总见 /network-services/routes/。',
    directAnswer: 'IEPL（International Ethernet Private Line，国际以太网专线）是基于 MPLS/以太网传输网的端到端二层点对点跨境专线（如深圳↔香港、上海↔东京）。IEPL 专线不经过拥挤的民用公网国际出口，物理路径短、晚高峰抗波动能力强；但专线采购成本极高，若服务商带宽超售、复用公共入口或限制 UDP 转发，实际游戏体验仍会翻车。',
    sections: [
      {
        id: 'iepl-mechanism',
        heading: '一、IEPL 的核心架构优势是什么？',
        paragraphs: [
          '普通公网跨境数据需要经过漫长的三层路由选路、出口排队与复杂过滤，晚高峰丢包难以控制。IEPL 相当于在境内入口机房（如深圳/广州/上海）与境外落地机房（如香港/日本）之间拉了一条逻辑隔离的二层以太网直通隧道：',
        ],
        bullets: [
          '最短物理跳数：例如广深至香港走陆缆直连，跨海段跳过多层公网路由转发，物理延迟紧贴光速下限；',
          '独立带宽保障：运营商对专线提供严格 SLA，晚高峰不受民用宽带公网出口大面积拥堵的直接牵连；',
          '灵活以太网封装：相比传统 IPLC 更容易在 100M/1G/10G 档位弹性扩容，成为当前跨境网络与游戏加速行业最常用的专线形态。',
        ],
      },
      {
        id: 'iepl-reality-check',
        heading: '二、为什么不能把“商家标称 IEPL”直接等同于“游戏加速器效果”？',
        paragraphs: ['在评测跨境网络服务（机场）时，本站始终坚持严格区分“专线名词”与“游戏实测结果”：'],
        table: {
          headers: ['潜在瓶颈环节', '实际发生的问题', '对游戏联机的后果'],
          rows: [
            ['国内入口段', '虽然跨境段是 IEPL，但国内入口选了廉价单线或遭受频繁攻击', '玩家连国内入口就先丢包，再好的跨境专线也救不了'],
            ['带宽超售倍率', '100Mbps 专线卖给数千名高峰看 4K 视频的用户', '晚 9 点队列瞬间塞爆，游戏 UDP 延迟剧烈抖动'],
            ['落地段与 UDP 策略', '香港落地后再绕路去日美服，或节点禁用了 FullCone UDP', '游戏语音掉线、主机 NAT 变严格、跨区延迟依然高'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'IEPL 与 IPLC 的核心技术差异', href: '/network-tech/iepl-vs-iplc-differences/', note: '从 OSI 层级与扩容成本对比两类专线。' },
      { title: '专线是否一定能够降低游戏延迟？', href: '/network-tech/does-leased-line-lower-ping/', note: '结合物理光速与入口质量打破营销滤镜。' },
      { title: '光速云品牌档案（标称 IEPL 案例观察）', href: '/network-services/guangsuyun/', note: '查看真实跨境服务资料与游戏 Not Tested 边界标注。' },
    ],
    backlogTopics: [
      { title: '广港、沪日、京韩三大跨境专线走廊的典型物理延迟下限参考', keyword: '深港 沪日 专线延迟', intent: '物理基线', priority: 'P1' },
      { title: '真专线与“国内中转+普通隧道”的外观区别与排查思路', keyword: '真假 IEPL 鉴别', intent: '避坑科普', priority: 'P1' },
    ],
    faq: [
      { q: '为什么 9.9 元/月的低价套餐也敢宣传“全节点 IEPL 专线”？', a: '正规跨境专线每 Mbps 月租成本高昂。极低价套餐若标称全线 IEPL，通常要么是高倍率共享超售、要么仅极少数限流节点走专线、要么存在宣传夸大（Vendor Data 需审慎核验）。' },
      { q: 'IEPL 专线是不是绝对不会中断？', a: '不是。入口机房被 DDoS 攻击、运营商合规核查或海底/陆地光缆物理割接均可能引发临时中断，因此可靠服务通常会准备多地冗余入口。' },
      { q: '打美服或欧服游戏，用深港 IEPL 还有用吗？', a: '有一定帮助（能绕开国内公网出口拥堵到达香港国际枢纽），但香港至美欧仍需走长距离海底光缆，物理延迟下限无法跨越。' },
    ],
    dataNote: '所有标注 IEPL 的跨境服务档案均注明 Vendor Data，未经受控实测不直接背书游戏效果。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'iplc',
    seoTitle: 'IPLC 专线技术专题：国际专线电路架构、与 IEPL 区别及游戏场景现状',
    seoDescription: '科普 IPLC 国际专线电路的技术来源、物理层隔离特性、与 IEPL 在灵活性与成本上的核心区别，解析当前民用市场中的 IPLC 概念现状。',
    h1: 'IPLC 专线技术专题（国际专线电路解析）',
    topicType: '专线架构科普型',
    primaryKeyword: 'IPLC 专线',
    longTailKeywords: ['IPLC 是什么线路', 'IPLC 和 IEPL 区别', 'IPLC 专线价格'],
    searchIntent: '厘清 IPLC 专线原理及其与 IEPL 的异同',
    keywordBoundary: '本页聚焦 IPLC 传统电路级专线概念与演进；以太网形态见 /network-tech/iepl/，中转隧道见 /network-tech/relay/。',
    directAnswer: 'IPLC（International Private Leased Circuit，国际专线电路）是传统的物理/时分复用（SDH/OTN）端到端专线，提供极高隔离度与恒定低抖动，主要服务于跨国金融交易与大型企业分支互联。在民用游戏加速与跨境网络语境中，由于标准 IPLC 价格昂贵且扩容不灵活，如今绝大多数产品实际底层已演进为更灵活的 IEPL，很多商家只是沿用了“IPLC”这一通俗叫法。',
    sections: [
      {
        id: 'iplc-vs-iepl',
        heading: '一、IPLC 与 IEPL 的核心工程差异',
        paragraphs: ['两者都属于点对点跨境内网传输，但在底层承载与运维成本上有清晰界限：'],
        table: {
          headers: ['技术维度', 'IPLC（国际专线电路）', 'IEPL（国际以太网专线）'],
          rows: [
            ['OSI 承载层级', '物理层 / 传统电路（Layer 1）', '数据链路层以太网（Layer 2）'],
            ['带宽隔离度', '物理硬隔离，几乎无邻道干扰', '逻辑 VLAN/MPLS 隔离，具备运营商级 SLA'],
            ['扩容灵活性', '按固定电路颗粒开通，周期长、门槛高', '以太网口按需弹性升降配，运维便捷'],
            ['民用市场现状', '极少真实纯物理独享，多作泛称使用', '目前高端游戏加速与跨境专线的主流实际载体'],
          ],
        },
      },
      {
        id: 'iplc-for-gamers',
        heading: '二、普通玩家需要为了“IPLC”标签支付高溢价吗？',
        paragraphs: [
          '对绝大多数个人玩家而言，没有必要为纸面上的“IPLC”三个字母盲目追高。你真正在意的是：晚 20:00–23:00 连续对局一小时的 P95 延迟是否贴近物理下限、丢包是否为 0%、国内入口是否多线容灾。只要这些实测指标达标，底层是 IPLC 还是维护良好的 IEPL，人体根本无法察觉差异。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'IEPL 与 IPLC 差异深度对比', href: '/network-tech/iepl-vs-iplc-differences/', note: '展开阅读完整技术细节与选型建议。' },
      { title: 'IEPL 专线技术专题', href: '/network-tech/iepl/', note: '了解当前主流以太网专线的成本与超售风险。' },
      { title: '游戏网络测试方法论', href: '/diagnostics/test-methods/', note: '用客观实验代替商家标签判断线路质量。' },
    ],
    backlogTopics: [
      { title: 'OTN 金融低延迟专线与普通商业跨国专线的物理路径差异', keyword: 'OTN 低延迟专线', intent: '硬核科普', priority: 'P2' },
    ],
    faq: [
      { q: '为什么很多商家把深港专线同时写成“IPLC/IEPL”？', a: '因为在中文网络消费市场里，两个缩写常被混用来泛指“不走普通民用公网出口的跨境专线”，用户应关注实际晚高峰表现而非纠结字面缩写。' },
      { q: 'IPLC 专线能把中国到欧洲的延迟降到 50ms 吗？', a: '绝无可能。任何专线都无法超越光纤中的光速传播规律，中欧物理往返延迟通常在 130–180ms 起步。' },
      { q: '为什么专用游戏加速器很少在官网宣传页大谈 IPLC/IEPL？', a: '因为面向大众的游戏加速器直接以“某款游戏低延迟、稳定不掉线”交付结果，底层通常由自建游戏专线、云厂商高速通道与运营商资源混合调度，不把底层链路名当核心卖点。' },
    ],
    dataNote: '本文基于电信运营商专线产品定义编写，具体商家标注归属 Vendor Data。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'relay',
    seoTitle: '网络中转技术专题：国内入口中转隧道原理、端口转发与超售拥堵排查',
    seoDescription: '解析国内中转机房如何用“优质商业宽带/专线接力”改善家宽跨境丢包，拆解单端转发、隧道加密与中转带宽超售带来的晚高峰瓶颈。',
    h1: '网络中转技术专题（中转隧道与接力架构）',
    topicType: '网络架构科普型',
    primaryKeyword: '网络中转原理',
    longTailKeywords: ['国内中转线路是什么', '中转和直连的区别', '中转节点晚高峰卡顿'],
    searchIntent: '理解中转线路的工作方式及为何比直连稳却也怕超售',
    keywordBoundary: '本页聚焦国内中转节点的接力原理与瓶颈；纯公网直连见 /network-tech/direct/，点对点二层专线见 /network-tech/iepl/。',
    directAnswer: '网络中转（Relay）是在玩家与海外目标服务器之间架设一台国内商业机房服务器作为“接力站”：玩家先连延迟极低的国内机房，再由该机房凭借更优质的运营商互联或专线出口转发至海外。相比家宽直接裸连公网，中转能显著压低跨境丢包；但如果中转机房带宽超售或入口遭攻击，晚高峰同样会出现大面积卡顿。',
    sections: [
      {
        id: 'relay-flow',
        heading: '一、中转架构如何改善跨境网络体验？',
        paragraphs: [
          '普通家庭宽带在晚高峰的国际出口优先级很低，数据包还没出省或刚到出海口就遭遇随机丢弃。中转架构把长链路切成“国内短距离稳定段 + 机房高优先级跨境段”两截：',
        ],
        bullets: [
          '屏蔽本地运营商差异：移动/联通/电信家宽先就近进入国内 BGP 入口，省内延迟往往仅 5–25ms；',
          '出口优先级提升：商业机房（如阿里云/腾讯云/华为云或独立 IDC 商宽/专线）的跨境互联质量通常远优于普通民用宽带；',
          '协议隐蔽与抗干扰：国内入口与海外落地之间常建立加密隧道，减少公网直连协议特征被随机限速的概率。',
        ],
      },
      {
        id: 'relay-bottlenecks',
        heading: '二、中转线路也会翻车的三种典型情形',
        paragraphs: ['中转多引入了一跳中间节点，也带来了新的运维隐患：'],
        table: {
          headers: ['故障类型', '触发机制', '玩家看到的现象'],
          rows: [
            ['国内入口超售', '低价共享中转把上千用户挤在 500M 共享端口上', '白天延迟极低，晚 20:30 一到瞬间全体跳 Ping 丢包'],
            ['跨区错误接入', '北京玩家被分流去了广州入口再回飞日本/韩国', '延迟白白多绕 40–60ms（南北倒挂）'],
            ['中转机被攻击拔线', '共享入口 IP 遭遇 DDoS 攻击触发机房黑洞清洗', '该入口下所有节点同时红灯断联'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '直连线路技术专题', href: '/network-tech/direct/', note: '对比公网直连与国内中转的适用边界。' },
      { title: 'BGP 多线入口原理', href: '/network-tech/bgp/', note: '理解优质中转入口如何实现三网就近接入。' },
      { title: '不同运营商连接海外的差异', href: '/regions/isp-overseas-routing-differences/', note: '看懂电信/联通/移动何时必须依赖中转。' },
    ],
    backlogTopics: [
      { title: '南北中转入口选错导致“北京连深圳再飞东京”的绕路实测分析', keyword: '中转入口 绕路延迟', intent: '路由优化', priority: 'P1' },
      { title: 'TCP/UDP 隧道复用与单包转发在中转游戏流量中的抖动差异', keyword: '中转 UDP 转发', intent: '进阶技术', priority: 'P2' },
    ],
    faq: [
      { q: '多经过一台国内中转服务器，延迟不会反而变高吗？', a: '如果中转机位于顺路位置（如上海玩家经上海入口飞东京），增加的转发开销不到 2ms，却能避开家宽公网绕美或 10% 丢包，最终端到端体验大幅变好；只有选错反向城市（如北京绕广州再飞韩国）才会增加延迟。' },
      { q: '为什么有些机场号称“纯中转”却比某些“专线”便宜一半？', a: '普通公网中转（用国内云服务器公网出口转发）带宽成本远低于真正租用运营商 IEPL 专线，但晚高峰抗公网出口拥堵能力也弱于真专线。' },
      { q: '游戏加速器的底层也用到了中转技术吗？', a: '是的，专业游戏加速器本质上就是针对特定游戏区服做精细化智能选路、UDP 冗余发包与多入口容灾的专用中转加速网络。' },
    ],
    dataNote: '中转质量高度依赖入口地域匹配与带宽负载，选节点时务必优先选离自己物理距离顺路的入口。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'direct',
    seoTitle: '公网直连线路专题：三网家宽直连海外表现、适用场景与局限分析',
    seoDescription: '客观评估不经过中转的公网直连线路：拆解电信 163、联通 4837、移动 CMI 在日间与晚高峰直连港/日/新/美服的真实差异。',
    h1: '直连线路技术专题（公网直连原理与三网差异）',
    topicType: '线路对比科普型',
    primaryKeyword: '公网直连线路',
    longTailKeywords: ['直连线路玩游戏', '联通 4837 直连', '直连和中转哪个好'],
    searchIntent: '判断什么情况下公网直连够用、何时必须换中转或加速器',
    keywordBoundary: '本页聚焦不经第三方中转的公网直连路由；中转接力架构见 /network-tech/relay/，海缆与绕路成因见 /network-tech/international-routing/。',
    directAnswer: '公网直连指你的宽带直接通过所属运营商国际出口访问海外节点或游戏服务器，不经过国内第三方中转机。公网直连的优势是链路简单、成本低且闲时延迟往往接近物理极限；致命短板是受限于运营商民用出口容量与互联政策，在晚高峰（尤其是电信 163）极易出现剧烈丢包、绕美或 UDP 限速。',
    sections: [
      {
        id: 'isp-direct-profile',
        heading: '一、三大运营商普通家宽公网直连特征速览',
        paragraphs: ['不同宽带运营商的国际互联策略差异极大，决定了玩家“裸连/直连”能不能打：'],
        table: {
          headers: ['运营商', '常见民用国际骨干', '直连典型优势', '直连典型短板'],
          rows: [
            ['中国电信', '163 骨干网（AS4134）', '国内互联最稳，部分高价海外优化直连表现佳', '晚高峰普通 163 出海极易拥堵丢包，很多日新服甚至绕美国'],
            ['中国联通', '169 骨干网（AS4837）', '去往日本、韩国及部分美西线路直连宽裕，晚高峰常优于普通电信', '部分东南亚与小众地区线路仍存在绕路与波动'],
            ['中国移动', 'CMI 国际出口（AS58453）', '华南连香港与新加坡亚太枢纽往往路径极短、闲时惊喜', '晚高峰局部回程波动大，部分海外小机房互联差'],
          ],
        },
      },
      {
        id: 'when-direct-works',
        heading: '二、哪些场景可以优先尝试直连？',
        paragraphs: ['并不是所有游戏和时段都需要花钱买昂贵专线：'],
        bullets: [
          '联通/移动宽带在非晚高峰直连优化良好的香港、东京或首尔大厂服务器（如自带国内优化接入点的游戏）；',
          '对瞬时丢包容忍度较高的回合制、卡牌或异步联机游戏；',
          '作为 A/B 测试的对照组基线：在购买任何加速器前，务必先直连裸打两局，确认真的存在绕路或丢包再付费。',
        ],
      },
    ],
    relatedLinks: [
      { title: '不同运营商连接海外服务器区别', href: '/regions/isp-overseas-routing-differences/', note: '结合区服实例细化三网选服建议。' },
      { title: '哪些游戏真正需要加速器？', href: '/accelerators/which-games-need-accelerator/', note: '帮你判断直连够不够用，避免花冤枉钱。' },
      { title: '网络中转技术专题', href: '/network-tech/relay/', note: '了解直连拥堵时中转如何接力补救。' },
    ],
    backlogTopics: [
      { title: '家庭宽带办理国际精品网/游戏宽带叠加包的真实路由变化核查', keyword: '电信游戏宽带 精品网', intent: '宽带对比', priority: 'P1' },
    ],
    faq: [
      { q: '为什么有些直连节点白天延迟比中转还低 5ms，晚上就彻底连不上？', a: '白天民用出口空载，直连少了一跳中转自然更短；一到晚 20:00 民用出口带宽打满，直连无优先级保护就会瞬间丢包甚至阻断。' },
      { q: '直连线路玩外服游戏会被封号吗？', a: '正常裸连海外游戏服务器不会因为“直连”本身触发封号（前提是该游戏允许当前地区连接）；反而是使用多人共享的劣质污染代理 IP 更容易触发风控。' },
      { q: '如何判断自己裸连到底走没走绕路？', a: '使用 `tracert` 或 `NextTrace` 追踪游戏服务器 IP，若去日本/新加坡却在中间跳点看到洛杉矶/圣何塞（Los Angeles / San Jose）或 150ms+ 跳变，即为典型绕美。' },
    ],
    dataNote: '三大运营商国际路由随地区与时段动态调整，具体以本机实测追踪结果为准。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'international-routing',
    seoTitle: '国际网络路由专题：海底光缆、IXP 交换中心、Tier-1 转接与跨洲绕路成因',
    seoDescription: '图解游戏数据包跨国旅行的真实路径：认识海底光缆物理延迟下限、Tier-1 运营商商业结算与为何“中国连日本偶尔绕去美国”的真相。',
    h1: '国际网络路由专题（海缆、互联与绕路成因）',
    topicType: '底层网络科普型',
    primaryKeyword: '国际网络路由',
    longTailKeywords: ['游戏路由绕美原因', '海底光缆延迟计算', 'IXP 交换中心'],
    searchIntent: '彻底理解跨境游戏延迟的物理边界与商业绕路原因',
    keywordBoundary: '本页聚焦全球互联网骨干架构、海缆与商业互联；单个工具操作见 /diagnostics/traceroute/，具体区服选区见 /regions/。',
    directAnswer: '数据包在光纤中的传播速度约为真空光速的 2/3（约 20 万公里/秒），这决定了任何跨国联机都存在不可突破的物理延迟下限。而玩家频繁遇到的“明明离得很近延迟却高达 200ms”，核心原因通常是运营商之间的商业结算（Peering/Transit）策略没有直连，迫使流量借道美国西海岸等第三方 Tier-1 枢纽再折返。',
    sections: [
      {
        id: 'routing-anatomy',
        heading: '一、决定跨境游戏 Ping 的三道底层关卡',
        paragraphs: ['一条跨境路由的实际 RTT = 物理光纤传播耗时 + 每一跳路由转发排队耗时 + 绕路里程代价：'],
        bullets: [
          '海底光缆布局：亚太核心海缆（如 APG、NCP、FASTER 等）主要集中在青岛、上海、汕头、香港、东京与新加坡登陆，断缆维修期间局部绕行会导致全网延迟集体抬升；',
          'Tier-1 商业转接（Transit）：当两个运营商未在本地签免费对等互联（Peering）时，流量可能被交给 NTT、Cogent、Telia、PCCW 等国际转接商，按最低成本而非最短地理路径送达；',
          'IXP 互联网交换中心：如 HKIX（香港）、BBIX/JPNAP（日本）、SGIX（新加坡），接入大型 IXP 的游戏机房与加速节点能以极低跳数实现高速互联。',
        ],
      },
      {
        id: 'distance-baseline',
        heading: '二、物理距离与理论最低 RTT 参考表（打破营销神话）',
        paragraphs: ['了解大致物理底线，就能一眼识破所有违背物理规律的虚假延迟宣传：'],
        table: {
          headers: ['典型起止方向', '大致光缆往返里程', '理想优化直达参考区间', '发生跨洲绕路后的常见表现'],
          rows: [
            ['华南 ↔ 香港', '极短（陆缆直连）', '10 – 35 ms', '若绕道新加坡或日本可达 70–120 ms'],
            ['华东 ↔ 东京', '约 1,800–2,200 km 单程', '30 – 55 ms', '若经美西 NTT/PCCW 绕行直接飙至 160–220 ms'],
            ['华南 ↔ 新加坡', '约 2,600–3,200 km 单程', '40 – 75 ms', '绕日本或欧美后常突破 130–240 ms'],
            ['大陆 ↔ 美西（洛杉矶）', '约 10,500–12,000 km 单程', '130 – 170 ms', '绕欧洲或拥堵时常升至 220–300 ms+'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '游戏网络路由如何影响 Ping 值', href: '/network-tech/how-routing-affects-ping/', note: '结合实例分析跳数与物理路径的关系。' },
      { title: '海外游戏服务器路由分析', href: '/regions/overseas-server-route-analysis/', note: '覆盖港/日/韩/新/美/欧六大区服。' },
      { title: '国内连日服延迟高怎么办', href: '/regions/china-to-japan-high-ping/', note: '剖析最典型的日服绕美案例。' },
    ],
    backlogTopics: [
      { title: '亚太海底光缆中断维护期间的游戏备选区服应急切换策略', keyword: '海缆中断 游戏延迟高', intent: '突发应对', priority: 'P2' },
    ],
    faq: [
      { q: '是不是路由跳数（Hops）越少，游戏延迟就一定越低？', a: '不一定。跳数少但跨洋绕远路依然高延迟；反之多 2–3 个同城高性能路由器转发耗时往往不到 1ms，地理路径顺直与链路无拥堵远比单纯跳数重要。' },
      { q: '为什么有时候去程直连东京，回程却绕了美国？', a: '互联网路由是单向自治决策（Asymmetric Routing），国内运营商管去程、海外机房的上游管回程，任何一侧为省钱走廉价 Transit 都会拖垮整个 RTT。' },
      { q: '海底光缆真的会被渔船拖断影响我打游戏吗？', a: '确实会。亚太浅海区域偶发海缆受损，运营商被迫把流量临时切往备用海缆，会导致连续数周出现晚高峰高延迟，直到海缆船修复完成。' },
    ],
    dataNote: '理论延迟区间基于光纤折射率物理传播估算，具体数值受起始城市与机房位置影响。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'dns',
    seoTitle: 'DNS 技术原理专题：递归解析、EDNS Client Subnet、DoH/DoT 与游戏调度关系',
    seoDescription: '从底层讲透 DNS 解析链路：递归查询缓存、ECS 就近调度、DoH/DoT 加密传输对游戏登录、CDN 补丁下载与联机的真实影响。',
    h1: 'DNS 技术原理专题（解析机制与 CDN 调度）',
    topicType: '网络协议科普型',
    primaryKeyword: 'DNS 优化原理',
    longTailKeywords: ['EDNS Client Subnet 原理', 'DoH DoT 游戏影响', 'DNS 劫持与污染'],
    searchIntent: '系统理解 DNS 协议原理与加密 DNS 的利弊',
    keywordBoundary: '本页聚焦 DNS 协议与 CDN 调度底层原理；故障诊断命令见 /diagnostics/dns-check/，各设备修改教程见 /guides/dns-configuration/。',
    directAnswer: 'DNS 的职责是在建立连接前完成“域名 → IP”映射。对游戏体验影响最大的机制是 EDNS Client Subnet（ECS）：权威 DNS 通过你上报的网段前缀判断你的地理位置与运营商，从而把你分配给最近的补丁 CDN 或就近匹配入口。盲目启用不支持国内 ECS 的海外加密 DNS，反而会破坏就近调度。',
    sections: [
      {
        id: 'dns-mechanics',
        heading: '一、现代 DNS 影响游戏体验的三个核心机制',
        paragraphs: ['理解下面三个机制，就能彻底摆脱盲目复制“神秘 DNS 列表”的误区：'],
        bullets: [
          '本地缓存与 TTL：域名一旦解析成功会被缓存在系统与路由器中直到 TTL 过期，对局中每秒几十个 UDP 状态包完全不再查询 DNS；',
          'EDNS Client Subnet（ECS）：阿里 DNS（223.5.5.5）、腾讯 DNSPod（119.29.29.29）与运营商本地 DNS 能准确携带你的国内网段，让 Steam/主机 CDN 精准下发本省高速节点；',
          'DoH（DNS over HTTPS）与 DoT（DNS over TLS）：把明文 UDP 53 端口的域名查询加密传输，能有效防止明文 DNS 劫持，但若指向海外节点会额外引入跨境握手延迟。',
        ],
      },
      {
        id: 'dns-types',
        heading: '二、三类常见 DNS 方案特点对比',
        paragraphs: ['不同使用目标应匹配不同类型的解析服务器：'],
        table: {
          headers: ['DNS 类型', '代表示例', '优势', '游戏场景注意事项'],
          rows: [
            ['运营商默认 DNS', '宽带自动下发地址', '本省 CDN 调度通常最精准、解析耗时最低', '个别地区偶发解析超时或广告劫持'],
            ['国内大厂公共 DNS', '223.5.5.5 / 119.29.29.29', '高可用、支持国内 ECS、支持 DoH/DoT', '适合作为运营商 DNS 异常时的首选替代'],
            ['海外加密公共 DNS', '1.1.1.1 / 8.8.8.8', '适合配合代理分流解决境外域名污染', '切勿直接设为家用路由器全局直连主 DNS'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'DNS 是否能够降低游戏延迟？', href: '/network-tech/does-dns-reduce-ping/', note: '用实操结论划清 DNS 能力边界。' },
      { title: 'DNS 诊断专题', href: '/diagnostics/dns-check/', note: '学习使用 nslookup 排查调度偏移。' },
      { title: 'DNS 配置教程', href: '/guides/dns-configuration/', note: 'Windows、主机与路由器的标准改法。' },
    ],
    backlogTopics: [
      { title: '软路由 SmartDNS / MosDNS 国内外分流解析架构科普', keyword: 'SmartDNS 国内外分流', intent: '软路由进阶', priority: 'P2' },
    ],
    faq: [
      { q: '为什么开启代理客户端后，国内游戏下载变慢了？', a: '很多代理配置未把国内游戏 CDN 域名加入直连分流表，导致 DNS 解析走了海外节点，CDN 误以为你在海外而分配了绕远路的下载服务器。' },
      { q: '主机（PS5/Switch）改 DNS 能解决 eShop/PSN 下载慢吗？', a: '部分时候有效，因为能引导主机避开异常或限速的旧 CDN 节点；但如果运营商国际出口本身拥堵，单靠改 DNS 提升有限。' },
      { q: '需要把主备 DNS 设为“一个国内 + 一个海外”吗？', a: '不推荐混搭！系统在主 DNS 偶发超时的瞬间会切去备用 DNS，混搭极易造成解析结果来回漂移与 CDN 节点错乱。' },
    ],
    dataNote: '公共 DNS IP 与 DoH/DoT 支持情况基于各服务商公开技术文档。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'ipv4-ipv6',
    seoTitle: 'IPv4 与 IPv6 技术专题：双栈回退延迟、CGNAT 影响与联机游戏支持现状',
    seoDescription: '解析家庭宽带 IPv4 CGNAT 与原生 IPv6 双栈对游戏联机的影响：何时开启 IPv6 能改善 P2P 直连，何时应排查 IPv6 绕路与双栈回退超时。',
    h1: 'IPv4 / IPv6 技术专题（双栈联机与 CGNAT 现状）',
    topicType: '网络协议科普型',
    primaryKeyword: 'IPv4 与 IPv6',
    longTailKeywords: ['IPv6 对游戏有影响吗', '关闭 IPv6 降延迟', 'CGNAT 双栈游戏'],
    searchIntent: '搞清玩游戏到底该开还是关 IPv6',
    keywordBoundary: '本页聚焦 IPv4/IPv6 双栈机制、地址紧缺与回退问题；NAT 转换与端口映射见 /network-tech/nat-qos/。',
    directAnswer: '目前绝大多数网游与专用游戏加速器仍以 IPv4 为主协议，而国内家庭宽带普遍已默认开启 IPv4（大多为运营商级 CGNAT 内网）+ 原生 IPv6 双栈。IPv6 本身不是洪水猛兽，但在部分支持双栈的平台或代理分流未正确配置时，如果海外 IPv6 路由绕远路或代理未接管 IPv6 流量，会导致“IPv6 泄露”或连接先尝试 IPv6 超时再回退 IPv4 的卡顿现象。',
    sections: [
      {
        id: 'dual-stack-issues',
        heading: '一、IPv4 与 IPv6 在游戏联机中的真实利弊',
        paragraphs: ['不要盲从“玩游戏必须关掉 IPv6”或“开了 IPv6 延迟减半”的极端说法，应按场景客观判断：'],
        table: {
          headers: ['观察维度', 'IPv4（主流现状）', 'IPv6（双栈补充）'],
          rows: [
            ['游戏与加速器兼容性', '几乎 100% 完美支持，加速节点调度最成熟', '部分老游戏、反作弊与游戏加速器仍仅接管 IPv4'],
            ['公网地址与 P2P 互联', '家宽大多陷入 CGNAT，P2P 易变 NAT 严格', '几乎每台终端自带公网 IPv6，双端均支持时可免 NAT 直连'],
            ['跨境路由质量', '经过数十年商业优化，主流线路完备', '部分地区海外 IPv6 出口路径反而比 IPv4 绕路'],
          ],
        },
      },
      {
        id: 'ipv6-troubleshoot',
        heading: '二、遇到这三种症状时，建议临时测试禁用 IPv6 对比',
        paragraphs: ['如果日常无异常保持双栈即可；唯独出现以下迹象时，可短时在网卡取消勾选 IPv6 做 A/B 对照：'],
        bullets: [
          '游戏登录器每次启动都要白屏或转圈 10–20 秒才突然进界面（典型 Happy Eyeballs 双栈回退超时）；',
          '开启游戏加速器或代理客户端后，发现某个支持双栈的联机服务依然直连高延迟（IPv6 流量未进隧道发生泄露）；',
          '路由追踪显示同域名 IPv6 延迟远高于 IPv4（例如 IPv6 绕欧而 IPv4 直连亚太）。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'NAT 与 QoS 技术专题', href: '/network-tech/nat-qos/', note: '深入了解 IPv4 CGNAT 如何限制主机与 P2P 联机。' },
      { title: 'Xbox 与 Teredo 隧道专题', href: '/platforms/xbox/', note: '理解 Xbox 如何在 IPv4 NAT 环境下借助 IPv6/Teredo 穿透。' },
      { title: '游戏登录超时故障排查', href: '/troubleshooting/login-failed/', note: '排查双栈超时引起的登录器转圈。' },
    ],
    backlogTopics: [
      { title: '代理客户端 TUN 模式开启 IPv6 接管与防泄露配置注意事项', keyword: '代理 IPv6 泄露排查', intent: '客户端进阶', priority: 'P2' },
    ],
    faq: [
      { q: '为什么很多人说关了路由器 IPv6，打游戏就不卡了？', a: '往往是因为他们所在地区运营商的海外 IPv6 路由绕路，或者开启的代理/加速器只接管了 IPv4 导致双栈应用频繁超时回退；关闭后强制走已优化的 IPv4 路径便恢复顺畅。' },
      { q: '有了原生公网 IPv6，还需要向运营商申请公网 IPv4 吗？', a: '如果你玩的 P2P 主机游戏（如 Switch/PS5 大多数传统联机）仍基于 IPv4 建房，公网 IPv6 帮不上忙，仍需公网 IPv4 或优质加速节点改善 NAT。' },
      { q: '测试完关闭 IPv6 没改善需要重新打开吗？', a: '建议重新打开以保持现代互联网标准兼容（如 BT、部分国内高速直连与内网访问）。' },
    ],
    dataNote: '基于当前主流联机游戏协议栈与国内三大运营商双栈部署现状整理。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'network-tech',
    slug: 'nat-qos',
    seoTitle: 'NAT 与 QoS 技术专题：FullCone NAT、对称型 NAT、UPnP 与 SQM/CAKE 队列解析',
    seoDescription: '系统讲透决定主机与 P2P 联机的四大 NAT 类型、光猫双层 NAT 成因，以及真正能消除游戏排队延迟的 SQM/CAKE 主动队列管理技术。',
    h1: 'NAT 与 QoS 技术专题（联机穿透与队列调度）',
    topicType: '核心网络机制型',
    primaryKeyword: 'NAT 类型',
    longTailKeywords: ['FullCone NAT 是什么', 'SQM CAKE 游戏降抖动', '双层 NAT 怎么解决'],
    searchIntent: '掌握改善 NAT 类型与配置有效 QoS 的底层原理',
    keywordBoundary: '本页聚焦 NAT 映射模型与 QoS/SQM 队列技术原理；主机实操步骤见 /guides/console-setup/，NAT 故障修复见 /troubleshooting/nat-error/。',
    directAnswer: 'NAT 类型决定了其他玩家能否主动与你建立 P2P 联机：开放/FullCone NAT（主机 NAT A / Type 1–2）匹配最顺畅，而对称型 NAT（NAT D / 严格）经常导致无法加入好友房间或语音断联。QoS 方面，传统按优先级粗暴限速收效有限，真正能根治多设备抢网跳 Ping 的现代队列算法是 SQM（CAKE / fq_codel）。',
    sections: [
      {
        id: 'nat-types-table',
        heading: '一、四大 RFC NAT 类型与三大主机分级对照表',
        paragraphs: ['不同游戏主机称呼不同，但底层均对应经典 NAT 映射严格程度：'],
        table: {
          headers: ['RFC NAT 类型', 'Switch 显示', 'PS5 / Xbox 显示', 'P2P 联机与语音表现'],
          rows: [
            ['公网直连（无 NAT）', 'NAT A', 'PS Type 1 / Xbox 开放', '最佳，可与任意玩家互连（光猫桥接+公网 IP）'],
            ['FullCone（完全锥型）', 'NAT A / B', 'PS Type 2 / Xbox 开放或中等', '优秀，主流家庭路由+UPnP 即可达成稳定组队'],
            ['Restricted / Port Restricted', 'NAT B / C', 'PS Type 2 / Xbox 中等', '常规可玩，偶发与严格 NAT 好友无法互进房间'],
            ['Symmetric（对称型 NAT）', 'NAT D / F', 'PS Type 3 / Xbox 严格', '极差，极易匹配超时、无法建房与派对语音静音'],
          ],
        },
      },
      {
        id: 'qos-sqm-diff',
        heading: '二、为什么普通路由器“游戏加速 QoS”效果一般，而 SQM 有效？',
        paragraphs: [
          '许多廉价路由器标榜“一键游戏优先 QoS”，却没有对家庭宽带上行做总速率整形（Traffic Shaping），数据包到了光猫缓冲区依然堆成山。现代开源路由系统（如 OpenWrt）搭载的 SQM（Smart Queue Management，尤其是 CAKE 算法）会主动把上下行上限收敛在实测带宽的 85%–90%，把队列控制权夺回自家路由器，再通过公平队列确保游戏微流量小包永远零排队优先发出。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'NAT 类型对主机游戏的影响深度解读', href: '/network-tech/nat-type-console-gaming/', note: '结合 PS5、Xbox、Switch 实例拆解。' },
      { title: 'NAT 异常故障排查手册', href: '/troubleshooting/nat-error/', note: '一步步消除光猫路由双层 NAT。' },
      { title: '带宽与缓冲膨胀（Bufferbloat）专题', href: '/diagnostics/bandwidth/', note: '理解为何 SQM 能拯救合租抢网。' },
    ],
    backlogTopics: [
      { title: 'OpenWrt 配置 SQM CAKE 详细参数与光猫桥接配合教程', keyword: 'OpenWrt SQM CAKE 设置', intent: '软路由教程', priority: 'P1' },
      { title: 'STUN / TURN 中继穿透在现代联机游戏语音中的工作流程', keyword: 'STUN TURN 游戏联机', intent: '协议科普', priority: 'P2' },
    ],
    faq: [
      { q: '运营商不给公网 IPv4（处于 CGNAT），我在家里开 UPnP 或 DMZ 还有用吗？', a: '在单层路由下开启 UPnP 能帮你从“双层路由 NAT D”改善到“单层 NAT B”，日常匹配大多够用；但若运营商 CGNAT 出口本身是对称型映射，家庭端怎么折腾都无法变 NAT A，此时只能靠带 FullCone UDP 的游戏加速器中转。' },
      { q: '同时开启 UPnP、DMZ 和手动端口转发会不会冲突？', a: '会！对同一台主机只选一种方案（推荐优先用规范的 UPnP 或单设备 DMZ），重复规则容易导致映射失效。' },
      { q: '开启 SQM 需要很贵的软路由吗？', a: '百兆至 300M 宽带，普通 ARM 千兆路由器刷 OpenWrt 即可流畅跑 CAKE；如果是千兆对称满速整形，建议使用 x86（如 N100）或高性能 ARM 软路由。' },
    ],
    dataNote: '主机 NAT 显示定义参照索尼、微软与任天堂官方联机支持说明。',
    updatedAt: '2026-11-29',
  },
];
