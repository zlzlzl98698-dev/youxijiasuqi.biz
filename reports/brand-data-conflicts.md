# 品牌资料可信度与冲突审计报告（brand-data-conflicts）

- 审计范围：全部 32 家去重跨境网络服务品牌 + 6 家专用游戏加速器档案
- 发现存在原始多源冲突（`Conflict`）的品牌：**12 家**
- 资料稀疏（仅 1 档报价记录、严格按反注水原则精评不凑字）的品牌：**12 家**
- 游戏用途实测状态：全部 32 家跨境服务与 6 家专用游戏加速器统一诚实标注 **`Not Tested`**。

## 全部已记录原始冲突明细（双源保留，0 静默覆盖）

| 品牌 | 商业页 / 评测页 | 冲突字段 | 记录 A | 记录 B | 审计处理 |
|---|---|---|---|---|---|
| 光速云 | `/reviews/guangsuyun/` | 轻量版月流量额度 | 59GB/月（主推光速云品牌信息.txt 第 8 行：年付折合约 8 元/月，59GB） | 69GB/月（主推光速云品牌信息.txt 第 26 行 & 推广机场品牌清单.txt 第 23 行：99元/年，69GB/月） | 标记为 Conflict，下单前请以结算页实时显示流量额度为准。 |
| 光速云 | `/reviews/guangsuyun/` | 协议标注差异 | 品牌文档标注协议为 VLESS | 2026-08-11 与 2026-08-19 部分实测截图显示 Shadowsocks，另两张截图显示 VLESS 及电信 AnyTLS | 实际订阅可能随客户端或节点分组下发多协议，以实测导入结果为准。 |
| 暮光加速 | `/reviews/muguang/` | 优惠码状态 | 基础数据与汇总表记录优惠码 muguang5555 | 介绍文案称“目前没有查到公开的优惠码信息” | 标记 Conflict，下单前建议实测输入或咨询客服。 |
| 微风网络 | `/reviews/weifeng/` | 入门年付价格与流量 | 基础数据称“年付约7元/月 50GB/月” | 套餐表为“清风 (Breeze) ¥137/年 100GB/月（折算约 ¥11.42/月）” | 标记 Conflict，双记录并列展示，以实时结算页为准。 |
| 小明Cloud | `/reviews/xiaoming/` | 测速数据与解锁区块异常重复 | 清单第 243–254 行数值（香港22ms/529Mbps 等）与光速云第 31–42 行逐字完全一致 | 无独立 2026-08-11 实测包截图 | 审计标记为 Pending Verification，不采信该表作为小明Cloud实测成绩。 |
| 无忧链接 | `/reviews/wuyou/` | 客户端接入模式变更 | 汇总表记“订阅无需转换” | 正文称“2026 年 10 月起直接用官方专属客户端，不用折腾订阅” | 标记 Conflict，若需第三方订阅请先向客服核实。 |
| Firefly（萤火虫） | `/reviews/firefly/` | 重复条目与推广链接冲突 | https://vip02.fireflyaff.com/#/?code=2n7VURre（#8 条目与汇总表） | https://vip02.fireflyaff.com/#/?code=jTp9wSgZ（文末 2026-08-09 历史记录 Firefly 萤火虫） | 已合并同名档案并标记 Conflict，两个推广代码均保留，未做自动覆盖，待运营人工确认唯一有效链接。 |
| 灵猫网络 | `/reviews/lingmao/` | 优惠码冲突 | lmao888（基础数据与汇总表） | lingmao（详情区，标注8折且年付小包不适用） | 保留双版本并标记 Conflict。 |
| 灵猫网络 | `/reviews/lingmao/` | 月付起步价冲突 | 基础数据称 19元/月 150GB/月 | 套餐表为“灵猫·月付Small ¥25/月 150GB” | 标记 Conflict，以实时结算页为准。 |
| 一翻云 | `/reviews/yifan/` | 优惠码冲突 | yfy6666（基础数据与汇总表） | 1FLYYUN（介绍文案，标注 9 折） | 保留双版本并标记 Conflict。 |
| SOGO云 | `/reviews/sogo/` | 优惠码冲突 | SOGO10000（详情区，标注 9 折） | sss777（汇总表） | 标记 Conflict，双记录保留。 |
| 全球云 | `/reviews/quanqiu/` | 优惠码与起步价口径冲突 | 详情区记录 qq88（8折）、起步价 ¥20/月，但套餐表含 ¥99/年轻量版（59GB） | 汇总表记录 qqy7777 | 标记 Conflict，双优惠码保留，价格以实时结算页为准。 |
| 云界线 | `/reviews/yunjiexian/` | 推广链接版本与格式双重冲突 | https://qwerty.yunjiexianaff.com/?code=aycnwNUi（正文第 803 行） | https://qwerty.yunjiexianaff.com/?code=HBaZ91c6（汇总表第 988 行） | 两版均缺少 `#/` 片段且推广码完全不同，本站保留双记录并标 Conflict，未擅自择一覆盖。 |
| 隐形人 | `/reviews/yinxingren/` | 优惠码冲突 | yxr888（基础数据与汇总表） | moon80（详情区，标注 8 折） | 保留双版本并标 Conflict。 |
| 隐形人 | `/reviews/yinxingren/` | 24元月付流量口径 | 基础数据记 24元/月 100GB/月 | 套餐表为“白银纪元 ¥24/月 144GB/月” | 标记 Conflict，以结算页为准。 |
