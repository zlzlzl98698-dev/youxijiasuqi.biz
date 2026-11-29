---
title: "Shadowrocket（小火箭）iOS 添加订阅、分流配置与连不上排查完整指南"
description: "专为 iPhone / iPad 用户整理的 Shadowrocket 上手与排错手册：明确 App Store 美区付费属性与正版鉴别，涵盖订阅导入、配置分流、连通性测试及无法联网逐项修复。"
section: "guides"
subcategory: "ios-setup"
primaryKeyword: "Shadowrocket 添加订阅与排查"
secondaryKeywords: ["小火箭怎么添加订阅", "iPhone 小火箭连接不上怎么办", "Shadowrocket 全局路由设置"]
contentSystem: "tutorial"
dataStatus: "Vendor Data"
searchIntent: "How-to"
relatedBrands: []
upgradeStage: "new"
directAnswer: "在 iPhone / iPad 上配置 Shadowrocket（俗称小火箭）只需四步：① 仅通过官方 App Store（如美区等海外商店显示为付费应用，切勿轻信网页所谓免费破解企业签）下载正版；② 点击右上角 `+` 号，类型选 `Subscribe`，粘贴服务商订阅链接保存；③ 将“全局路由”设为 `配置（Config）` 避免国内流量绕路；④ 开启顶部连接开关并用“连通性测试”筛出可用节点。遇到连不上时，优先核对节点是否已选定、iOS 本地网络与 VPN 描述文件权限是否授予以及套餐是否到期。"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
relatedLinks:
  - { title: "Shadowrocket 客户端技术档案", href: "/clients/shadowrocket/" }
  - { title: "iPhone / iPad 客户端资料库（11 款）", href: "/clients/ios/" }
  - { title: "iOS 系统网络防断流设置教程", href: "/guides/ios-setup/" }
  - { title: "全部节点超时与订阅为空排查", href: "/troubleshooting/all-nodes-timeout-and-empty-subscription/" }
  - { title: "ChatGPT / Claude 地区报错排查", href: "/troubleshooting/chatgpt-claude-gemini-region-error-fix/" }
faq:
  - { q: "为什么中国大陆区 App Store 搜不到正版 Shadowrocket？", a: "受应用商店地区上架政策影响，Shadowrocket、Stash、Quantumult X 等工具目前仅在海外地区（如美区）App Store 上架，且为官方付费应用（具体价格以所属商店实时标价为准）。切勿登录陌生共享 Apple ID 到系统“设置 → iCloud”，以防设备被远程锁机。" }
  - { q: "有没有不花钱就能在 iOS 上用的正规开源客户端替代？", a: "有。本站 iOS 客户端库收录的 Hiddify、Karing、sing-box（SFI）等在海外商店提供免费官方版本，详情可在 /clients/ios/ 逐款对比协议与维护状态。" }
  - { q: "为什么 Shadowrocket 顶部开关打开了，状态栏也有 VPN 图标，却所有网页都打不开？", a: "最常见四个原因：① 忘记在节点列表点击选中某一个具体节点（左侧小黄点未亮）；② 所选节点本身超时或流量归零；③ 系统“设置 → 无线局域网”或蜂窝权限未允许 Shadowrocket 联网；④ 全局路由或远程分流配置损坏，可先切回默认配置验证。" }
  - { q: "全局路由里的“配置”“代理”“直连”“场景”分别是什么意思？", a: "日常使用强烈推荐选“配置（Config）”，即按分流规则实现国内直连、境外走节点；“代理（Proxy）”等同于全局强制走节点，仅用于短时排错；“直连（Direct）”全部不走代理；“场景（Scene）”可针对不同 Wi-Fi/蜂窝自动切换策略。" }
  - { q: "用 Shadowrocket 在 iPhone 上玩国际服手游需要注意什么？", a: "需在设置中确认 UDP 转发已开启且节点支持完整 UDP，同时关闭 iOS“无线局域网助理”与“低数据模式”防止 Wi-Fi 波动时切 5G 引发掉线；高竞技要求仍建议对比专用手游加速器。" }
howToSteps:
  - { name: "通过官方海外 App Store 获取正版", text: "确认开发者信息与正版图标后在 App Store 下载安装，严禁通过来历不明的网页企业证书安装盗版。" }
  - { name: "选择 Subscribe 类型导入订阅链接", text: "点击首页右上角加号，将类型切换为 Subscribe，在 URL 栏粘贴服务商通用订阅地址并保存。" }
  - { name: "设置全局路由为配置（Config）", text: "在首页将全局路由设为配置模式，避免国内视频与 iCloud 同步消耗跨境流量。" }
  - { name: "执行连通性测试并开启连接", text: "点击连通性测试筛选绿色有效延迟节点，单击选中目标节点后打开顶部总开关。" }
---

## 一、下载前的两条 iOS 安全铁律

由于 iOS 系统生态封闭，新手在获取 **Shadowrocket**（小火箭）时最容易栽在下载环节，动手前请先守住两条红线：

