# 运营人工核实与实测补录执行清单（Operator Verification Checklist）

> 本清单汇总全站自动化审计中识别出的**必须人工核实或开展受控实验后才能改写**的项目。站点在核实完成前严格维持 `Conflict` / `Pending Verification` / `Not Tested` 透明标注，绝不靠猜测或伪造数据覆盖。

---

## 一、急需人工拍板的 `Conflict` 商业冲突项（8 家品牌）

1. **光速云（`guangsuyun`）**
   - `轻量版 ¥99/年` 月流量：两份原始文档分别记为 **59GB/月** 与 **69GB/月**。请登录合作后台确认实时结账页数字并同步修正 `brands.json` / `plans.json`。
   - 协议标注：文案主打 `VLESS`，2026-08-11 / 08-19 实测原图含 `Shadowsocks` 与 `AnyTLS`，确认官网说明后可补充说明。
2. **Firefly 萤火虫（`firefly`）**
   - 推广注册链接冲突：存在 `https://fl.flyyaff.com/#/?code=2n7VURre`（推广机场品牌清单.txt）与 `https://fl.flyyaff.com/#/?code=jTp9wSgZ`（机场品牌信息_01.txt）。请确认唯一有效推广代码后在 `affiliate-links.ts` 归并。
3. **云界线（`yunjiexian`）**
   - 推广注册链接与路径冲突：存在 `https://yjx.yjxvipaff.com/#/register?code=aycnwNUi` 与 `https://yjx.yjxvipaff.com/register?code=HBaZ91c6`（少 `#/`）。需确认有效主链。
4. **小明Cloud（`xiaoming`）**
   - 资料包中附带测速图文字与微风网络高度雷同（疑似原始录入错贴模板表），需重新抓取或单独测试小明Cloud独立节点。
5. **微风网络 / 一翻云 / SOGO云 / 全球云 / 灵猫网络 / 隐形人 / 暮光加速**
   - 各存在优惠码双版本（如一翻云 `yfy6666` vs `1FLYYUN`、隐形人 `yxr888` vs `moon80` + 24 元流量 `100GB` vs `144GB`）或价格口径差异，结账核对后更新 `brands.json`。

---

## 二、首批游戏加速器 20 字段受控对照实测队列（解除 `Not Tested` 状态）

拟开展环境：中国电信 / 中国联通 / 中国移动 3 条千兆有线家宽，晚高峰 **20:30–22:30** 同窗交替测试（A 裸连 vs B 加速，每轮 ≥15 分钟，保留原始 Telemetry 日志与 MTR 路径）：

- [ ] **P0-1**：网易 UU vs 雷神 vs 奇游 — 电信/联通/移动晚高峰《CS2》东京服 & 港服 20 字段对照实验
- [ ] **P0-2**：华南电信晚高峰主流专用游戏加速器（《Valorant》《Apex》）P50/P95/Jitter/丢包批次
- [ ] **P0-3**：主流跨境专线（如光速云 IEPL 节点）UDP 转发与主机 FullCone NAT 适配度专题实验
- [ ] **P0-4**：2026 年统一后端同协议（MiaoKo / 晚高峰 21:00）多品牌机场横向复测批次

---

## 三、待补全的稀疏单档品牌与搜索量数据

- **13 家单档报价品牌**：大佬云、宇宙云、极连云、光年梯、可信云、速界、闪电鼠、云界线、榴莲云、神行加速、环球梯、梯子云、边缘节点（补充多档月付/年付、客户端开放度与近期实测图）。
- **GSC / Bing Webmaster Tools 回流**：站点部署至 Apache 并提交 `sitemap-index.xml` 满 14–30 天后，导出真实曝光词与点击率，替换 `data/keywords/longtail-master.csv` 中的 `unverified` 字段并按真实搜索需求调度剩余 122 项三级 Backlog。
