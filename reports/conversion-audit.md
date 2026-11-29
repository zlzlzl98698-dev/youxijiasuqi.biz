# 商业链接与转化漏斗合规审计报告（conversion-audit）

- **单点商业链接源**：全部 32 家品牌推广链接统一由 `src/data/affiliate-links.ts` 集中管理，100% 带有 `target="_blank" rel="nofollow sponsored noopener"` 与清晰利益披露。
- **冲突链接保护**：Firefly（`2n7VURre` vs `jTp9wSgZ`）与云界线（`aycnwNUi` vs `HBaZ91c6`）双版本链接并列保留供核验，0 静默覆盖。
- **克制且分场景的 CTA 策略**：
  - 教程与排障三级文章不强插商业注册按钮，仅提供诊断与解决步骤；
  - 品牌深度评测页仅在顶部与底部最终评价提供清晰进入商业详情页与注册入口的路径，不在每个 H2 下堆砌按钮；
  - 全部转化节点植入规范语义事件标识（`data-track-event="review_click | comparison_click | pricing_view | affiliate_click"`），不把点击冒充真实订单转化。
