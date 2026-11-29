<div align="center">

<img src="public/images/og-cover.png" alt="youxijiasuqi.biz 游戏网络诊断实验室" width="100%" />

# 游戏加速器｜youxijiasuqi.biz

**专业游戏网络诊断实验室 · SEO / GEO / AEO 内容矩阵 · 双轨品牌与套餐数据库**

[![Astro](https://img.shields.io/badge/Astro-5.x-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Search](https://img.shields.io/badge/Search-Pagefind_v1.6-0F172A?style=flat-square)](https://pagefind.app/)
[![Deploy](https://img.shields.io/badge/Deploy-Apache_Static-D22128?style=flat-square&logo=apache&logoColor=white)](public/.htaccess)

[在线架构文档](docs/SITE-ARCHITECTURE.md) · [评测方法论](docs/TEST-METHODOLOGY.md) · [数据冲突审计](docs/BRAND-DATA-AUDIT.md) · [人工核实清单](docs/OPERATOR-VERIFICATION-CHECKLIST.md)

</div>

---

## 项目定位与原则

`youxijiasuqi.biz` 是面向中文 PC、手游与主机玩家的**游戏网络优化与诊断实验室站点**，采用 **Dark Network Observatory** 视觉体系构建，将全站内容严格划分为三大独立体系：

1. **教程知识体系（Tutorial）**：聚焦游戏高延迟、丢包、Jitter 抖动、NAT 类型穿透、三网出海路由（163 / CN2 / 4837 / CMI / IEPL）与 Windows / Android / iOS / macOS / Linux / OpenWrt 实操教程。
2. **测试与评测体系（Review）**：以可复现、可核查的实证规范呈现独立深度评测、横向对比与原始截图档案。
3. **商业转化体系（Commercial）**：统一维护专业游戏加速器与跨境网络服务分库，透明披露联盟返佣边界（全部推广链接规范包裹 `nofollow sponsored noopener`）。

### 严格信息透明度红线

- **产品分库隔离**：专业游戏加速器（`accelerators.json`）与跨境网络服务/机场（`brands.json`）分表管理、分价格库对比，不将下载带宽或流媒体解锁直接充当游戏加速结论。
- **六级证据状态标识**：全站统一使用 `Measured Data`、`Vendor Data`、`Historical Data`、`Not Tested`、`Pending Verification` 与 `Conflict` 标识。在三网晚高峰受控 20 字段对照实验完成前，所有游戏加速表现严格维持 `Not Tested`，绝不虚构延迟、丢包或五星评分。
- **双源冲突公开披露**：存在原始报价、流量或推广代码矛盾的品牌，全部并列展示双源记录并标注 `Conflict`。

---

## 站点资产与内容矩阵

| 模块 | 规模与覆盖 | 说明 |
| :--- | :--- | :--- |
| **一级专题首页** | **10 个核心栏目**（60,151 主栏汉字） | 覆盖推荐、价格、平台、区服、诊断、线路技术、客户端、教程、故障与品牌库 |
| **二级专题枢纽** | **93 个独立话题页**（59,690 新增汉字） | 含 `Answer-First` 核心结论、参数对比表、代码模板、279 组 FAQ 与 Backlog 追踪 |
| **三级长尾文章** | **72 篇深度文章**（13 新增 + 59 升级） | 涵盖路由追踪实操、三网对比、资源监视器查服 IP、主机共享加速等 |
| **品牌数据库与深评** | **32 家跨境服务** + **6 家专业加速器** | 含 32 篇独立深度评测、6 篇专项对比与 2026-08-11 / 08-19 原始测速快照 |
| **代理客户端百科** | **24 款工具档案** + **6 大系统目录** | 覆盖 Windows / Android / iOS / macOS / Linux / OpenWrt 下载安全与防仿冒警示 |
| **统一套餐数据库** | **163 条结构化套餐** | 4 条游戏加速器套餐 + 159 条跨境服务套餐，支持多维度筛选、排序与价格历史 |
| **全站静态产出** | **281 个 HTML 页面** / **80,338 Pagefind 词条** | 零死链（75,282 条站内链接）、零重复 Title/Description |

---

## 实验室交互工具（纯本地运算，零虚构探测）

| 组件 | 路由入口 | 功能定位 |
| :--- | :--- | :--- |
| **规则辅助诊断台** (`DiagnosticTool.astro`) | `/diagnostics/` | 按平台、地区、运营商、接入方式与故障现象输出标准化排查分支（明确声明非真实 ICMP 发包） |
| **统一套餐数据库** (`PricingDatabase.astro`) | `/pricing/database/` | 分产品类型筛选，支持计费周期切换、倍率计算与价格历史追溯 |
| **流量与计费精算器** (`TrafficCostCalculator.astro`) | `/pricing/` `/pricing/database/` | 支持「节点倍率折算有效流量成本」与「包月 vs 可暂停小时包 & 年卡盈亏平衡点」测算 |
| **自由品牌对比器** (`BrandComparatorWidget.astro`) | `/compare/` | 支持任意 2–3 家品牌实时同屏比对价格、协议、客户端开放度、冲突项与实测状态 |
| **全站离线搜索** (`Pagefind`) | `/search/` | 基于 WASM 分片索引的毫秒级本地全文检索 |

---

## 技术栈与目录结构

```text
youxijiasuqi.biz/
├── astro.config.mjs              # Astro 静态配置 (site, trailingSlash: 'always', sitemap)
├── package.json                  # 构建、Pagefind 索引与全站审计脚本
├── public/
│   ├── .htaccess                 # Apache 301 重定向、WASM/MJS MIME、Gzip、缓存与安全头
│   ├── robots.txt                # 兼容 Google/Bing/Baidu/神马 爬虫抓取规则
│   └── images/                   # og-cover.png (1200x630)、品牌实测快照原图、客户端图标等
├── src/
│   ├── components/               # UI、Chart、SEOHead、Mega Menu、数据库与实验室交互组件
│   ├── content/articles/         # 72 篇三级 Markdown 技术与排错文章
│   ├── data/                     # navigation.ts、brands/plans/clients/tests JSON、评测与二级专题数据
│   ├── layouts/                  # BaseLayout、SectionHubLayout、ArticleLayout
│   └── pages/                    # 10 大栏目动态/静态路由及信托基础页
├── data/keywords/                # longtail-master.csv、longtail-url-map.csv、content-priority.csv 等
├── scripts/                      # 自动化审计套件 (brands/links/pricing/seo/schema/pillars/L2/L3) 与 sync-sitemap.mjs
├── docs/                         # 架构规范、评测方法论、资料冲突审计与人工核实清单
└── reports/                      # 自动化产出的内容质量、内链矩阵与 SEO/GEO 验收报告
```

---

## 本地开发与 QA 验收命令

> 需 **Node.js 20+** 环境。

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器
npm run dev

# 3. 执行 Astro 与 TypeScript 全量诊断检查
npm run check

# 4. 生产构建（Astro 静态编译 + 同步 sitemap.xml + 构建 Pagefind 索引）
npm run build

# 5. 本地预览静态产物
npm run preview

# 6. 运行核心自动化 SEO / 品牌 / 链接 / 价格 / Schema 审计
npm run audit:all

# 7. 运行一级 / 二级 / 三级内容深度与关键词冲突审计
node scripts/audit-pillars.mjs
node scripts/audit-secondary.mjs
node scripts/audit-third-level.mjs
```

---

## SEO 基础设施与 Apache 部署说明

1. **双 Sitemap 兼容**：每次执行 `npm run build` 会同时生成 `/sitemap-index.xml`（Astro 官方索引）与 `/sitemap.xml`（由 [sync-sitemap.mjs](scripts/sync-sitemap.mjs) 同步的扁平 `<urlset>`，共 279 条规范 URL，已排除 `/404` 与 `/search/`）。
2. **站长平台验证代码预留**：在 [src/data/navigation.ts](src/data/navigation.ts) 的 `SITE_CONFIG.webmasterVerification` 或构建环境变量中填入对应验证码即可通过 SSR 静默输出验证 `<meta>`：
   - Google Search Console：`PUBLIC_GSC_VERIFICATION` (`google-site-verification`)
   - Bing Webmaster Tools：`PUBLIC_BING_VERIFICATION` (`msvalidate.01`)
   - 神马站长平台：`PUBLIC_SHENMA_VERIFICATION` (`shenma-site-verification`)
   - 百度搜索资源平台：`PUBLIC_BAIDU_VERIFICATION` (`baidu-site-verification`)
3. **Apache 静态部署**：构建后将 `dist/` 目录全部上传至 Apache Web 根目录，确保启用 `mod_rewrite`、`mod_headers`、`mod_mime`、`mod_deflate`、`mod_expires` 且站点目录允许 `.htaccess`（`AllowOverride All`）。
