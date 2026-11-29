# 品牌与实测资料审计报告（BRAND-DATA-AUDIT）

- 审计日期：2026-11-29
- 审计范围：`source-materials/` 全部文本资料、测速实测包与图片素材
- 审计原则：严格区分 `Measured Data`、`Vendor Data`、`Historical Data`、`Not Tested`、`Pending Verification` 与 `Conflict`；禁止编造价格、延迟、带宽、解锁结果或游戏加速效果；禁止将推广注册链接冒充官方网站。

---

## 一、原始素材清单审计

| 文件/目录 | 位置 | 审计结果 | 备注 |
|---|---|---|---|
| 主推光速云品牌信息.txt | `source-materials/` | 已完整读取（84行） | 发现轻量版流量存在 59GB / 69GB 冲突 |
| 推广机场品牌清单.txt | `source-materials/` | 已完整读取（1257行） | 扫描正文、完整数据表及尾部追加4家品牌，去重后共 **32 家独立跨境网络服务品牌** |
| 第三方代理客户端.txt | `source-materials/` | 已完整读取（107行） | 覆盖 Windows / Android / iOS / macOS / Linux / OpenWrt 6 大平台共 **24 款独立客户端** |
| 机场品牌图表样式.txt | `source-materials/` | 已完整读取（106行） | 提取 Dark Network Observatory + Infrastructure Dashboard 视觉规范 |
| 内容矩阵.txt | `source-materials/` | 已完整读取（179行） | 明确品牌库筛选、内容大纲、SEO/GEO 规范与核实边界 |
| speedtest-pack (V2) | `source-materials/speedtest-pack/` | 已解压核验 | `speedtest-manifest.json` 含 16 张 2026-08-11 批次 PNG；另发现未写入 manifest 的 `微风-节点测速实测.png`、`无忧链接.jpg`、`无忧链接2.jpg` |
| 光速云测试图解锁图 | `source-materials/guangsuyun-images/` | 已逐张读取核验 | 5 张 2026-08-19 文件名 MiaoKo 测试截图（3张 SS 普通测速+解锁，2张 VLESS/AnyTLS 9Gbps 测速与基础流媒体） |

---

## 二、32 家跨境网络服务品牌去重与冲突汇总

去重说明：原文中 `Firefly`（#8）与文末历史记录 `Firefly 萤火虫` 为同一品牌不同版本记录，已合并至同一 slug `firefly`，并完整保留两个版本的历史记录与推广链接冲突，未做自动覆盖。

### 关键数据冲突清单（标记为 `Conflict`）

