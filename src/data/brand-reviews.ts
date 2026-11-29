import brandsData from './brands.json';
import testsData from './tests.json';
import { FLAGSHIP_BRAND_REVIEWS, type BrandReviewOverride, type ReviewSection } from './brand-reviews-flagship';

export type BrandRecord = (typeof brandsData)[number];

export interface ResolvedBrandReview extends BrandReviewOverride {
  brand: BrandRecord;
  speedtestAsset: (typeof testsData.crossBorderSpeedtestBatch.assets)[number] | null;
  commercialUrl: string;
  reviewUrl: string;
}

function getPeerBrands(brand: BrandRecord): { slug: string; name: string; focus: string; compareHref?: string }[] {
  const selfPrice = brand.pricingSummary.lowestMonthlyPrice ?? brand.pricingSummary.lowestAnnualMonthlyEq ?? 20;
  const peers = brandsData
    .filter((b) => b.slug !== brand.slug)
    .sort((a, b) => {
      const pA = a.pricingSummary.lowestMonthlyPrice ?? a.pricingSummary.lowestAnnualMonthlyEq ?? 50;
      const pB = b.pricingSummary.lowestMonthlyPrice ?? b.pricingSummary.lowestAnnualMonthlyEq ?? 50;
      return Math.abs(pA - selfPrice) - Math.abs(pB - selfPrice);
    })
    .slice(0, 3);

  const list = peers.map((p) => ({
    slug: p.slug,
    name: p.name,
    focus: `同价位区间对照（${p.plans.length} 档记录 · ${p.dataStatus} · ${p.clientSupport.label.slice(0, 18)}）`,
  }));
  if (brand.slug !== 'guangsuyun' && !list.some((x) => x.slug === 'guangsuyun')) {
    list[list.length - 1] = {
      slug: 'guangsuyun',
      name: '光速云',
      focus: '对照重点合作基准方案（7 档套餐 · 双模式客户端 · 6 份跨网实测原图）',
    };
  }
  return list;
}