1. **绝不登录陌生共享 Apple ID 到系统设置（iCloud）**：如果使用外区账号，**只允许在 App Store 应用内右上角切换登录下载**，绝对不要在手机“设置”最顶部的 Apple ID / iCloud 处登录来历不明的账号，否则极易触发“查找我的 iPhone”远程锁机勒索。
2. **认准正版付费属性，警惕高仿山寨 App**：在美区等海外 App Store 中，正版 Shadowrocket 显示为付费应用（售价以商店实时显示为准，同类 Stash、Quantumult X 同样如此；若偏好免费开源，可查看 [iOS 客户端资料库](/clients/ios/) 中的 Karing、Hiddify 或 sing-box）。

---

## 二、四步完成 Shadowrocket 订阅导入与分流设置

### 步骤 1：导入订阅链接
1. 打开 Shadowrocket，点击右上角 **`+`** 号；
2. 将第一行 **类型** 从默认的 Shadowsocks 改为 **`Subscribe`**；
3. 在 **URL** 栏粘贴服务商提供的通用订阅地址（注意不要带多余汉字或前后空格），在 **备注** 填上服务商名字；
4. 点击右上角 **完成**，软件会自动联网拉取全部节点分组。

> 若点击完成后弹出空列表或报错，请先核查：该服务商是否仅限专属客户端（不开放第三方订阅）、套餐是否有效，或参考 [订阅返回为空全链路排查](/troubleshooting/all-nodes-timeout-and-empty-subscription/)。

### 步骤 2：开启自动后台更新订阅（可选但实用）
进入底部 **设置 → 订阅**，按需打开 **打开时更新**，这样节点 IP 轮换或新增地区时不必每次手动左滑刷新。

### 步骤 3：正确选择“全局路由”模式
回到首页中部找到 **全局路由**：

| 选项 | 流量策略 | 推荐程度 |
|---|---|---|
| **配置（Config）** | 国内直连 + 境外按规则分流 | **日常默认必选**，省流量且不影响微信/支付/国内 App |
| **代理（Proxy）** | 几乎全部流量走选定节点 | 仅用于临时排错，长期开会导致国内软件变慢与流量偷跑 |
| **直连（Direct）** | 全部直连不走节点 | 排查裸连基线时使用 |
| **场景（Scene）** | 按 Wi-Fi / 蜂窝名称自动切规则 | 多网络环境进阶玩家按需使用 |

### 步骤 4：测通选点与首次授权 VPN 描述文件
1. 点击首页 **连通性测试**，等待各节点右侧出现绿色毫秒数（若显示 `超时` 则该节点不可用）；
2. **单击选中**一个绿色低延迟节点（确保节点最左侧出现小黄点标记）；
3. 打开最顶部连接开关，首次使用会弹出 iOS 系统提示“Shadowrocket 想添加 VPN 配置”，点 **允许** 并通过 Face ID / 锁屏密码验证即可生效。

---

## 三、iPhone 小火箭连不上？五步快速排查清单

当开关已经变绿、右上角也出现了 `VPN` 图标，但打开目标网页或 App 依然转圈报错时，按以下顺序逐项检查：

1. **检查底部“配置”页的本地规则是否完整**：若之前导入过失效的第三方远程 `.conf` 分流规则，切回软件内置的 `default.conf` 并重启连接即可立即验证。
2. **检查延迟测试方式**：进入 **设置 → 延迟测试方法**，把默认的 `TCP` 改为 **`CONNECT`**（模拟真实代理连接测试），避免选到能通 TCP 端口但实际无法转发流量的假活节点。
3. **检查是否触发了 iOS 网络切网与低数据模式**：前往 [iOS 游戏与网络防断流教程](/guides/ios-setup/)，关闭“无线局域网助理”和 Wi-Fi 里的“低数据模式”。
4. **检查单个海外 App（如 ChatGPT / Claude）地区风控**：如果 Safari 打开普通外网正常，唯独 ChatGPT 或 Gemini 报错，说明代理已通但所用节点地区（如香港）不受该 AI 服务支持，切换至日本/新加坡/美国节点再测，详见 [AI 工具地区报错排查](/troubleshooting/chatgpt-claude-gemini-region-error-fix/)。
5. **重启 VPN 配置**：长按关闭顶部开关，进 iOS 系统“设置 → 通用 → VPN 与设备管理”确认没有残留其他冲突 VPN 配置处于“按需连接”状态。

---

## 四、使用习惯与省电提醒

- iOS 的 NetworkExtension 后台内存配额极其严格（常见上限仅几十 MB），因此**切勿导入包含数万条冗余正则的超大远程规则文件**，否则后台极易因内存溢出（OOM）导致隧道反复崩溃闪断；
- 手机玩外服手游前，若要改用专用手游加速器，务必先手动断开 Shadowrocket，避免两条 VPN 通道互相顶掉连接。
