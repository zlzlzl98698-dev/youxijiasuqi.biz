---
title: "如何使用路由追踪（Tracert / MTR / NextTrace）：从命令到瓶颈定位实战"
description: "手把手教学在 Windows、macOS 与 Linux 运行路由追踪，读懂 ASN、星号跳点、出国口拥堵与绕路特征。"
section: "guides"
subcategory: "windows-setup"
primaryKeyword: "如何使用路由追踪"
secondaryKeywords: ["tracert 教程","MTR 路由追踪"]
contentSystem: "tutorial"
dataStatus: "Vendor Data"
searchIntent: "How-to"
relatedBrands: []
upgradeStage: "upgraded"
directAnswer: "在 Windows 运行 `tracert -d <目标IP>`（macOS/Linux 运行 `traceroute -n <目标IP>`），逐跳观察延迟首次出现大幅阶跃的位置，即可区分瓶颈位于家庭内网、本省运营商、国际出口还是海外目标机房。"
publishedAt: "2026-11-29"
updatedAt: "2026-11-29"
relatedLinks:
  - { title: "Traceroute 路由追踪二级专题", href: "/diagnostics/traceroute/" }
  - { title: "如何查看游戏服务器路由", href: "/diagnostics/how-to-check-game-server-route/" }
  - { title: "游戏丢包率如何科学判断", href: "/diagnostics/how-to-measure-packet-loss/" }
  - { title: "CN2 与普通国际线路跳点鉴别", href: "/network-tech/cn2-vs-standard-international/" }
  - { title: "国内连日服延迟高怎么办", href: "/regions/china-to-japan-high-ping/" }
faq:
  - { q: "为什么路由追踪只测 3 个包不够看丢包？", a: "单次 tracert 每跳仅发 3 个探测包，偶然性太大；判断偶发丢包必须使用 WinMTR / MTR / pathping 进行上百次连续采样。" }
  - { q: "为什么追踪到第 6 跳和第 7 跳全是 `* * * 请求超时`，但后面又恢复了？", a: "这是核心骨干路由器关闭了 ICMP TTL 超时回应（常见于防火墙或安全隐藏策略），属于完全正常现象。只要后续跳点能继续到达终点，中间星号不代表断网也不代表丢包。" }
  - { q: "怎么知道我正在玩的那款游戏对局服务器 IP 是多少？", a: "在 Windows 进游戏对局后，按 Ctrl+Shift+Esc 打开任务管理器 → 性能 → 打开资源监视器 → 网络 → 网络活动，找到游戏主程序对应的远程 IP 地址即可（切忌直接拿官网域名去测）。" }
  - { q: "为什么 tracert 最后几跳一直是星号，游戏里却能正常打？", a: "许多海外游戏机房为了防扫描和抗 DDoS 攻击，直接禁用了 ICMP Ping 回应，因此普通 tracert 会在机房入口防火墙处停下；此时可改用 NextTrace 的 TCP 模式探测。" }
  - { q: "我开了游戏加速器，为什么跑 tracert 看到的还是绕美的普通路由？", a: "因为大多数 PC 游戏加速器默认采用进程级分流，只接管游戏主程序 `.exe` 的流量，系统命令行窗口 `cmd.exe`/`powershell.exe` 依然走本地宽带直连。" }
howToSteps:
  - { name: "获取真实目标服务器 IP", text: "通过游戏内信息或 Windows 资源监视器确认正在连接的游戏对局服 IP，避免误测套了国内 CDN 的官网域名。" }
  - { name: "使用 -d / -n 跳过反向域名解析执行追踪", text: "Windows 运行 tracert -d <IP>，macOS/Linux 运行 traceroute -n <IP>，大幅缩短探测等待时间。" }
  - { name: "按四段模型识别延迟阶跃与绕路", text: "对照内网、省网、国际出口、海外机房四段，找出延迟首次暴增或出现跨洲地理跳变的临界点。" }
  - { name: "结合 WinMTR / NextTrace 做连续丢包与 ASN 复验", text: "连续发送 100 个以上数据包，区分中间单跳限速伪丢包与延续至终点的真实链路丢包。" }
---

## 一、选对工具：三款路由追踪工具各自的最佳用法

新手排查网络延迟与绕路，最容易犯的错是只跑一次系统默认 `tracert` 看一眼有星号就慌了。按你的目标精准选工具：