| 品牌 | Slug | 冲突字段 | 记录 A | 记录 B | 处理方式 |
|---|---|---|---|---|---|
| 光速云 | `guangsuyun` | 轻量版月流量 | 59GB/月（主推文件第8行：年付折合约8元/月，59GB） | 69GB/月（主推文件第26行 & 清单第23行：99元/年，69GB/月） | 标记 `Conflict`，页面同时展示两条记录 |
| 光速云 | `guangsuyun` | 协议字段 | 品牌资料标注 VLESS | 2026-08-11 及 2026-08-19 3张截图显示 Shadowsocks；另2张显示 VLESS / AnyTLS | 如实标注多协议记录差异 |
| Firefly | `firefly` | 重复条目 & 推广链接 | `https://vip02.fireflyaff.com/#/?code=2n7VURre`（清单#8 & 数据表） | `https://vip02.fireflyaff.com/#/?code=jTp9wSgZ`（2026-08-09 历史记录） | 合并品牌档案，标记 `Conflict`，双链接保留待人工核验 |
| 云界线 | `yunjiexian` | 推广链接 & URL格式 | `https://qwerty.yunjiexianaff.com/?code=aycnwNUi`（正文第803行，缺 `#/`） | `https://qwerty.yunjiexianaff.com/?code=HBaZ91c6`（数据表第988行，缺 `#/`） | 标记 `Conflict`，双链接保留，不擅自选用或改写 |
| 灵猫网络 | `lingmao` | 优惠码 & 月付入门价 | 基础数据：`lmao888`，19元/月 150GB | 详情区：`lingmao`（8折），月付Small ¥25/150GB，起步¥7.1/月起 | 标记 `Conflict`，保留双版本 |
| SOGO云 | `sogo` | 优惠码 | 详情区：`SOGO10000`（9折） | 数据表：`sss777` | 标记 `Conflict`，保留双版本 |
| 一翻云 | `yifan` | 优惠码 | 基础数据 & 数据表：`yfy6666` | 介绍文案：`1FLYYUN`（9折） | 标记 `Conflict`，保留双版本 |
| 全球云 | `quanqiu` | 优惠码 & 起始价 | 详情区：`qq88`（8折），起步¥20/月（但套餐含¥99/年轻量版） | 数据表：`qqy7777` | 标记 `Conflict`，保留双版本 |
| 隐形人 | `yinxingren` | 优惠码 & 流量 | 基础数据 & 数据表：`yxr888`，24元/月 100GB | 详情区：`moon80`（8折），白银纪元 ¥24 / 144GB/月 | 标记 `Conflict`，保留双版本 |
| 微风网络 | `weifeng` | 年付价格 & 流量 | 基础数据：年付约7元/月 50GB/月 | 套餐表：清风 ¥137/年 100GB/月（约¥11.42/月） | 标记 `Conflict`，保留双版本 |
| 暮光加速 | `muguang` | 优惠码 | 基础数据 & 数据表：`muguang5555` | 介绍文案：“目前没有查到公开的优惠码信息” | 标记 `Conflict` |
| 榴莲云 | `liulianyun` | 链接格式 & 协议 | 链接缺少 `#` 前斜杠（`com#/?code=...`） | 协议字段原文未提供 | 保留原链接，协议标 `Pending Verification` |
| 环球梯 | `huanqiuti` | 链接格式 | 链接缺少 `#/`（`com/?code=9I4KRNPH`） | 与同类同系链接格式不同 | 保留原链接，标注格式提醒 |
| 小明Cloud | `xiaoming` | 测速表格异常 | 2026-10-19 测速数据与光速云完全一致（香港22ms/529Mbps等） | 疑似资料整理时误贴 | 标记 `Pending Verification`，禁止当作独立实测结论 |
| 浪网 | `langwang` | 套餐流量遮挡 | 入门档流量记为“截150G” | 原资料标注未实测 | 标记 `Historical Data` / `Not Tested` |
| 宇宙云 | `yuzhou` | 套餐表缺失 | 仅存历史起价 ¥96/年 | 无完整当期套餐表 | 标记 `Historical Data` / `Pending Verification` |

---

## 三、实测证据边界与游戏加速区分原则

1. **跨境节点测速 ≠ 游戏加速实测**：
   - `speedtest-pack` 中的 16 张清单截图及未入清单的 `微风-节点测速实测.png`、`无忧链接.jpg`/`无忧链接2.jpg`，均属于**跨境代理节点吞吐与 RTT 快照（单日、不同时间点、不同工具版本）**，状态按 `Measured Data` + `review-required` 呈现。
   - `guangsuyun-images/` 中的 5 张 MiaoKo 截图记录了长沙电信 / 广西移动 / 河北联通 2Gbps 与珠海联通 9Gbps 下的测速、流媒体及 OpenAI/Gemini/Steam 货币区识别情况，同样属于**跨境代理节点快照**。
   - **全部 32 家机场品牌的游戏加速适配状态统一标记为 `Not Tested`**（尚未执行同设备、同运营商、同游戏服务器的加速前后 ICMP/UDP 抖动、丢包与 Ping 对照测试），绝不宣称任何机场可降低指定游戏 Ping。
2. **游戏加速器品牌独立分类**：
   - 网站第一主题为游戏加速器，专设 `src/data/accelerators.json` 与 `/network-services/game-accelerators/` 收录独立游戏加速器产品档案，与跨境网络服务（机场）严格分库、分价格表、分页面展示。
3. **可信云测速日期复核项**：
   - `可信云-节点测速实测.png` 底部完整公历日期未清晰展示，沿用 manifest 标注 `date-inferred-from-batch-time-visible-in-image`，已标 `Pending Verification`。
