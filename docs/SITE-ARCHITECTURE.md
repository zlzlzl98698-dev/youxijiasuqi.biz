# 网站架构与路由规划（SITE-ARCHITECTURE）

- 正式域名：`https://youxijiasuqi.biz`
- 框架与部署：Astro 5 静态生成 + Tailwind CSS v4 + Pagefind 全文搜索 + Apache `.htaccess`
- 视觉体系：Dark Network Observatory + Infrastructure Dashboard + SaaS Monitoring Console

## 一、三大独立内容体系

1. **教程知识体系（`tutorial`）**：覆盖游戏与平台、游戏区服与跨区、线路与网络技术、客户端与工具、使用教程、故障排查，主攻自然搜索流量与可操作解决方案。
2. **测试与评测体系（`review`）**：覆盖网络测速与诊断实验室、游戏加速器评测框架、品牌深度评测与实测快照证据，严格区分实测数据与厂商声明。
3. **商业转化体系（`commercial`）**：覆盖统一套餐价格数据库、游戏加速器品牌档案、跨境网络服务品牌库（含主推合作品牌光速云专区），采用统一推广链接配置与利益披露声明。

## 二、十个一级导航与 URL 结构

| # | 一级导航 | 主路由 | 二级栏目数 | 三级/详情路由模式 | 内容体系 |
|---|---|---|---|---|---|
| 01 | 游戏加速器推荐 | `/accelerators/` | 10 | `/accelerators/[slug]/` | review / commercial |
| 02 | 价格与套餐 | `/pricing/` | 9 | `/pricing/[slug]/` | commercial |
| 03 | 游戏与平台 | `/platforms/` | 10 | `/platforms/[slug]/` | tutorial |
| 04 | 游戏区服与跨区 | `/regions/` | 10 | `/regions/[slug]/` | tutorial / review |
| 05 | 网络测速与诊断 | `/diagnostics/` | 9 | `/diagnostics/[slug]/` | review / tutorial |
| 06 | 线路与网络技术 | `/network-tech/` | 10 | `/network-tech/[slug]/` | tutorial |
| 07 | 客户端与工具 | `/clients/` | 6大平台 | `/clients/[slug]/`（24款独立客户端） | tutorial |
| 08 | 使用教程 | `/guides/` | 10 | `/guides/[slug]/` | tutorial |
| 09 | 故障排查 | `/troubleshooting/` | 10 | `/troubleshooting/[slug]/` | tutorial |
| 10 | 网络服务品牌库与风险 | `/network-services/` | 9 | `/network-services/[slug]/`（32家品牌 + 加速器档案） | commercial / review |

## 三、全站功能与治理页面

- 首页：`/`（10屏原创 Dark Network Observatory 结构）
- 站内搜索：`/search/`（Pagefind 静态索引）
- HTML 网站地图：`/sitemap/`
- 治理与合规页面：`/about/`、`/contact/`、`/privacy/`、`/terms/`、`/methodology/`、`/affiliate-disclosure/`
- 错误页：`/404.html`