| 工具 | 平台支持 | 最适合解决什么问题 | 一句话上手建议 |
|---|---|---|---|
| **系统自带 `tracert` / `traceroute`** | 全平台免安装 | 30 秒看大致路径与是否绕洲 | 务必加 `-d`（Win）或 `-n`（Mac/Linux）跳过慢速域名反查 |
| **WinMTR / `mtr`** | Windows / macOS / Linux | 连续发送 100+ 包，揪出晚高峰持续真丢包 | 盯紧“从哪一跳开始丢包并一路延续到终点” |
| **NextTrace** | 全平台开源 CLI | 直接显示每跳城市、运营商与骨干 AS（163/CN2/4837/CMI） | 排查电信/联通/移动出海路线与绕美最直观 |

---

## 二、实战命令模板（复制即用）

```powershell
# 1. Windows 原生快速追踪（把 1.1.1.1 替换为你查到的游戏服 IP）
tracert -d 1.1.1.1

# 2. Windows 原生连续统计丢包（耗时约 2–4 分钟，适合无 WinMTR 时应急）
pathping -n -q 30 1.1.1.1
```

```bash
# 3. macOS / Linux 原生快速追踪
traceroute -n 1.1.1.1

# 4. NextTrace 直观展示地理位置与 AS 号（需提前安装 NextTrace）
nexttrace 1.1.1.1
```

---

## 三、看懂路由表的四段拆解法（以典型“连日服绕美”为例）

当你拿到一份 12–16 跳的追踪结果时，不要逐行发蒙，把它切成四个清晰的物理区段逐段验收：

### 第 1 段（第 1–2 跳）：家庭内网与小区接入
- **典型 IP**：`192.168.1.1`、`100.64.x.x`
- **健康标准**：有线 ≤1ms，优质 5GHz Wi-Fi ≤5ms，0% 丢包。
- **异常定位**：如果第 1 跳就已经飘到 25ms 或出现超时，**立刻停止怀疑运营商**，先换网线、改 5GHz 或重启过热路由器。

### 第 2 段（第 3–6 跳）：省内城域网 → 国际出口枢纽（北/上/广）
- **典型特征**：电信常现 `202.97.*.*`（163 骨干）或 `59.43.*.*`（CN2）；联通见 `219.158.*.*`（4837）；移动见 `221.183.*.*`（CMI）。
- **健康标准**：延迟随省际距离平滑爬升至 10–40ms。
- **异常定位**：如果刚到省际出口延迟就骤增 80ms 且连续丢包，说明本省宽带或国内互联出口正处于重度晚高峰拥堵。

### 第 3 段（第 7–10 跳）：海底光缆出海段（绕路现形处！）
- **正常直飞东京**：出海下一跳直接落在东京（Tokyo），延迟只增加 25–40ms（例如从上海 15ms 跳到东京 48ms）。
- **典型绕美翻车**：本想去东京，第 8 跳突然出现洛杉矶/圣何塞（`Los Angeles` / `San Jose`），延迟一跃冲上 **155–180ms**，第 11 跳再横跨太平洋飞回东京飙到 **240ms+**！遇到这种绕路，靠改 DNS 或升级千兆宽带绝对治不好，必须调整区服或使用优化路由。

### 第 4 段（末尾跳点）：海外游戏机房防火墙
- **正常特征**：部分大厂游戏服禁 ICMP，最后两跳全星号属于安全防护，结合游戏内实时 RTT 即可交叉验证。

---

## 四、读懂 MTR 报告的铁律：绝不把“伪丢包”当故障

使用 WinMTR 连续发 100 个包后，对比下面两种截然不同的丢包图样：

- **图样 A（假警报 · 中间路由器 ICMP 限速）**：第 5 跳 Loss 显示 `35%`，但第 6、7、8 跳直到终点服务器 Loss 全部为 **`0%`** → **网络完全正常**，只是第 5 跳核心路由器出于安全策略懒得回复你的探测包。
- **图样 B（真故障 · 真实链路丢包）**：第 7 跳 Loss 突然变成 `6%`，紧接着第 8、9、10 跳以及最终目标服务器 Loss 全部维持在 **`6%–8%`** → **100% 锁定瓶颈就在第 6 跳与第 7 跳之间的链路！**

