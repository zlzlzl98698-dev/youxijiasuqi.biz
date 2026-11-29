import brandsData from './brands.json';

export interface BrandComparisonPage {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  primaryKeyword: string;
  brandSlugs: string[];
  directAnswer: string;
  comparisonRows: { metric: string; left: string; right: string }[];
  leftHeader: string;
  rightHeader: string;
  pricingAnalysis: string[];
  routeAndClientAnalysis: string[];
  scenarioMatrix: { scenario: string; winner: string; reason: string }[];
  limitations: string[];
  faq: { q: string; a: string }[];
  updatedAt: string;
}

export const BRAND_COMPARISONS: BrandComparisonPage[] = [
  {
    slug: 'guangsuyun-vs-feimao',
    title: '光速云 vs 飞猫云深度对比：双模式通用订阅与纯专属客户端怎么选？',
    seoTitle: '光速云 vs 飞猫云哪个好？2026 套餐、客户端开放度、实测证据与适用人群对比',
    seoDescription: '同口径对比光速云与飞猫云：从自研+第三方双开放 vs 纯专属客户端、7 档套餐起步价、6 份跨网原图 vs 单日快照及已知资料冲突出发，给出清晰选购结论。',
    primaryKeyword: '光速云 vs 飞猫云',
    brandSlugs: ['guangsuyun', 'feimao'],
    leftHeader: '光速云（Guangsuyun）',
    rightHeader: '飞猫云（Feimao）',
    directAnswer: '两家都是资料库中信息较完整的 7 档套餐品牌，核心分水岭在于客户端生态与证据密度：**光速云**同时提供自研客户端与 Clash/Shadowrocket/OpenWrt 第三方订阅，且留存 6 份覆盖三网的实测原图，长期扩展性更强（常规月付 ¥25 起，需注意轻量版 59GB/69GB 冲突）；**飞猫云**彻底锁死官方自研客户端，免去一切订阅配置，适合完全不想学 Clash 的纯小白，但不支持软路由、Linux 与小火箭整合。',
    comparisonRows: [
      { metric: '收录套餐档位', left: '7 档（含 ¥99/年、¥25/月、¥147 永久、¥680 定制）', right: '7 档（覆盖常规月付至周期档，见商业详情页）' },
      { metric: '客户端开放度', left: '自研客户端 + 第三方通用订阅双开放', right: '仅官方自研专属客户端（不支持第三方订阅）' },
      { metric: '留存实测原图', left: '6 份（2026-08-11 + 08-19 电信/联通/移动）', right: '1 份（2026-08-11 单日批次快照）' },
      { metric: '资料冲突状态', left: '2 项公开冲突（轻量版 59/69GB、协议标注差异）', right: '0 冲突（存在 3 项待核实信息缺口）' },
      { metric: '游戏加速实测', left: 'Not Tested（不可用测速图代替游戏降 Ping）', right: 'Not Tested（且专属端不适配主机/软路由）' },
    ],
    pricingAnalysis: [
      '两家均提供 7 档结构化套餐，没有把用户逼入单一高价年卡。光速云常规月付从 ¥25/月（200GB）起步，并提供 ¥99/年轻量年折与 ¥147 一次性永久备用包（注意优惠码 AMM 对轻量版和 147 永久版不打折）；飞猫云在低价入门月付带更具试水友好度，具体实时促销价格请进入各自商业详情页核对。',
      '如果你同时考虑长期备用灾备，光速云明确提供一次性不限时方案，且支持与其他服务共用同一款第三方客户端随时切换；飞猫云若作为备用则需要单独保留其官方客户端。',
    ],
    routeAndClientAnalysis: [
      '架构差异决定了两者的长期上限：光速云兼容 Clash Verge Rev、FlClash、v2rayNG、Shadowrocket、Stash 与 OpenClash，当你日后购买 Mac、Linux、Apple TV 或 OpenWrt 软路由时，原有订阅无缝延续；飞猫云专注官方客户端封装，彻底隐藏节点参数与分流规则，对零基础用户极其友好，但遇到精细 AI 域名分流或软路由需求时完全无法施展。',
      '线路声明方面，两者均属 Vendor Data 标注，光速云额外具备 6 份跨运营商实测截图，能清楚看到香港节点对 OpenAI/Gemini 网页受限而日/新/美解锁的细粒度事实。',
    ],
    scenarioMatrix: [
      { scenario: '同时用 Windows / Mac / iPhone / 软路由多端', winner: '光速云', reason: '双模式开放 + 第三方通用订阅，多端工作流高度统一。' },
      { scenario: '零技术基础，只想登录账号一键开关', winner: '飞猫云 / 光速云自研端均可', reason: '飞猫云纯专属端最简，光速云自研端同样免配置且保留进阶退路。' },
      { scenario: '重度排查 ChatGPT/Gemini 精细分流', winner: '光速云', reason: '支持自定义规则引擎按域名指定日/新/美节点，且已有跨网解锁快照参考。' },
      { scenario: '外服高强度 FPS 竞技游戏', winner: '均非首选', reason: '两者游戏用途均为 Not Tested，竞技玩家请先测试专用游戏加速器。' },
    ],
    limitations: [
      '两家品牌均未进行同小时、同机位并发受控对比测试，因此本文不做“谁更快”的主观速率排名；',
      '光速云轻量版存在 59GB vs 69GB 原始记录冲突，飞猫云存在 3 项待核实字段，均须以官方结算页为准；',
      '所有跨境服务测速快照均不能等同于专用游戏加速器的晚高峰 UDP 表现。',
    ],
    faq: [
      { q: '纯新手怕不会配置，买光速云会不会太难？', a: '不会。光速云同样提供官方自研客户端，新手可以直接登录使用；等日后熟悉了再导出订阅接入 Clash 或小火箭，比纯封闭端多留了一条升级通道。' },
      { q: '飞猫云有没有办法抓包导出节点给小火箭用？', a: '不建议也不支持任何违背服务条款的逆向行为；若明确需要小火箭/Clash 通用订阅，直接选择原生支持的品牌最稳妥。' },
      { q: '两家哪一家更适合首月低成本试错？', a: '两家均支持单月周期验证，建议先核对各自当前最低月付价，切勿首次合作就买年付。' },
    ],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'guangsuyun-vs-ermao',
    title: '光速云 vs 二猫云套餐与架构对比：月付阶梯、客户端开放度与实测透明度',
    seoTitle: '光速云 vs 二猫云哪个好？2026 套餐梯度、客户端支持与实测证据同口径对比',
    seoDescription: '基于本站真实品牌库对比光速云（7档）与二猫云（6档）：解析套餐价格梯度、第三方通用订阅自由度、实测原图数量及不同人群选购建议。',
    primaryKeyword: '光速云 vs 二猫云',
    brandSlugs: ['guangsuyun', 'ermao'],
    leftHeader: '光速云（Guangsuyun）',
    rightHeader: '二猫云（Ermao）',
    directAnswer: '光速云（7 档套餐）与二猫云（6 档套餐）都属于资料完整度较高的中坚候选品牌。**光速云**胜在完全开放第三方通用订阅（Clash/Shadowrocket/OpenWrt）、留存 6 份跨三网实测原图以及配备 ¥147 永久流量包；**二猫云**无原始字段冲突且 6 档梯度简洁清晰，但客户端模式偏重官方专属端，更偏向主流桌面/移动常规个人用户。',
    comparisonRows: [
      { metric: '套餐体系', left: '7 档（月付/年付/永久/独享全覆盖）', right: '6 档（常规中端多梯度月付/周期结构）' },
      { metric: '客户端策略', left: '自研客户端 + 第三方订阅完整双支持', right: '以专属客户端为主（proprietary-focus）' },
      { metric: '留存实测原图', left: '6 份（含 08-19 长沙/广西/河北/珠海四地）', right: '1 份（2026-08-11 通用批次快照）' },
      { metric: '资料冲突状态', left: '2 项已公示冲突（透明双源标注）', right: '0 冲突（2 项常规待核实缺口）' },
      { metric: '游戏加速实测', left: 'Not Tested', right: 'Not Tested' },
    ],
    pricingAnalysis: [
      '在月付常规使用区间（100GB–300GB），两家均落在主流大众消费带。光速云标准版 ¥25/月 提供 200GB 且开放不限设备标注与新人优惠码 AMM，此外覆盖 ¥99/年与 ¥147 一次性永久包；二猫云的 6 档梯度覆盖轻中重度用户，且目前记录无价格或优惠码冲突。',
      '具体选档时建议直接打开本站 [统一套餐价格数据库](/pricing/database/) 按实际支付金额排序，重点核查单 100GB 折算价与同时在线设备数。',
    ],
    routeAndClientAnalysis: [
      '如果你习惯使用开源第三方客户端（Clash Verge Rev、v2rayN、Shadowrocket）或需要在家里软路由配置规则分流，光速云的双开放架构是硬性优势；如果你只用常规 Windows 和手机，二猫云偏专属端的极简流程也容易上手。',
      '证据维度上，光速云额外公开了多省三网 AI/流媒体节点级实测结果，能让你在买之前就知道香港节点需避开 ChatGPT 网页；二猫云暂缺同等细粒度的分地区解锁实测矩阵，需在首月亲自核验。',
    ],
    scenarioMatrix: [
      { scenario: '多端协同 + 需要第三方开源客户端', winner: '光速云', reason: '完整支持 Clash/v2ray/Shadowrocket/OpenWrt。' },
      { scenario: '想找低频不限时备用流量包', winner: '光速云', reason: '具备 ¥147 永久流量包记录，适合双仓灾备。' },
      { scenario: '偏好 0 资料冲突且只用主流个人设备', winner: '二猫云（建议单月测）', reason: '无历史记录矛盾，6 档结构直观简洁。' },
    ],
    limitations: [
      '两家缺乏同日同时段并发受控对照实验，速率与延迟表现需在个人宽带晚高峰亲测；',
      '光速云轻量版 59GB/69GB 冲突请以结账页实时显示为准。',
    ],
    faq: [
      { q: '光速云和二猫云谁更适合学生党轻度查资料？', a: '两者都有对应入门价位档。如果同时用电脑、平板和手机且想自己配规则省流量，优先对比光速云；若只想极简安装官方端且预算卡得紧，可将二猫云入门月付纳入单月对比。' },
      { q: '二猫云支持导入 Clash 吗？', a: '资料显示其客户端策略偏重官方专属端（proprietary-focus），下单前请务必在官网确认当前是否开放标准第三方订阅链接。' },
      { q: '两家能直接替代 UU/雷神打外服 FPS 吗？', a: '均不能直接替代，两者游戏用途均处于 Not Tested 状态。' },
    ],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'guangsuyun-vs-xingdaomeng',
    title: '光速云 vs 星岛梦深度对比：9 档细分套餐 vs 6 份跨网实测与双端兼容',
    seoTitle: '光速云 vs 星岛梦哪个好？2026 套餐层级、节点分布、客户端与实测证据横评',
    seoDescription: '同口径横评光速云与星岛梦：对比 7 档 vs 9 档套餐结构、已核实双模式客户端 vs 待核实订阅策略、6 份跨三网原图 vs 08-11 单日快照。',
    primaryKeyword: '光速云 vs 星岛梦',
    brandSlugs: ['guangsuyun', 'xingdaomeng'],
    leftHeader: '光速云（Guangsuyun）',
    rightHeader: '星岛梦（Xingdaomeng）',
    directAnswer: '星岛梦以 **9 档超细分全周期套餐**与 **0 原始资料冲突** 见长；光速云则在 **6 份跨三网实测原图** 与 **明确已核实的双客户端开放度（自研 + 第三方）** 上透明度更高。如果你依赖第三方开源客户端且重视细粒度 AI 解锁实测参考，光速云信息确定性更强；如果你想在 9 档细分价格里精准卡预算，可核实星岛梦客户端格式后做单月试错。',
    comparisonRows: [
      { metric: '套餐丰富度', left: '7 档（涵盖年折、月付、永久、独享）', right: '9 档（多周期细粒度覆盖，选择面广）' },
      { metric: '客户端核实状态', left: '已明确：自研端 + 第三方订阅双开放', right: '待核实（pending，须下单前查官网文档）' },
      { metric: '实测证据覆盖', left: '6 份跨运营商原图（电信/联通/移动）', right: '1 份（2026-08-11 批次快照）' },
      { metric: '冲突与缺口', left: '2 项公开冲突 + 2 项缺口', right: '0 冲突 + 2 项待核实缺口' },
      { metric: '游戏加速实测', left: 'Not Tested', right: 'Not Tested' },
    ],
    pricingAnalysis: [
      '星岛梦的 9 档设计为不同月流量和周期用户留出了更细的阶梯选择，适合想精准对齐月度预算的玩家；光速云虽然只有 7 档，但已经完整切分出轻量年折、标准月付、致敬斯诺克 147 永久包与高阶定制四个清晰层级。',
      '无论选择哪家，首次下单均应锁定各自最低可用月付档，把单次试错风险控制在 1 个月内。',
    ],
    routeAndClientAnalysis: [
      '两家在资料中均涉及优质跨境路由布局，但当前信息确定性有明显落差：光速云已明确列示兼容 6 款以上主流第三方客户端并提供自研客户端；星岛梦的客户端开放细则目前在资料包中标注为 pending，使用 Linux/OpenWrt/Shadowrocket 的用户务必先向官网核实再付款。',
    ],
    scenarioMatrix: [
      { scenario: '强依赖 Clash Verge Rev / 小火箭 / 软路由', winner: '光速云', reason: '第三方订阅兼容性已明确建档，零猜测成本。' },
      { scenario: '希望在更细的 9 档价目中挑选入门月付', winner: '星岛梦（核实客户端后）', reason: '档位颗粒度更细且无资料冲突。' },
      { scenario: '购前看重跨三网实测截图与 AI 解锁明细', winner: '光速云', reason: '6 份覆盖电信/联通/移动的原图透明度显著领先。' },
    ],
    limitations: [
      '星岛梦客户端模式与分地区 AI 解锁细节待补充核验；',
      '两家实测原图均为历史特定日期采集，不承诺晚高峰恒定峰值，且游戏加速均未实测。',
    ],
    faq: [
      { q: '星岛梦和光速云谁更稳？', a: '在没有同一机位、同一宽带连续 30 天并发监控之前，任何宣称“某家绝对更稳”的说法都是不负责任的；两家均有实测原图留存，建议以自家宽带晚 21:00 单月实测为准。' },
      { q: '星岛梦的 9 档套餐怎么避免挑花眼？', a: '先参考本站《100GB/300GB 流量测算指南》估算自己真实月用量，直接忽略年付高额档，只看对应流量的标准月付档即可。' },
      { q: '光速云为什么既有优势又有 Conflict 冲突标签？', a: '因为收集的原始资料越多、来源越交叉，越容易暴露出两份文档在流量数字（59GB vs 69GB）上的不一致；透明公开冲突反而是高质量审计的体现。' },
    ],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'guangsuyun-vs-yifan',
    title: '光速云 vs 一翻云深度对比：两大第三方通用订阅阵营谁更适合你？',
    seoTitle: '光速云 vs 一翻云哪个好？2026 第三方订阅生态、套餐成本与冲突条款对比',
    seoDescription: '面向坚持使用 Clash Verge Rev / v2rayN / Shadowrocket / OpenWrt 的用户，同口径对比光速云与一翻云的套餐结构、实测原图及已公示资料冲突。',
    primaryKeyword: '光速云 vs 一翻云',
    brandSlugs: ['guangsuyun', 'yifan'],
    leftHeader: '光速云（Guangsuyun）',
    rightHeader: '一翻云（Yifan）',
    directAnswer: '如果你拒绝被专属客户端绑架、坚持使用开源第三方客户端或软路由，**光速云**与**一翻云**是当前品牌库中最具代表性的两位选手。**光速云**采用“自研+第三方双开放”，拥有 6 份跨运营商实测原图与 ¥147 永久流量包；**一翻云**主打纯粹第三方通用订阅生态，收录 8 档套餐与 1 份 08-11 实测快照。两家均存在透明公示的原始记录冲突，结账前都需核实官网实时条款。',
    comparisonRows: [
      { metric: '第三方订阅兼容', left: '完整支持（且额外附带自研客户端）', right: '主打第三方通用订阅（Clash/Shadowrocket 等）' },
      { metric: '套餐档位数量', left: '7 档（含月付/年付/永久/独享）', right: '8 档（多周期与流量梯度完整）' },
      { metric: '实测原图密度', left: '6 份（电信/联通/移动多省样本）', right: '1 份（2026-08-11 批次快照）' },
      { metric: '透明冲突审计', left: '2 项冲突（轻量版流量、协议标注）', right: '1 项冲突（优惠/价格口径差异）' },
      { metric: '游戏加速实测', left: 'Not Tested', right: 'Not Tested' },
    ],
    pricingAnalysis: [
      '两家都是 7–8 档的完整梯队，适合做“主力月付 + 另一家备用”的双仓灾备组合：例如用其中一家跑常规月付主力流量，另一家按需小额备用，在单点入口维护时 1 秒内在 Clash Verge Rev 或 Shadowrocket 里无缝切线，无需换客户端。',
      '注意核对两家各自的优惠码适用边界（光速云 AMM 不打折轻量版与 147 永久版；一翻云优惠冲突请以官网结算页实算为准）。',
    ],
    routeAndClientAnalysis: [
      '对于 OpenWrt 软路由玩家与开发者而言，两家都能完美融入 Clash/Mihomo/sing-box 规则生态。光速云多出的自研客户端特别适合家里同时有不懂技术的家人（家人用官方一键端，自己用软路由/Clash 订阅）；一翻云则更加纯粹地服务熟悉订阅导入的进阶群体。',
    ],
    scenarioMatrix: [
      { scenario: '本人进阶折腾 + 家人需要一键客户端', winner: '光速云', reason: '双模式同时照顾极客与小白两类设备。' },
      { scenario: '多品牌双订阅灾备组合', winner: '两者强强互补', reason: '均支持通用订阅，可在同一款客户端内实现秒级故障切换。' },
      { scenario: '预算优先想对比 8 档细化月付', winner: '一翻云（首月同测）', reason: '8 档划分细致，适合与光速云标准月付同台晚高峰对比。' },
    ],
    limitations: [
      '两家分别存在 2 项与 1 项原始资料冲突，均已透明列示在各自商业详情页；',
      '尚无同台晚高峰并发对比测试与受控游戏加速数据。',
    ],
    faq: [
      { q: '我已经在用 Clash Verge Rev，把光速云和一翻云同时导入会冲突吗？', a: '不会冲突！Clash Verge Rev、FlClash 和 Shadowrocket 天生支持多套订阅并存，平时按需切换配置即可，互不干扰。' },
      { q: '为什么这两家都有 Conflict 冲突标记？', a: '因为两家在不同时间与渠道流传过多个版本的资料表或优惠说明，本站拒绝掩盖矛盾，统一标记 Conflict 并指引用户以官方结账页为准。' },
      { q: '哪一家对 iPhone 小火箭更友好？', a: '两者均支持标准第三方订阅导入，导入步骤完全一致，可参考本站《Shadowrocket 添加订阅完整指南》。' },
    ],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'feimao-vs-xingdaomeng',
    title: '飞猫云 vs 星岛梦对比：纯专属端零门槛新手方案 vs 9 档全周期细分选择',
    seoTitle: '飞猫云 vs 星岛梦哪个好？2026 新手易用性、套餐梯度与实测边界对比',
    seoDescription: '针对关注 0 冲突、带 08-11 测速快照的大众品牌，同口径对比飞猫云（7档纯专属端）与星岛梦（9档多周期）的易用性、设备限制与选购建议。',
    primaryKeyword: '飞猫云 vs 星岛梦',
    brandSlugs: ['feimao', 'xingdaomeng'],
    leftHeader: '飞猫云（Feimao）',
    rightHeader: '星岛梦（Xingdaomeng）',
    directAnswer: '飞猫云与星岛梦是 32 家品牌中少有的**同时满足“多档完整套餐 + 0 原始资料冲突 + 留存 2026-08-11 实测快照”**的两位稳健选手。选谁的决胜点非常干脆：**飞猫云**已明确为“仅自研专属客户端”，彻底零配置门槛，只推荐给纯 Windows/手机小白；**星岛梦**提供更细的 9 档全周期结构，适合预算精算用户，但下单前需先在官网确认第三方订阅支持细则。',
    comparisonRows: [
      { metric: '套餐档位数', left: '7 档', right: '9 档（覆盖更细的流量与周期阶梯）' },
      { metric: '客户端策略', left: '明确锁死自研专属客户端', right: '待核实（pending，需下单前确认官网支持列表）' },
      { metric: '实测原图记录', left: '有（2026-08-11 单日快照）', right: '有（2026-08-11 单日快照）' },
      { metric: '原始冲突记录', left: '0 冲突', right: '0 冲突' },
      { metric: '待核实缺口', left: '3 项（含游戏 Not Tested）', right: '2 项（含客户端细节与游戏 Not Tested）' },
    ],
    pricingAnalysis: [
      '两者都没有多源价格打架问题，透明度良好。星岛梦 9 档方案把轻中重度用户切分得更细，适合明确知道自己月用 100GB 还是 300GB 的预算控制党；飞猫云 7 档结构更加聚焦大众主流消耗带。',
    ],
    routeAndClientAnalysis: [
      '飞猫云把所有精力压在简化客户端操作上，代价是直接把软路由、Linux 与小火箭老玩家拒之门外；星岛梦在正式核实订阅开放度前，建议技术用户先查官网文档，或直接转向已明确双开放的 [光速云](/reviews/guangsuyun/) 与 [一翻云](/reviews/yifan/)。',
    ],
    scenarioMatrix: [
      { scenario: '完全不想学任何代理软件的 Windows/安卓纯新手', winner: '飞猫云', reason: '官方端开箱即用，无须导入订阅链接。' },
      { scenario: '追求更细化的 9 档预算与周期梯度', winner: '星岛梦', reason: '套餐矩阵更细，且同样保持 0 冲突与 08-11 实测留存。' },
      { scenario: '需要明确支持 OpenWrt / Clash / Shadowrocket', winner: '建议改看光速云或一翻云', reason: '飞猫云不支持第三方端，星岛梦该项尚待官网核实。' },
    ],
    limitations: [
      '两家均仅留存 2026-08-11 单日快照，缺少跨省多运营商长时晚高峰对照；',
      '游戏联机适配均为 Not Tested，不作为竞技游戏首选。',
    ],
    faq: [
      { q: '为什么飞猫云和星岛梦都没有 Conflict 冲突标签？', a: '因为本站审计原始资料包时，两家的套餐、优惠与链接记录在各来源间保持一致，未发现相互矛盾条目。' },
      { q: '这两家都可以只买 1 个月先试试吗？', a: '可以，两者均覆盖常规短期档位，建议务必首月单月验证自家宽带晚高峰表现。' },
      { q: '如果我以后想换 iPhone 或 MacBook，选哪家更省心？', a: '若重视跨全系统长期自由度，建议一并横向对比支持“自研 + 第三方双模式”的光速云（`/compare/guangsuyun-vs-feimao/`）。' },
    ],
    updatedAt: '2026-11-29',
  },
  {
    slug: 'proprietary-client-vs-third-party-subscription',
    title: '专属客户端品牌 vs 第三方通用订阅品牌全面横评（基于 32 家品牌实证）',
    seoTitle: '自研专属客户端机场 vs 第三方通用订阅（Clash/小火箭）全面对比：优缺点与 32 家分类',
    seoDescription: '基于本站 32 家真实去重品牌数据统计，深度剖析“仅专属客户端”与“开放 Clash/v2rayN/Shadowrocket 第三方订阅”两类路线的真实优劣、设备限制与防踩坑指南。',
    primaryKeyword: '自研客户端和第三方客户端哪个好',
    brandSlugs: ['guangsuyun', 'feimao', 'yifan', 'yinxingren'],
    leftHeader: '双模式 / 第三方通用订阅阵营',
    rightHeader: '仅自研专属客户端阵营',
    directAnswer: '在本站 32 家真实品牌档案中，客户端路线清晰分化为两大阵营：**双模式/第三方订阅阵营**（代表：光速云、一翻云、大佬云等）兼容 Clash Verge Rev、v2rayN、Shadowrocket 与 OpenWrt，适合多设备、开发者、AI 精细分流与双品牌灾备；**仅自研专属客户端阵营**（代表：飞猫云、无忧链接、Firefly、灵猫网络、SOGO云、全球云、闪跃、隐形人等）彻底省去导入配置步骤，适合零基础纯小白，但会彻底锁死软路由、Linux 与跨品牌自由切换能力。',
    comparisonRows: [
      { metric: '新手首次上手耗时', left: '约 5–10 分钟（需装开源客户端并导入订阅）', right: '约 2 分钟（下载官方端登录即用）' },
      { metric: '全平台覆盖能力', left: 'Windows / macOS / Linux / Android / iOS / OpenWrt 全通', right: '常受限于官方适配进度（多缺 Linux/软路由，iOS 获取门槛不一）' },
      { metric: '精细分流与 AI 防风控', left: '极强（可指定 Claude/Gemini 锁定单节点、国内大流量直连）', right: '较弱（多为黑盒规则，难做域名级精细排除）' },
      { metric: '双品牌灾备切换成本', left: '极低（同一款软件 1 秒切换备用订阅）', right: '较高（须同时维护多套互不兼容的独立客户端）' },
      { metric: '开源安全透明度', left: '高（主流客户端源码公开可审计）', right: '中低（闭源封装，须高度信赖品牌方安全性）' },
    ],
    pricingAnalysis: [
      '从本站 163 条真实套餐数据观察，两种客户端路线在月付价格带上高度重叠（10–35 元主流区间均有覆盖），并不存在“专属客户端一定更便宜”或“第三方订阅一定更贵”的绝对规律。决定你花得值不值的，是未来半年内是否会因为换设备（比如买了 Mac、软路由或想用小火箭）而被迫重新花钱换服务商。',
    ],
    routeAndClientAnalysis: [
      '值得特别指出的是**第三种“两全其美”形态——双模式开放（Both）**：以 [光速云深度评测](/reviews/guangsuyun/) 为代表，既提供免配置自研客户端照顾新手起步，又完整保留标准第三方订阅导入接口供进阶用户接入 Clash Verge Rev、Shadowrocket 与 OpenWrt。如果你拿不准自己半年后会留在新手层还是进阶折腾，**优先选择双模式开放品牌几乎是最零后悔的策略**。',
    ],
    scenarioMatrix: [
      { scenario: '程序员、设计师、多端办公与 OpenWrt 软路由玩家', winner: '第三方通用订阅 / 双模式', reason: '开源规则引擎可控性无可替代，支持终端 TUN 与精细分流。' },
      { scenario: '长辈或零基础用户，只在单一 Windows/安卓偶尔使用', winner: '专属客户端 / 双模式自研端', reason: '免除学习订阅 URL、内核版本与规则更新的心理门槛。' },
      { scenario: '重度 AI 用户（需要把香港排除、锁定日美节点）', winner: '第三方通用订阅 / 双模式', reason: '支持按域名精确锁定单一支持地区，大幅降低风控概率。' },
      { scenario: '需要同时维护“主力 + 备用”防单点断联', winner: '第三方通用订阅 / 双模式', reason: '在一个客户端内无缝切换两家订阅，切换成本几乎为零。' },
    ],
    limitations: [
      '本站 32 家品牌中仍有部分品牌客户端开放度标注为 `pending`（如星岛梦、微风网络、唯兔云、U1S1 等），下单前请务必核实其官网最新支持列表；',
      '使用第三方开源客户端时，务必通过 [客户端安全资料库](/clients/) 认准官方 GitHub 仓库下载，避开搜索引擎钓鱼包与 NekoBox Google Play 劫持版。',
    ],
    faq: [
      { q: '为什么现在越来越多机场不给订阅链接、只让用专属客户端了？', a: '主要出于防订阅泄露倒卖、精准控制在线设备数、降低新手配置工单量以及统一防封锁传输封装四方面商业考量。' },
      { q: '第三方开源客户端学起来真的很难吗？', a: '其实一点不难！跟着本站《Clash Verge Rev 安装与 TUN 教程》或《v2rayN/v2rayNG 教程》，复制粘贴一次订阅链接并选中规则模式，5 分钟就能彻底学会且终身通用。' },
      { q: '如果一家品牌只给专属客户端，还能给 PS5 或 Switch 主机加速吗？', a: '极其不便甚至完全不行。主机游戏联机建议优先看《主机游戏网络优化专题》或使用开放 OpenWrt/专用游戏加速器的成熟方案。' },
    ],
    updatedAt: '2026-11-29',
  },
];

export function getBrandComparison(slug: string): BrandComparisonPage | undefined {
  return BRAND_COMPARISONS.find((c) => c.slug === slug);
}

export function getBrandSummary(slug: string) {
  return brandsData.find((b) => b.slug === slug);
}