function buildDifferentiatedReview(brand: BrandRecord): BrandReviewOverride {
  const hasImg = Boolean(brand.speedtestAssetSlug);
  const hasConflicts = brand.conflicts.length > 0;
  const isSparse = brand.plans.length <= 1;
  const isHistorical = brand.dataStatus === 'Historical Data';
  const isProprietary = brand.clientSupport.mode === 'proprietary-only' || brand.clientSupport.mode === 'proprietary-focus';

  const priceText =
    brand.pricingSummary.lowestMonthlyPrice !== null
      ? `常规月付起步 ¥${brand.pricingSummary.lowestMonthlyPrice}/月`
      : brand.pricingSummary.lowestAnnualMonthlyEq !== null
      ? `记录最低折算 ≈¥${brand.pricingSummary.lowestAnnualMonthlyEq}/月（年付折算，非单月价）`
      : '当前缺乏完整月付报价记录';

  const peers = getPeerBrands(brand);

  // Archetype A: Proprietary + Multi-plan / Conflict Audit (e.g., wuyou, firefly, lingmao, sogo, quanqiu, shanyue)
  if (isProprietary && !isSparse) {
    const sections: ReviewSection[] = [
      {
        id: 'client-lock-audit',
        heading: `一、客户端封闭边界：为什么评测 ${brand.name} 必须先看接入方式？`,
        paragraphs: [
          `${brand.name}（${brand.englishName}）当前在资料库中归类为「${brand.clientSupport.label}」。与开放第三方通用订阅的品牌不同，买这类服务前最关键的决策前提不是价格，而是你的设备能否兼容其官方客户端。`,
          `${brand.uniqueAngle}`,
        ],
        bullets: [
          `已记录线路声明（Vendor Data）：${brand.routeTypes.join('、')}`,
          `已记录协议：${brand.protocols.join(' / ')}；设备限制：${brand.deviceLimit}`,
          `若你使用 OpenWrt 软路由、Linux 或坚持用 Shadowrocket/Clash 统一管理多线路，请直接转向支持第三方订阅的品牌（详见 [专属客户端 vs 第三方通用订阅横评](/compare/proprietary-client-vs-third-party-subscription/)）。`,
        ],
      },
      {
        id: 'plans-and-conflicts',
        heading: `二、${brand.plans.length} 档套餐结构与风险冲突审查`,
        paragraphs: [
          `${brand.name} 共收录 ${brand.plans.length} 档套餐记录（${priceText}），支持支付方式标注为 ${brand.paymentMethods.join(' / ')}，优惠码记录为 ${brand.coupons.map((c) => `${c.code}（${c.rule}）`).join('；')}。`,
          hasConflicts
            ? `需要特别提醒：本站审计发现 ${brand.name} 存在 ${brand.conflicts.length} 项原始资料冲突（如链接、优惠码或价格口径不一致），已全部原样公示于商业详情页与风险中心，下单前请务必以官方结算页为准，绝不盲目照搬第三方旧帖优惠。`
            : `当前资料库未发现 ${brand.name} 的多源字段冲突，但虚拟服务价格与促销随期变动，仍须以结账页实时金额为准。`,
        ],
      },
      {
        id: 'evidence-and-verdict-scope',
        heading: `三、测速证据、AI/流媒体边界与游戏加速状态`,
        paragraphs: [
          hasImg
            ? `${brand.name} 在 2026-08-11 批次留存了原始节点测速快照（可在商业详情页查看原图），可作为采集当日节点连通性的参考依据，但单日快照不等同于全年晚高峰持续表现。`
            : `${brand.name} 当前暂未收录于 2026-08-11 实测快照批次（缺乏独立测速原图），本评测严格遵守反虚构原则，不凭空编造速率或解锁分数。`,
          `在 AI 与流媒体维度，当前数据状态为 ${brand.streamingMatrix.dataStatus}（${brand.streamingMatrix.note}）；在游戏用途维度，本站对其维持 **Not Tested** 标注（${brand.gameAdaptationNote}）。`,
        ],
      },
    ];

    return {
      slug: brand.slug,
      reviewTier: 'multi-tier-audit',
      reviewAngle: '专属客户端边界 × 多档套餐审查 × 冲突与证据透明',
      seoTitle: `${brand.name}怎么样？2026 独立评测：专属客户端限制、${brand.plans.length} 档套餐与风险审计`,
      seoDescription: `客观评测 ${brand.name}（${brand.englishName}）：分析其专属客户端使用边界、${brand.plans.length} 档套餐成本、${hasConflicts ? `${brand.conflicts.length} 项资料冲突` : '数据完整度'}及实测证据状态，助你避坑决策。`,
      h1: `${brand.name}（${brand.englishName}）怎么样？独立评测与客户端边界审计`,
      executiveVerdict: `${brand.name} 属于偏重官方专属客户端模式的多档跨境服务（共记录 ${brand.plans.length} 档，${priceText}）。${brand.name} 适合希望降低配置门槛的普通桌面/移动端用户，但不适合软路由与第三方通用订阅玩家；${hasConflicts ? `且存在 ${brand.conflicts.length} 项已公示资料冲突，` : ''}${hasImg ? '虽有 08-11 实测快照但' : '目前尚缺当期独立测速原图，'}游戏加速状态为 Not Tested，首次体验应严格以最低月付验货。`,
      credibilitySummary: `数据状态：${brand.dataStatus} · 套餐记录 ${brand.plans.length} 档 · 实测快照：${hasImg ? '有（2026-08-11）' : '暂无'} · 冲突数：${brand.conflicts.length} · 待核实缺口：${brand.missingFields.length} 项。`,
      sections,
      personaAdvice: [
        { persona: '追求免折腾的新手用户', verdict: '可按最低月付试水', note: `专属客户端降低导入成本，但下单前须确认覆盖你全部常用设备。` },
        { persona: 'Clash / Shadowrocket / 软路由用户', verdict: '不推荐', note: '受限于专属客户端封闭模式，建议转向光速云或一翻云。' },
        { persona: '外服竞技游戏玩家', verdict: '优先专用游戏加速器', note: '游戏用途未实测（Not Tested），切勿拿通用跨境端替代竞技加速器。' },
      ],
      peerComparisons: peers,
      finalVerdict: `${brand.name} 的核心取舍非常清晰：用第三方生态自由度换取官方客户端的一键化体验。在核实清楚设备兼容${hasConflicts ? '与已公示冲突字段' : ''}后，只建议用最短单月周期在自己宽带晚高峰亲测后再决定是否续费。`,
      faq: [
        { q: `${brand.name} 可以导入 Clash Verge Rev 或小火箭使用吗？`, a: `现有资料显示 ${brand.name} 属于「${brand.clientSupport.label}」，并不适合强依赖第三方通用订阅导入的用户，下单前请以官网说明为准。` },
        { q: `${brand.name} 的实测证据和资料可信度如何？`, a: `当前状态为 ${brand.dataStatus}，${hasImg ? '留存有 2026-08-11 单日测速原图，' : '暂缺独立测速原图，'}${hasConflicts ? `存在 ${brand.conflicts.length} 项已公开记录冲突，` : ''}所有缺口均透明列示在商业详情页。` },
        { q: `${brand.name} 适合直接买年付吗？`, a: '不建议。无论哪家跨境服务，首次接触一律遵循“单月晚高峰实测验货”原则，避免大额年付锁死风险。' },
      ],
    };
  }

  // Archetype B: Multi-plan Measured / Conflict / Pending (e.g., muguang, weifeng, xiaoming, weitu, u1s1, langwang)
  if (!isSparse) {
    const sections: ReviewSection[] = [
      {
        id: 'tier-and-value',
        heading: `一、${brand.plans.length} 档套餐阶梯与同口径成本观察`,
        paragraphs: [
          `${brand.name}（${brand.englishName}）在资料库中保留了 ${brand.plans.length} 档相对完整的套餐结构（${priceText}），${brand.summary}`,
          `${brand.uniqueAngle}`,
        ],
        bullets: [
          `优惠码与支付记录（Vendor Data）：${brand.coupons.map((c) => `${c.code}（${c.rule}）`).join('；')} · 支持 ${brand.paymentMethods.join(' / ')}`,
          `声明线路与协议：${brand.routeTypes.join('、')}（协议记录：${brand.protocols.join(' / ')}）`,
          `客户端开放度记录：${brand.clientSupport.label}；设备限制：${brand.deviceLimit}`,
        ],
      },
      {
        id: 'measured-and-conflict-audit',
        heading: `二、实测证据状态、资料冲突与缺失项透明审查`,
        paragraphs: [
          isHistorical
            ? `${brand.name} 目前归属 **Historical Data（历史档案）**，具备较完整的历史套餐记录但缺少 2026-08-11 当期复测原图，因此本评测不把历史表现冒充实时状态，下单前务必核对官网现行价目与节点可用率。`
            : hasImg
            ? `${brand.name} 留存有 2026-08-11 批次原始节点测速快照（可在商业详情页 /network-services/${brand.slug}/#speedtest-evidence 查看原图），证明采集当日具备基本连通与吞吐能力，但单日图不代表晚高峰长时稳定性。`
            : `${brand.name} 当前缺乏独立测速快照，需重点关注其商业详情页列明的待核实字段后再决定是否试错。`,
          hasConflicts
            ? `特别冲突警示：资料审计发现 ${brand.name} 存在 ${brand.conflicts.length} 项记录冲突（详见商业详情页冲突告警区），本站坚持保留双源记录供用户核实。`
            : `目前未发现多源价格或链接冲突，仍须关注 ${brand.missingFields.length} 项待核实信息缺口：${brand.missingFields.join('；')}。`,
        ],
      },
      {
        id: 'usage-boundaries',
        heading: `三、场景边界：AI/流媒体与外服游戏能否兼顾？`,
        paragraphs: [
          `AI 与流媒体支持方面，当前记录状态为 ${brand.streamingMatrix.dataStatus}（${brand.streamingMatrix.note}）。建议把具体地区节点的 ChatGPT/Gemini/Netflix 可用性作为首月试错的重点核验项。`,
          `游戏加速方面，${brand.gameAdaptationNote} 如以竞技外服游戏为核心刚需，请先参考 [游戏加速器选购决策指南](/accelerators/how-to-choose-game-accelerator/)。`,
        ],
      },
    ];

    return {
      slug: brand.slug,
      reviewTier: isHistorical ? 'historical-audit' : 'multi-tier-audit',
      reviewAngle: isHistorical
        ? `历史 ${brand.plans.length} 档架构 × 时效边界审计`
        : `${brand.plans.length} 档套餐阶梯 × ${hasImg ? '08-11 实测快照' : '冲突与缺口审计'}`,
      seoTitle: `${brand.name}怎么样？2026 独立评测：${brand.plans.length} 档套餐分析、实测状态与选购建议`,
      seoDescription: `独立剖析 ${brand.name}（${brand.englishName}）的 ${brand.plans.length} 档套餐价格、线路协议记录、${hasImg ? '08-11 实测快照' : '资料缺口'}与适用人群边界，拒绝广告复读。`,
      h1: `${brand.name}（${brand.englishName}）怎么样？多档套餐与实测状态评测`,
      executiveVerdict: `${brand.name} 拥有 ${brand.plans.length} 档细化套餐（${priceText}），整体数据状态为 ${brand.dataStatus}。${hasImg ? '具备 2026-08-11 原始测速快照可供查验，' : '目前尚缺当期实测截图，'}${hasConflicts ? `但存在 ${brand.conflicts.length} 项公开资料冲突需结账前复核；` : ''}客户端开放度为「${brand.clientSupport.label}」，游戏加速维持 Not Tested。建议结合自身设备与预算，先单月实测再做长期决定。`,
      credibilitySummary: `数据状态：${brand.dataStatus} · 套餐 ${brand.plans.length} 档 · 实测原图：${hasImg ? '有（2026-08-11）' : '无'} · 冲突：${brand.conflicts.length} · 待核实：${brand.missingFields.length} 项。`,
      sections,
      personaAdvice: [
        { persona: '需要细化档位按预算挑选的用户', verdict: hasImg && !hasConflicts ? '可纳入首月试错名单' : '核实缺口/冲突后谨慎单月测试', note: `${brand.plans.length} 档梯度完整，但务必先验证自家宽带晚高峰表现。` },
        { persona: '希望一次看齐多网实测证据的用户', verdict: '建议横向对比光速云', note: '可在品牌对比中心核查实测覆盖广度与双客户端支持。' },
        { persona: '纯外服竞技游戏玩家', verdict: '优先专用游戏加速器', note: '游戏联机表现未实测，避免拿机场节点替代专业游戏加速。' },
      ],
      peerComparisons: peers,
      finalVerdict: `${brand.name} 在套餐层级上具备一定完整度，但在${hasImg ? '缺乏晚高峰长时复测与游戏对照' : '缺少当期独立测速截图'}${hasConflicts ? '且存在已公示冲突' : ''}的现实条件下，最理性的做法是先核对商业详情页（/network-services/${brand.slug}/）的实时参数与风险项，再用最低单月成本自行实测验货。`,
      faq: [
        { q: `${brand.name} 的最低价格是单月付还是年付折算？`, a: `根据本站整理记录，${brand.name} 当前为「${priceText}」。请在商业详情页完整价目表中核对实际支付周期，避免误把年付折算当成单月体验价。` },
        { q: `${brand.name} 存在哪些需要注意的资料缺口？`, a: `主要包括：${brand.missingFields.join('；')}。下单前建议结合官网最新文档核实。` },
        { q: `${brand.name} 适合用来玩外服游戏吗？`, a: '本站对其游戏加速状态标注为 Not Tested，未经三网晚高峰受控实验前，重度竞技玩家建议优先试用专用游戏加速器。' },
      ],
    };
  }

  // Archetype C: Sparse / Single-Plan Brands (honest Evidence & Gap Audit — ZERO fluff padding!)
  const sections: ReviewSection[] = [
    {
      id: 'honest-gap-audit',
      heading: `一、为什么本篇 ${brand.name} 评测坚持“高密度资料审计”而非万字注水？`,
      paragraphs: [
        `依据本站反注水与真实性红线：**资料不足时必须先交付准确事实与明确缺口清单，绝不用重复废话或虚构体验强行凑篇幅。**`,
        `目前资料库中对 ${brand.name}（${brand.englishName}）仅掌握 ${brand.plans.length} 档参考套餐记录（${priceText}），整体状态标注为 **${brand.dataStatus}**。${brand.uniqueAngle}`,
      ],
      bullets: [
        `已核查基础规格（Vendor Data）：线路标注「${brand.routeTypes.join('、')}」，客户端形态「${brand.clientSupport.label}」，覆盖地区记录「${brand.nodeRegions.join('、')}」；`,
        `独立测速快照：${hasImg ? '留存 1 份 2026-08-11 原始测速图（可在商业详情页放大核对）' : '暂无留存独立测速原图'}；`,
        `已识别待核实缺口（${brand.missingFields.length} 项）：${brand.missingFields.join('；')}。`,
      ],
    },
    {
      id: 'conflict-and-trial-guardrail',
      heading: `二、下单前风险控制与更透明替代参照`,
      paragraphs: [
        hasConflicts
          ? `重要风险提醒：${brand.name} 在原始资料中存在 ${brand.conflicts.length} 项冲突记录（已公开标注于商业详情页与风险中心），在冲突未获官方明确澄清前，请勿跳过核验直接大额预付。`
          : `虽然当前未发现 ${brand.name} 的多源矛盾，但由于缺少完整多档价目体系${hasImg ? '与晚高峰长时样本' : '及独立测速截图'}，信息透明度仍明显低于主力成熟档案。`,
        `如果你仍打算尝试 ${brand.name}，务必坚持“只买最低月付、确认官网实时条款、留存付款凭证”三条底线；若希望优先从资料更透明、实测证据更完整的品牌中挑选，建议参考下方同价位成熟替代评测。`,
      ],
    },
  ];

  return {
    slug: brand.slug,
    reviewTier: 'evidence-gap-audit',
    reviewAngle: '高密度实证审计 × 资料缺口透明披露（反注水精评）',
    seoTitle: `${brand.name}怎么样？2026 客观评测与资料缺口审计（${brand.dataStatus}）`,
    seoDescription: `客观审视 ${brand.name}（${brand.englishName}）：如实披露现有 ${brand.plans.length} 档资料、${hasImg ? '08-11 测速快照' : '缺失实测截图状态'}及 ${brand.missingFields.length} 项待核实缺口，绝不编造体验。`,
    h1: `${brand.name}（${brand.englishName}）怎么样？客观资料评估与缺口审计`,
    executiveVerdict: `${brand.name} 当前属于**资料稀疏型待补全档案**（仅收录 ${brand.plans.length} 档报价记录，${priceText}，数据状态：${brand.dataStatus}）。${hasImg ? '虽然留存了 2026-08-11 单日测速快照，但' : '目前尚无独立测速原图，且'}在完整套餐阶梯、晚高峰稳定性与游戏适配（Not Tested）维度仍存在 ${brand.missingFields.length} 项明确缺口${hasConflicts ? `及 ${brand.conflicts.length} 项原始冲突` : ''}。本评测拒绝编造虚假使用体验，建议下单前充分核实或优先对比资料更完备的同价位替代方案。`,
    credibilitySummary: `档案成熟度：待补全审计级（${brand.dataStatus} · 仅 ${brand.plans.length} 档记录 · 实测原图：${hasImg ? '有(08-11)' : '无'} · 冲突：${brand.conflicts.length} · 缺口：${brand.missingFields.length} 项）。`,
    sections,
    personaAdvice: [
      { persona: '追求省心、看重详尽实测证据的新手', verdict: '优先选资料完备替代', note: '建议优先对比光速云、星岛梦、飞猫云、二猫云或一翻云。' },
      { persona: '特定需求想亲自测试该品牌的进阶用户', verdict: '仅限极小额单月试水', note: '先在官网核实实时价目与协议，绝不直接买年卡。' },
    ],
    peerComparisons: peers,
    finalVerdict: `在补齐完整多档套餐核验与独立复测证据之前，对 ${brand.name} 保持中性审慎评级：既不无端贬低，也不替商家背书。请前往商业详情页核对原始记录后，严格控制单月试错上限。`,
    faq: [
      { q: `为什么 ${brand.name} 的评测没有写几千字长文？`, a: '因为目前公开可核实的套餐和实测资料有限。本站严禁通过编造虚构体验、套壳模板或复读废话凑字数，待后续补齐完整实测数据后再升级为深度长评。' },
      { q: `${brand.name} 支持 Clash / Shadowrocket 等第三方客户端吗？`, a: `现有资料标注其客户端模式为「${brand.clientSupport.label}」，具体以官网最新文档和订阅面板说明为准。` },
      { q: `${brand.name} 资料里有哪些缺口需要注意？`, a: `待核实缺口包括：${brand.missingFields.join('；')}。` },
    ],
  };
}

export const ALL_BRAND_REVIEWS: ResolvedBrandReview[] = brandsData.map((brand) => {
  const override = FLAGSHIP_BRAND_REVIEWS[brand.slug] || buildDifferentiatedReview(brand);
  const speedtestAsset = brand.speedtestAssetSlug
    ? testsData.crossBorderSpeedtestBatch.assets.find((a) => a.brandSlug === brand.speedtestAssetSlug) || null
    : null;
  return {
    ...override,
    brand,
    speedtestAsset,
    commercialUrl: `/network-services/${brand.slug}/`,
    reviewUrl: `/reviews/${brand.slug}/`,
  };
});

export function getBrandReview(slug: string): ResolvedBrandReview | undefined {
  return ALL_BRAND_REVIEWS.find((r) => r.slug === slug);
}