掌握这套四段拆解与真伪丢包鉴别法后，你就可以配合 [网速正常但游戏丢包排错手册](/troubleshooting/packet-loss-with-normal-speed/) 精准定位 95% 以上的网络疑难杂症。

---

## 五、实战案例逐行读图：一份典型异常路由表长什么样？

光看文字规则容易晕，下面用两份脱敏简化后的追踪样本，展示如何一眼读出真实瓶颈所在：

### 样本 1：华东电信裸连日服（典型绕美西翻车）

```text
 1    <1 ms   <1 ms   <1 ms  192.168.1.1         [家庭内网健康]
 2     3 ms    2 ms    3 ms  100.64.xx.xx        [城域网接入正常]
 3     9 ms   10 ms    9 ms  202.97.xx.xx        [ChinaNet 163 骨干]
 4    16 ms   15 ms   16 ms  202.97.xx.xx        [上海国际出口]
 5   158 ms  160 ms  159 ms  losangeles.xx.net   [异变！先飞去美国洛杉矶]
 6   242 ms  245 ms  244 ms  tokyo.game.xx       [再从美西跨洋折返东京]
```

**判定结论**：第 1–4 跳内网与省网完全正常，但第 5 跳开始去往 `losangeles` 绕行跨太平洋，造成基础 RTT 直接虚高 **180ms+**。此类问题与本地网线、电脑网卡、DNS 设置完全无关。

### 样本 2：晚高峰国际出口真实拥堵（非绕路但持续丢包）

```text
Host                      Loss%   Snt   Last   Avg  Best  Wrst
1. 192.168.1.1             0.0%   100      0     0     0     1
2. 100.64.xx.xx            0.0%   100      3     3     2     7
3. 202.97.xx.xx            0.0%   100     12    14    10    24
4. 202.97.国际出口         6.0%   100     42    58    28   136
5. tokyo-edge.xx           6.0%   100     72    89    54   178
6. target-game-server      7.0%   100     75    91    56   182
```

**判定结论**：路线没有绕美，平均基线也还在 `89ms`，但从 **第 4 跳开始出现 `6.0%` 丢包**，并且第 5、6 跳终点均维持在 **`6%–7%`**，同时 `Best`（56ms）与 `Wrst`（182ms）跨度剧烈拉大。这说明物理路径没错，但民用国际出口在晚高峰已经严重排队过载。

---

## 六、进阶技巧：避开游戏进程分流与防火墙假阴性

1. **为什么开了加速，命令行 `tracert` 看到的依然是原来的高延迟？**
   - 绝大多数 PC 加速器工作在驱动分流/进程劫持模式（仅接管游戏 `.exe` 或其发起的 UDP 端口），而你手敲的 `cmd.exe` / `powershell.exe` 默认走直连。此时直接跑 `tracert` 测出的是**裸连基线**，而非加速隧道链路。如果想要观察加速后某条中转入口节点的实际到达质量，需排查加速客户端日志展示的入口节点 IP 链路，或在全局 TUN 验证模式下单独比对前 3 跳本地入网开销。
2. **游戏服务器禁 ICMP 时怎么抓真实通断与跳点？**
   - 许多海外大厂对局服务器会在边缘防火墙屏蔽标准 ICMP Echo，导致系统自带 `tracert` 在最后 2–3 跳停在 `* * *`；可使用开源 `NextTrace` 开启 **TCP SYN 探测（`nexttrace -T -p 443 <IP>`）或 UDP 探测模式（`nexttrace -U <IP>`）**，穿透常见 ICMP 防火墙拿到真实机房落点。
3. **先查真实对局 IP 再跑追踪，千万别测官网域名**：
   - 比如测 `playvalorant.com` 或 `steampowered.com` 往往命中了国内边缘加速或 Cloudflare 泛播节点，必须先按照 [用资源监视器查游戏服务器 IP](/diagnostics/find-game-server-ip-resource-monitor/) 抓出战斗主程序正连的远程 UDP/TCP 地址，追踪结果才具备排错价值。

<div class="text-xs text-slate-500 mt-4">相关指南：[如何查看游戏服务器路由](/diagnostics/how-to-check-game-server-route/) · [用资源监视器查游戏服务器 IP](/diagnostics/find-game-server-ip-resource-monitor/)</div>
