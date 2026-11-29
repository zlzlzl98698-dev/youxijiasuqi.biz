# 全站内部链接矩阵（INTERNAL-LINKS）

## 核心链路设计

1. **首页 → 10 个一级专题首页**：顶部导航（桌面 Mega Menu + 移动端折叠抽屉）及首页各功能屏卡片直达全部 10 个一级专题。
2. **一级专题 → 二级栏目 → 三级文章**：每个一级专题首页内置完整二级栏目矩阵和三级精选指南入口，面包屑（Breadcrumb）严格对应层级。
3. **故障排查 ↔ 使用教程 ↔ 网络诊断**：
   - `/troubleshooting/*` 页面内置“开始规则自查（`/diagnostics/`）”及对应优化教程（`/guides/*`）链接。
   - `/diagnostics/` 诊断工具根据用户故障症状动态推荐对应的故障排查页面、线路科普和加速器评估指南。
4. **线路技术 ↔ 区服分析 ↔ 品牌档案**：
   - `/network-tech/iepl/`、`/network-tech/iplc/`、`/network-tech/bgp/` 链接至 `/network-services/routes/` 及对应品牌详情页。
   - `/regions/*` 链接至游戏加速器评估指南与对应延迟排查文档。
5. **客户端资料库 ↔ 品牌详情页**：
   - 每个跨境网络服务品牌详情页的客户端兼容模块直达对应平台的客户端详情页（如 `/clients/clash-verge-rev/`、`/clients/shadowrocket/`、`/clients/v2rayng/`）。
6. **品牌库 ↔ 套餐价格库 ↔ 品牌详情页 ↔ 风险与替代方案**：
   - `/network-services/` 与 `/network-services/cross-border/` 链接至全部 32 家独立品牌详情页。
   - `/pricing/database/` 每个套餐行直达对应品牌详情页，品牌详情页链接至价格对比页 `/network-services/price-compare/` 及风险说明 `/network-services/risks/`。
7. **光速云合作品牌自然入口**：
   - 首页第七屏合作品牌展示模块、`/network-services/`、`/network-services/cross-border/` 及跨境网络专题均提供自然透明的 `/network-services/guangsuyun/` 入口，同时保留严格的数据边界与推广声明。
