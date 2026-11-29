import type { SecondaryTopicData } from './types';

export const TROUBLESHOOTING_L2: SecondaryTopicData[] = [
  {
    section: 'troubleshooting',
    slug: 'high-ping',
    seoTitle: '游戏延迟高怎么办专题：四层定位法解决路由绕美、本地占网与晚高峰飙 Ping',
    seoDescription: '标准化排查游戏延迟高故障：从局域网设备抢网、宽带跨省绕路、晚高峰出口拥堵到区服物理距离，逐层给出检查命令与解决步骤。',
    h1: '游戏延迟高排查手册（高 Ping 四层定位）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏延迟高怎么办',
    longTailKeywords: ['游戏 Ping 突然变高', '外服游戏高延迟修复', '晚高峰游戏延迟高'],
    searchIntent: '快速找出游戏延迟突然飙升的根因并解决',
    keywordBoundary: '本页聚焦持续高 Ping 与突增高延迟的排错 SOP；单纯延迟指标科普见 /diagnostics/ping-test/，丢包排错见 /troubleshooting/packet-loss/。',
    directAnswer: '遇到游戏延迟高，先按“物理距离 → 本地局域网 → 运营商路由 → 游戏服务器”四层排查：若连本地路由器网关都 >5ms，先查 Wi-Fi 干扰与后台上传占网；若网关正常但仅晚高峰或仅海外服高 Ping，用路由追踪确认是否绕道美国或国际出口拥堵，再通过换区服或专用游戏加速器修正路由。',
    sections: [
      {
        id: 'high-ping-sop',
        heading: '一、五分钟定位高延迟责任层的标准流程',
        paragraphs: ['不要一上来就盲目重启电脑或乱改注册表，按以下四步对照表直接锁死病灶：'],
        table: {
          headers: ['排查步骤', '实测异常表现', '根因判断', '对应解决动作'],
          rows: [
            ['1. Ping 本地网关 50 次', '波动 >10ms 或出现请求超时', 'Wi-Fi 干扰、网线坏或路由器过载', '换网线、切 5GHz、重启过热光猫路由器'],
            ['2. 任务管理器查网络占用', '上行持续跑满几十 Mbps', '云盘/更新/直播引发 Bufferbloat', '暂停上传进程、限速下载、路由器开 SQM'],
            ['3. 对比国内 Ping 与外服 Ping', '国内 20ms，外服暴涨至 180ms+', '跨境路由绕美或晚高峰 163 拥堵', '核实目标区服、启用专用游戏加速器对照测试'],
            ['4. 查看游戏官方状态与同区队友', '全员集体高 Ping', '游戏机房维护或遭受攻击', '等待官方修复或临时切换邻近区服'],
          ],
        },
      },
      {
        id: 'high-ping-verify',
        heading: '二、处理完成后的结果验证标准',
        paragraphs: [
          '任何修改完成后，请进入游戏训练场或自定义房间观察至少 5 分钟实时延迟曲线：确认中位延迟回落至目标区服物理合理区间（如港服 20–55ms、日服 40–75ms），且无周期性尖峰跳变，才算真正排除故障。',
        ],
      },
    ],
    relatedLinks: [
      { title: '突然跳 Ping 怎么修复', href: '/troubleshooting/sudden-ping-spike-fix/', note: '专攻平时正常、对局中突然飙红的尖峰问题。' },
      { title: 'Ping 延迟忽高忽低排查', href: '/troubleshooting/unstable-ping-troubleshooting/', note: '治理持续大幅摆动的高抖动环境。' },
      { title: '国内连日服延迟高怎么办', href: '/regions/china-to-japan-high-ping/', note: '典型绕美案例拆解。' },
    ],
    backlogTopics: [
      { title: '同一局域网多台电脑同时打游戏互相拉高延迟的队列排查', keyword: '宿舍两人打游戏延迟高', intent: '多人场景', priority: 'P1' },
    ],
    faq: [
      { q: '为什么昨天玩日服 55ms，今天突然固定 170ms 且非常稳？', a: '非常稳的高延迟几乎肯定是“路由绕路”了（如原本直飞东京的路由临时切换成了经美西绕回），可用 `tracert` 核实，并尝试切换加速器线路或等运营商路由恢复。' },
      { q: '开着浏览器看直播会不会让游戏延迟变高？', a: '单看低码率直播一般不会；但若同时开着多个 4K 直播流或网页 P2P 加速插件疯狂偷跑上行，会直接推高延迟与抖动。' },
      { q: '重启光猫真的能偶尔把高 Ping 变回正常吗？', a: '是的。重启光猫重新 PPPoE 拨号会获取新公网/城域网 IP，偶尔能换出拥堵的 BRAS 池或解除光猫内存积压。' },
    ],
    dataNote: '本排错手册遵循由近及远的分层隔离原则，适用 PC、手机与主机全场景。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'packet-loss',
    seoTitle: '游戏丢包怎么办专题：从网线氧化、Wi-Fi 衰减到跨境链路丢包逐层修复',
    seoDescription: '解决游戏吞子弹、按技能无响应、人物瞬间回弹等丢包顽疾：提供物理层、局域网层、运营商层与加速节点层的完整检查步骤。',
    h1: '游戏丢包排查手册（吞操作与回弹修复）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏丢包怎么办',
    longTailKeywords: ['游戏上行丢包解决', '游戏丢包人物拉回', '玩游戏丢包怎么排查'],
    searchIntent: '查明并根除导致游戏体验崩坏的丢包来源',
    keywordBoundary: '本页聚焦丢包故障的实操修复流程；丢包测量与 MTR 伪丢包识别方法见 /diagnostics/packet-loss-test/。',
    directAnswer: '游戏丢包排查切忌跳过物理层直接怪运营商：先插网线 Ping 网关 100 次看内网是否 0 丢包；若内网就丢包，更换老化网线、关闭网卡节能或排查过热路由器；若内网 0 丢包而仅外服丢包，检查后台上行是否被打满，再排查运营商 UDP 限速或更换未超售的加速节点。',
    sections: [
      {
        id: 'loss-checklist',
        heading: '一、六大高频丢包元凶排查顺序',
        paragraphs: ['按出现概率从高到低逐项排除，通常前四步就能解决 80% 的个人丢包问题：'],
        bullets: [
          '无线穿墙与蓝牙共振：2.4GHz Wi-Fi 隔墙或同开蓝牙耳机最易造成 2%–10% 随机上行丢包，换有线或独立 5GHz 立即验证；',
          '劣质网线与松动水晶头：扁平线或弯折受损网线会产生隐性 CRC 错包，换一根正规超五类/六类圆线对照；',
          '光猫弱电箱过热与光衰异常：夏季光猫烫手或光纤弯曲过度（收光低于 -27dBm）会引发间歇性成片丢包；',
          '家庭上行被偷偷打满：检查手机相册云同步、网盘 P2P、NAS 上传或电视盒子暗刷上传；',
          '网卡节能与虚拟网卡打架：禁用 EEE 节能，卸载未用的代理虚拟网卡；',
          '晚高峰跨境出口拥堵：表现为白天 0 丢包、晚 20:00–23:00 固定丢包，须更换更优路线节点或专业游戏加速器。',
        ],
      },
    ],
    relatedLinks: [
      { title: '网速正常但游戏丢包深度排错', href: '/troubleshooting/packet-loss-with-normal-speed/', note: '解释为何测速正常仍频繁丢包。' },
      { title: '丢包率测试专题（识破伪丢包）', href: '/diagnostics/packet-loss-test/', note: '区分上下行丢包与中间路由限速。' },
      { title: '有线网络优化教程', href: '/guides/ethernet-optimization/', note: '根治物理线材与光猫瓶颈。' },
    ],
    backlogTopics: [
      { title: '家庭光纤光衰值查询与联系运营商上门熔接检修指南', keyword: '宽带光衰排查', intent: '物理检修', priority: 'P1' },
    ],
    faq: [
      { q: '为什么游戏内显示 0% 丢包，但感觉还是吞子弹？', a: '部分游戏客户端的丢包统计刷新周期较长（如 5 秒平均），短暂瞬时丢包或严重 Jitter 抖动、甚至服务端 Tickrate 波动同样会造成类似手感。' },
      { q: '换一个加速器节点丢包就好了，说明原来那个节点坏了吗？', a: '说明原节点对应的国内入口或跨境隧道在该时段发生了拥堵、超售或临时线路波动，多备 1–2 个同区服优质节点切换是常规做法。' },
      { q: '光猫里显示的“CRC 错包/FEC 纠错”一直在涨说明什么？', a: '说明入户光纤或网口物理信号质量存在硬件劣化，需联系宽带装维检查光纤接口清洁度与收光功率。' },
    ],
    dataNote: '请结合网关 100 包连续测试与游戏内上下行丢包监视器共同判断。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'lag-stutter',
    seoTitle: '游戏卡顿怎么办专题：精准区分网络拉回（Rubberbanding）与本地掉帧（FPS Drop）',
    seoDescription: '彻底分清“网络卡顿”还是“电脑/手机硬件掉帧”：对比画面冻结与人物拉回症状，给出双线定位指标与对应修复方案。',
    h1: '游戏卡顿排查手册（网络卡顿 vs 硬件掉帧）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏卡顿怎么办',
    longTailKeywords: ['区分网络卡顿和掉帧', '游戏人物瞬移拉回', '游戏一卡一卡的怎么办'],
    searchIntent: '准确判断游戏卡顿源于网络还是本机硬件并解决',
    keywordBoundary: '本页聚焦“帧率卡顿 vs 网络回弹”的精准分诊；确认是纯网络问题后按 /troubleshooting/high-ping/ 或 /troubleshooting/packet-loss/ 深入处理。',
    directAnswer: '玩家口中的“卡顿”其实混杂了两种截然不同的故障：如果整个画面瞬间静止、鼠标转视角都拖影且帧率（FPS）骤降，那是**本机硬件/着色器编译/显存爆满掉帧**，换再贵的加速器也没用；如果画面依然 144 帧流畅转动，但人物跑两步就被弹回原点、敌人原地跑步后瞬移，才是典型的**网络抖动或丢包卡顿（Rubberbanding）**。',
    sections: [
      {
        id: 'net-vs-fps',
        heading: '一、十秒肉眼分诊表：网络卡顿 vs 本地硬件掉帧',
        paragraphs: ['同时打开游戏内置的“FPS 帧时间曲线”和“Ping/丢包曲线”，卡顿发生那一瞬间看哪条线尖峰即可 100% 确诊：'],
        table: {
          headers: ['观察现象', '网络卡顿（Lag / Rubberbanding）', '本地硬件卡顿（FPS Drop / Stutter）'],
          rows: [
            ['转动视角/鼠标响应', '视角丝滑顺畅，UI 动画正常', '整个画面冻结或严重掉帧卡壳'],
            ['人物与交互表现', '往前走被拉回、开枪延后出伤害、敌人瞬移', '所有物体包括自己视角同时凝固半秒'],
            ['单机模式/离线训练场', '完全不卡，仅连线上对局才卡', '离线单机一样卡顿掉帧'],
            ['排查方向', 'Wi-Fi 干扰、上行占网、跨境路由与节点', '显卡驱动、着色器预载、温度降频、内存/硬盘读写'],
          ],
        },
      },
      {
        id: 'hybrid-stutter',
        heading: '二、小心第三种“伪装成网络卡的本机问题”',
        paragraphs: [
          '当电脑 CPU 被杀毒全盘扫描、系统更新解压或后台录屏软件吃满 100% 时，不仅游戏会掉帧，操作系统调度网卡收发数据包也会被延迟，导致游戏内同时出现 FPS 暴跌和 Ping 值暴涨。排查时务必同步观察任务管理器的 CPU 与磁盘占用。',
        ],
      },
    ],
    relatedLinks: [
      { title: '路由器导致游戏卡顿排查', href: '/troubleshooting/router-causing-game-lag/', note: '排查老旧路由内存泄漏与高负载拖慢。' },
      { title: '网络抖动（Jitter）专题', href: '/diagnostics/jitter-test/', note: '理解为何抖动引发画面发黏与拉回。' },
      { title: 'Windows 游戏网络设置教程', href: '/guides/windows-setup/', note: '清理后台高占用的系统服务。' },
    ],
    backlogTopics: [
      { title: '笔记本与手机边充电边玩游戏触发过热降频与无线芯片掉速排查', keyword: '过热降频 游戏卡顿', intent: '设备排错', priority: 'P2' },
    ],
    faq: [
      { q: '为什么游戏一进团战放技能就卡，平时走路不卡？', a: '绝大多数是本机 CPU/显卡在特效密集时帧时间飙升（硬件掉帧）；少数情况是团战瞬间同步数据包激增，叠加本就临界崩溃的弱 Wi-Fi 引起。看团战瞬间 FPS 是否暴跌即可分辨。' },
      { q: '网速和配置都很好，游戏装在机械硬盘里会导致联机卡顿吗？', a: '会！现代大型网游实时流式加载地图贴图，机械硬盘随机读写慢会造成明显瞬间卡屏，强烈建议将主力游戏移至 NVMe/SATA 固态硬盘。' },
      { q: '买游戏加速器能提高游戏帧率（FPS）吗？', a: '不能！加速器只优化网络传输路径，无法提升显卡或处理器算力。' },
    ],
    dataNote: '诊断建议结合游戏内置帧时间（Frame Time）与网络延迟双监视器观察。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'disconnection',
    seoTitle: '游戏频繁掉线排查手册：定位 PPPoE 重拨、NAT 超时、网卡断流与线路瞬断',
    seoDescription: '解决玩着玩着突然断开连接、隔几十分钟必掉一次等顽疾：区分全屋断网、单机网卡断流与单游戏会话被踢的完整排错清单。',
    h1: '游戏频繁掉线排查手册（断流与重连定位）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏频繁掉线',
    longTailKeywords: ['玩游戏每隔一段时间掉线', 'Wi-Fi 瞬断掉线', 'PPPoE 定时重拨'],
    searchIntent: '彻底找出导致游戏中途反复断线的真凶',
    keywordBoundary: '本页聚焦已连上对局后中途突然断开的排查；根本连不进服务器见 /troubleshooting/connection-failed/。',
    directAnswer: '游戏掉线排查第一步是判断“断网范围”：若掉线瞬间手机与同屋电脑一起断网，罪魁祸首是光猫/路由器过热重启、光纤松动或运营商 48 小时 PPPoE 强制重拨；若全屋正常仅本机断线，重点查网卡节能断电（如部分 2.5G 网卡固件缺陷）、Wi-Fi 切频漫游或双虚拟网卡冲突；若仅单款游戏被踢而语音正常，则指向加速节点瞬断、IP 变动风控或反作弊心跳超时。',
    sections: [
      {
        id: 'disconnect-matrix',
        heading: '一、按“掉线时语音/网页是否也断”快速锁定元凶',
        paragraphs: ['掉线瞬间顺手观察 YY/Discord 语音或手机状态，能省去 80% 盲目排查时间：'],
        table: {
          headers: ['掉线瞬间伴随表现', '最可能原因', '精准修复步骤'],
          rows: [
            ['全屋所有设备同时断网几十秒后恢复', '光猫/路由器过热重启、PPPoE 周期重拨、光纤光衰告警', '查看路由器系统日志；清理光猫散热；错峰手动重拨重置租期'],
            ['全屋正常，仅本台电脑全断几秒（右下角小地球）', '网线接触不良、网卡 EEE 休眠、I225/I226-V 等驱动 bug', '换网线、更新主板官网最新网卡驱动、关闭节能以太网'],
            ['语音完全正常，仅游戏提示“与服务器断开”', '加速节点瞬断切换 IP、移动端切 5G/Wi-Fi 换 IP、服务端防挂机/反作弊拦截', '锁定单节点勿开自动频繁切线、手机关智能切网、查反作弊服务'],
          ],
        },
      },
      {
        id: 'router-log-check',
        heading: '二、利用路由器日志抓出隐蔽的“定时重拨”',
        paragraphs: [
          '部分地区宽带运营商会在 PPPoE 在线满 48 小时或 72 小时后强制踢下线重拨。如果你刚好习惯晚上 9 点开机，下一次强制重拨就会精准卡在两天后的晚 9 点团战瞬间。只需在路由器后台设置凌晨 4:00 定时自动重拨，就能彻底避开晚高峰掉线。',
        ],
      },
    ],
    relatedLinks: [
      { title: '频繁掉线全链路自查长文', href: '/troubleshooting/frequent-disconnection-check/', note: '涵盖日志核对与稳定性验证。' },
      { title: 'Windows 网卡节能禁用教程', href: '/guides/windows-setup/', note: '关闭导致网卡休眠断流的默认开关。' },
      { title: 'Android / iOS 防自动切网教程', href: '/guides/android-setup/', note: '杜绝手游切蜂窝换 IP 掉线。' },
    ],
    backlogTopics: [
      { title: '家用路由器 NAT 会话超时时间设置过短引发挂机断线排查', keyword: 'NAT 超时 掉线', intent: '路由器调优', priority: 'P2' },
    ],
    faq: [
      { q: '为什么玩主机游戏经常每隔整整 1 小时就掉线一次？', a: '除了宽带租期外，还需检查路由器的 DHCP 租期或 IPv6 前缀下发周期是否设成了极短的 3600 秒（1 小时），导致续租瞬断，建议将局域网 DHCP 租期调为 24 小时并为主机绑定静态 IP。' },
      { q: '开了代理的“负载均衡/自动测速切节点”玩游戏好吗？', a: '极其糟糕！游戏长连接绑定你的出口 IP，自动切节点换 IP 会直接导致当前对局瞬间掉线重连。' },
      { q: '主板自带网卡老是断流，买个几十块的 USB 或 PCIe 网卡有用吗？', a: '如果排查确认是特定型号主板网卡硬件/驱动顽疾（例如老版本 I225-V 固件断流且更新无效），换用稳定的 RTL8125/RTL8156 或 Intel I210 独立网卡确实能立竿见影根治。' },
    ],
    dataNote: '建议结合 Windows 事件查看器（系统日志）与路由器运行日志交叉定位断网时刻。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'connection-failed',
    seoTitle: '游戏连接服务器失败排查手册：端口阻断、地区限制、防火墙拦截与服务端维护',
    seoDescription: '解决游戏点击开始后直接提示“无法连接到服务器”：按服务端状态、锁区拦截、本机防火墙/代理残留与端口受限四步逐层定位。',
    h1: '游戏连接服务器失败排查手册',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏连接服务器失败',
    longTailKeywords: ['连不上游戏服务器', '游戏报错无法连接', '端口受限连不上'],
    searchIntent: '解决完全无法建立游戏服务器连接的报错',
    keywordBoundary: '本页聚焦网络会话建立失败（Connection Failed / Timed Out）；账号登录认证卡死见 /troubleshooting/login-failed/，防火墙专项见 /troubleshooting/firewall/。',
    directAnswer: '游戏完全连不上服务器，先用 1 分钟排除“非本机问题”——去官网/社区或状态页确认是否正在例行维护；确认开服后，再按顺序排查：① 该区服是否对国内 IP 实施了地区封锁（需合规加速节点接入）；② 本机残留失效系统代理或 Hosts 劫持；③ 防火墙/校园网封禁了游戏 UDP 端口；④ 加速器模式未成功接管游戏进程。',
    sections: [
      {
        id: 'conn-fail-steps',
        heading: '一、连接失败四步快速排除顺序',
        paragraphs: ['避免在游戏停服维护期间白忙活一小时，严格按此顺序检查：'],
        bullets: [
          '第一步（核实服务端与锁区）：先查游戏官方公告是否停服；若为海外锁区服务器，国内直连必然直接返回连接拒绝或超时；',
          '第二步（清理残留代理与 Hosts）：检查系统代理是否残留无效 `127.0.0.1` 端口，查看 `C:\\Windows\\System32\\drivers\\etc\\hosts` 是否被旧加速工具写入失效映射；',
          '第三步（核查校园网/公司网封禁）：在宿舍或办公网连不上时，用手机开 5G 热点临时连电脑测试——若热点秒连，则 100% 是校园网/企业防火墙封锁了对应游戏端口；',
          '第四步（切换加速器模式与节点）：把加速器的进程模式切为驱动/路由模式，并换一个同区服不同入口的节点重试。',
        ],
      },
    ],
    relatedLinks: [
      { title: '加速器连不上排错指南', href: '/troubleshooting/accelerator-cannot-connect/', note: '解决加速软件自身报错或无法接管。' },
      { title: '防火墙误拦截排查专题', href: '/troubleshooting/firewall/', note: '放行游戏主程序与反作弊服务。' },
      { title: 'DNS 错误与 Hosts 残留清理', href: '/troubleshooting/dns-error/', note: '恢复被篡改的域名映射。' },
    ],
    backlogTopics: [
      { title: '校园网封锁 UDP 端口导致联机游戏全军覆没的识别与合规应对', keyword: '校园网玩不了游戏', intent: '校园网场景', priority: 'P1' },
    ],
    faq: [
      { q: '手机热点能连上游戏，家里宽带却一直提示连接失败怎么办？', a: '说明电脑和游戏文件本身没坏，问题出在家里路由器 DNS、防火墙 SPI 拦截、IPv6 双栈回退或运营商路由阻断；可先在家里重启光猫并换用国内公共 DNS 对比。' },
      { q: '为什么游戏大厅能进，一点开始匹配就连接失败？', a: '大厅通常走常规 HTTPS/TCP 端口，而对局走独立 UDP 端口。该现象高度指向路由器/校园网屏蔽了 UDP，或代理节点未开启 UDP 转发。' },
      { q: '验证游戏文件完整性对连接失败有用吗？', a: '若更新中断导致客户端版本号落后于服务器或反作弊组件损坏，验证文件完整性确实能解决握手失败。' },
    ],
    dataNote: '请先核实游戏官方服务器状态页，再进行本地网络修改。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'login-failed',
    seoTitle: '游戏登录失败与超时排查手册：国际服认证接口、TLS 证书、系统时间与风控核查',
    seoDescription: '专治 Steam、战网、Riot、EA 与手游国际服登录一直转圈、验证码刷不出或认证超时：涵盖时间同步、系统代理清理、IP 纯净度与账号风控排查。',
    h1: '游戏登录失败排查手册（登录超时与认证异常）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏登录超时',
    longTailKeywords: ['国际服登录失败', '游戏登录一直转圈', '登录验证码加载不出来'],
    searchIntent: '解决游戏登录器打不开、认证超时或频繁弹风控问题',
    keywordBoundary: '本页聚焦账号登录、OAuth/人机验证与 TLS 握手故障；对局内连不上服务器见 /troubleshooting/connection-failed/。',
    directAnswer: '游戏登录失败与局内连不上往往走的是完全不同的域名与端口：登录依赖 HTTPS/TLS 认证接口、第三方人机验证码及账号归属地风控系统。排查首选核对四件事：① 本机系统时间与时区是否准确（误差几分钟就会直接导致 TLS 证书校验失败）；② 加速器是否同时接管了登录器而不仅仅是对局程序；③ 人机验证脚本是否被 DNS/代理阻断；④ 是否因多人共享廉价脏 IP 触发了平台临时风控。',
    sections: [
      {
        id: 'login-causes',
        heading: '一、登录器转圈/报错的五大典型诱因与解法',
        paragraphs: ['国际服大厂平台（Steam、Riot、Battle.net、EA、PSN 等）的登录链路高度依赖网页组件与安全风控：'],
        table: {
          headers: ['报错表现', '核心诱因', '解决路径'],
          rows: [
            ['提示证书错误 / SSL 握手失败', '电脑或主机系统日期时间偏差过大、老旧系统根证书缺失', '开启系统自动同步网络时间；更新系统安全补丁'],
            ['登录页空白或验证码一直转圈', '人机验证域名被阻断或本机残留坏掉的系统代理', '清理残留代理；检查浏览器/WebView2 组件；切换可靠加速路线'],
            ['输入正确密码仍提示频繁重试/风控', '所用出口 IP 被大量陌生用户共用或短时跨国乱跳', '固定单一归属地干净节点，切勿 5 分钟内连切美日韩港多个国家'],
            ['移动端登录卡在“正在验证账号”', '缺失 Google Play 服务框架或被 ROM 限制后台关联启动', '核对账号平台依赖环境并放开登录服务自启动权限'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '国际服登录失败完整排错指南', href: '/troubleshooting/global-server-login-failed/', note: '针对 PC 与手游国际服登录链路的专项排查。' },
      { title: 'PC 国际服平台专题', href: '/platforms/pc-global/', note: '了解跨区账号风控与反作弊注意事项。' },
      { title: '手机国际服平台专题', href: '/platforms/mobile-global/', note: '处理手游资源校验与谷歌/苹果账号登录。' },
    ],
    backlogTopics: [
      { title: 'Microsoft Edge WebView2 组件异常导致多个 PC 游戏启动器登录白屏修复', keyword: '游戏启动器登录白屏', intent: '系统组件排错', priority: 'P1' },
    ],
    faq: [
      { q: '为什么游戏能加速，启动器却登录不上去？', a: '因为你只加速了游戏区服而没有勾选加速对应平台商店/登录器（如 Steam 社区/EA App），部分平台登录接口与对局服分属不同域名，需一并加速。' },
      { q: '短时间频繁切换不同国家节点登录账号会有风险吗？', a: '有明显风控风险！跨国登录地瞬间漂移极易触发安全锁定、强制邮件二次验证甚至误判账号盗用，登录与游玩务必保持固定区服节点。' },
      { q: '手机和电脑都提示账号密码错误，也是网络问题吗？', a: '先尝试切换手机 5G 蜂窝网页登录官网核实账号状态；若仍报错则属于账号密码或锁区本身问题，并非本地宽带故障。' },
    ],
    dataNote: '本页仅提供正常网络排错思路，不涉及任何绕过人机验证或规避平台安全风控的操作。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'update-failed',
    seoTitle: '游戏更新失败与下载慢排查手册：CDN 节点切换、校验循环与磁盘写入瓶颈',
    seoDescription: '解决 Steam、主机与手游补丁下载只有几十 KB/s、进度条卡在 99% 或反复校验失败：从 CDN 区域调整、DNS 偏移到固态硬盘缓存逐项治理。',
    h1: '游戏更新失败与下载慢排查手册',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏更新下载慢',
    longTailKeywords: ['Steam 下载速度慢怎么办', '游戏更新卡校验', '补丁下载失败修复'],
    searchIntent: '提升游戏补丁下载速度并解决反复更新失败',
    keywordBoundary: '本页聚焦补丁下载限速与文件校验故障排查；Steam 平台综合网络见 /platforms/steam/，带宽与抢网见 /diagnostics/bandwidth/。',
    directAnswer: '游戏更新速度慢或卡在校验，并不总是网速问题，常由三大瓶颈之一触发：① 下载 CDN 节点拥堵或被错误 DNS 调度到了海外远端节点（切换邻近冷门下载区立竿见影）；② 游戏补丁高度压缩，下载时**硬盘写入或 CPU 解压成了真正瓶颈**（下载曲线呈锯齿状归零再起）；③ 误开全局跨境代理把几十 GB 补丁塞进了昂贵且限速的海外通道。',
    sections: [
      {
        id: 'update-diagnosis',
        heading: '一、看懂下载曲线，三招分清“网慢”还是“盘慢”',
        paragraphs: ['观察下载器里“网络下载速率”和“磁盘使用率”两条曲线的关系即可秒定位：'],
        table: {
          headers: ['下载器曲线形态', '真实瓶颈', '针对性解法'],
          rows: [
            ['网速长期卡在几十 KB/s，磁盘几乎 0%', 'CDN 节点拥堵、被代理绕路或 DNS 调度偏移', '关闭代理直连下载；在平台内切换其他下载地区（如香港/上海/东京）；恢复国内公共/运营商 DNS'],
            ['网速冲高几秒就掉到 0，磁盘飙到 100%', '硬盘随机写入慢（机械盘/满容 QLC 固态缓存写满）或 CPU 解压满载', '清理固态硬盘留出至少 15% 空余空间；移至高速 SSD；等待解压完成切勿频繁强关'],
            ['下载到 99% 报错或反复重新校验', '剩余磁盘空间不足、杀毒软件实时锁死补丁文件或旧缓存损坏', '预留至少等于游戏本体大小的临时解压空间；清空平台下载缓存；将游戏目录加入安全软件白名单'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: '游戏更新与补丁下载加速修复指南', href: '/guides/game-update-download-fix/', note: '涵盖 PC、主机与手游的完整实操步骤。' },
      { title: 'Steam 下载速度与游戏延迟区别', href: '/platforms/steam-download-vs-ping/', note: '理清为何满速下载≠低延迟联机。' },
      { title: 'DNS 配置教程', href: '/guides/dns-configuration/', note: '解决错误海外 DNS 导致的 CDN 错配。' },
    ],
    backlogTopics: [
      { title: '大型网游增量热更新校验失败的本地缓存清理安全路径', keyword: '游戏热更新失败 清理缓存', intent: '排错实操', priority: 'P2' },
    ],
    faq: [
      { q: '为什么 Steam 下载几十 GB 游戏，刚下几分钟很快，后面突然暴跌到几 MB/s？', a: '绝大多数是因为目标固态硬盘（尤其是无独立 DRAM 缓存或剩余空间不足的 QLC 固态）SLC 缓存写满了，降到了颗粒直写速度，属于硬盘物理特性而非宽带限速。' },
      { q: '下载海外游戏补丁需要开跨境机场节点吗？', a: '绝大多数主流平台（Steam、Xbox、PSN 等）在国内或港日周边都部署了充足 CDN，正常直连或仅用游戏加速器自带的下载优化往往更快更省钱，走按流量计费的机场节点下 100GB 游戏极其浪费。' },
      { q: '手游更新资源包一直提示网络超时怎么解决？', a: '优先确认手机剩余存储是否充足，然后尝试开关飞行模式刷新基站或切换 Wi-Fi/5G 对照，国际服资源包受阻时再配合合规手游加速通道更新。' },
    ],
    dataNote: '下载速率同时受宽带峰值、CDN 区域负载及本机磁盘 I/O 共同制约。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'dns-error',
    seoTitle: '游戏 DNS 错误排查手册：清缓存、清理 Hosts 残留与恢复代理 DNS 劫持',
    seoDescription: '解决游戏报错 DNS_PROBE_FINISHED、无法解析域名或卸载代理后全网断联：提供一键清缓存命令、Hosts 核查与网卡自动恢复步骤。',
    h1: 'DNS 错误排查手册（解析失败与劫持恢复）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏 DNS 错误',
    longTailKeywords: ['无法解析游戏域名', '卸载代理上不了网', 'Hosts 残留清理'],
    searchIntent: '快速修复因 DNS 配置损坏或代理残留引起的断网报错',
    keywordBoundary: '本页聚焦 DNS 故障修复；正常修改 DNS 教程见 /guides/dns-configuration/，诊断工具命令见 /diagnostics/dns-check/。',
    directAnswer: '遇到“DNS 错误 / 无法解析服务器地址”时，90% 可在三分钟内通过三步标准恢复解决：① 在网卡属性中将 DNS 恢复为自动获取或可靠的 `223.5.5.5`；② 执行 `ipconfig /flushdns` 清空陈旧错误缓存；③ 排查代理工具异常退出遗留的 `127.0.0.1` / `198.18.x.x` 虚拟 DNS 与被修改的 `hosts` 文件。',
    sections: [
      {
        id: 'dns-fix-steps',
        heading: '一、DNS 故障三步标准化恢复流程',
        paragraphs: ['按顺序执行以下命令与核查项，每做完一步即可测试游戏登录器是否恢复：'],
        codeBlock: {
          label: 'Windows 清理 DNS 缓存与检查 hosts 路径',
          code: `# 1. 立即清空 Windows 本地 DNS 缓存
ipconfig /flushdns

# 2. 用记事本检查 Hosts 文件是否有可疑旧域名硬绑定
notepad C:\Windows\System32\drivers\etc\hosts`,
        },
        bullets: [
          '核对网卡配置：确保 IPv4 属性中不存在指向 `127.0.0.1` 或已停用旁路由 IP 的死地址；',
          '检查代理工具残留：若刚强制关机或强杀过 Clash/Sing-box 的 TUN 模式，重新打开一次软件正常点“关闭 TUN”并退出，即可自动把系统 DNS 还原干净；',
          '排查主机 DNS 错误（如 PS5 NW-102307 / Switch 2110-3127）：先重启路由器并把主机 DNS 从手动改回“自动”或 `223.5.5.5` 重测。',
        ],
      },
      {
        id: 'dns-error-matrix',
        heading: '二、典型 DNS 故障症状与精准处置对照表',
        paragraphs: ['对照以下四种常见报错症状，避免误改公共 DNS 或误重装系统：'],
        table: {
          headers: ['报错表现 / 代码', '高发根因定位', '优先修复动作', '是否需要更换加速器'],
          rows: [
            ['能上 QQ/微信但打不开网页与 Steam', '系统残留 127.0.0.1 / Fake-IP DNS 198.18.x.x', '关闭代理软件系统代理与 TUN 后执行 `ipconfig /flushdns`', '否（本机残留所致）'],
            ['特定游戏提示 DNS_PROBE_FINISHED', '浏览器 DoH 冲突或老旧 Hosts 硬绑定过期', '清理 `hosts` 过期条目并把网卡 DNS 设为自动获取或 `223.5.5.5`', '否（解析层故障）'],
            ['PS5 报 NW-102307 / Switch 报 2110', '主机手动填错 DNS 或网关路由 DNS 转发超时', '重启路由器，将主机 DNS 改回自动或主备 `223.5.5.5 / 119.29.29.29`', '仅对海外认证被墙有效'],
            ['修改完公共 DNS 仍高 Ping 丢包', 'DNS 只负责翻译域名 IP，不决定实际公网路径', '停止折腾 DNS，对战斗服 IP 执行 `tracert` 定位真实路由跳点', '绕路时才需换线路'],
          ],
        },
      },
    ],
    relatedLinks: [
      { title: 'DNS 诊断专题（nslookup 实操）', href: '/diagnostics/dns-check/', note: '定位解析失败具体发生在哪台服务器。' },
      { title: 'DNS 配置全平台教程', href: '/guides/dns-configuration/', note: '获取可靠的主备公共 DNS 地址。' },
      { title: '改 DNS 到底有没有用？', href: '/troubleshooting/changing-dns-effectiveness/', note: '避免把路由故障当成 DNS 故障折腾。' },
    ],
    backlogTopics: [
      { title: 'PS5 与 Switch 常见 DNS 错误代码速查与一键重置表', keyword: 'PS5 Switch DNS 错误代码', intent: '错误码速查', priority: 'P1' },
    ],
    faq: [
      { q: '电脑能聊 QQ/微信，但所有网页和游戏都打不开，是 DNS 错误吗？', a: '极高概率是！因为聊天软件部分走直连 IP，而网页与游戏高度依赖域名解析，常见于 DNS 失效或代理软件残留未清理，先查系统代理与刷新 DNS 缓存。' },
      { q: '修改 Hosts 文件加速 Steam 或外服游戏安全吗？', a: '不推荐长期使用。游戏平台 CDN 与登录 IP 经常轮换，过期的 Hosts 硬绑定反而是日后突然报错“DNS/连接失败”的常见暗雷。' },
      { q: '为什么清理了电脑 DNS 缓存，浏览器里还是打不开？', a: 'Chrome/Edge 等现代浏览器内置了独立 DNS 缓存与“安全 DNS（DoH）”设置，需在浏览器安全设置里同步排查。' },
    ],
    dataNote: 'Hosts 文件位于系统敏感目录，修改前请务必备份原文件。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'nat-error',
    seoTitle: '游戏 NAT 异常排查手册：彻底解决 NAT 严格（Type 3 / D）、双层 NAT 与无法组队',
    seoDescription: '一步步排查并修复主机与 PC 的 NAT 严格/不可用故障：识别光猫路由双层 NAT、检测运营商 CGNAT，提供 UPnP、桥接与加速中转三种对症方案。',
    h1: 'NAT 异常排查手册（修复 NAT 严格与组队失败）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏 NAT 异常',
    longTailKeywords: ['NAT 严格怎么改开放', 'Switch NAT D 变 B', '双层 NAT 排查'],
    searchIntent: '把严格 NAT 修复为可顺畅组队匹配的开放/中等状态',
    keywordBoundary: '本页聚焦 NAT 异常排错与修复步骤；底层 NAT 类型与 QoS 理论见 /network-tech/nat-qos/，主机静态 IP 设置见 /guides/console-setup/。',
    directAnswer: '游戏提示 NAT 严格（PS Type 3 / Switch NAT D / Xbox Strict）导致无法和好友组队，核心根因只有两个：要么家中存在**“光猫拨号 + 路由器再套一层路由”的双层 NAT**，要么你的宽带处于**运营商大内网（CGNAT，路由器 WAN 口 IP 为 `100.64.x.x` 或 `10.x.x.x`）**。前者靠“光猫改桥接 + 主路由开 UPnP”即可免费根治；后者若运营商不给公网 IPv4，则须借助支持 FullCone UDP 的主机加速方案穿透。',
    sections: [
      {
        id: 'nat-diagnose',
        heading: '一、两步查清你是“家里双层 NAT”还是“运营商 CGNAT”',
        paragraphs: ['登录你的主力路由器管理后台，查看“WAN 口 IPv4 地址”即可一锤定音：'],
        table: {
          headers: ['路由器 WAN 口 IP 特征', '所处网络层级', '免费/进阶解决路径'],
          rows: [
            ['192.168.x.x（如 192.168.1.2）', '典型家庭双层 NAT（光猫在拨号）', '立刻联系客服将光猫改桥接，由路由器直接 PPPoE 拨号并开 UPnP'],
            ['100.64.x.x – 100.127.x.x 或 10.x.x.x', '运营商级大内网（CGNAT）', '先消双层 NAT + 开 UPnP 争取 NAT B；若仍受限则咨询运营商能否申公网 IP 或用游戏加速器'],
            ['与百度/公网查 IP 网站完全一致', '真公网 IPv4（最理想环境）', '路由器开启 UPnP 或为单台主机配 DMZ，轻松达成 NAT A / 开放'],
          ],
        },
      },
      {
        id: 'nat-action',
        heading: '二、修复后仍显示严格？核查这三处隐蔽开关',
        paragraphs: ['不少玩家明明改了桥接还是 NAT 严格，通常遗漏了以下细节：'],
        bullets: [
          '路由器防火墙是否勾选了“启用对称型 NAT”或关闭了 FullCone NAT 选项（部分华硕/梅林/OpenWrt 固件可手动勾选 FullCone）；',
          '是否同时给同一台机器开了 DMZ 又配了冲突的端口转发规则；',
          'Xbox 玩家需额外核对路由器是否拦截了 Teredo（UDP 3544 端口）。',
        ],
      },
    ],
    relatedLinks: [
      { title: 'NAT 类型对主机游戏的影响', href: '/network-tech/nat-type-console-gaming/', note: '了解各等级 NAT 对匹配池的具体限制。' },
      { title: 'Switch NAT 类型专题', href: '/platforms/switch/', note: '针对任天堂 P2P 联机的专项解析。' },
      { title: '主机网络设置实操教程', href: '/guides/console-setup/', note: '手把手配好固定 IP 与 UPnP/DMZ。' },
    ],
    backlogTopics: [
      { title: '电信/联通/移动三网申请动态公网 IPv4 的现状与沟通话术参考', keyword: '宽带申请公网 IP', intent: '宽带策略', priority: 'P1' },
    ],
    faq: [
      { q: 'NAT B（Type 2 / 中等）有必要折腾变成 NAT A（Type 1 / 开放）吗？', a: '绝大多数时候没必要！NAT B / Type 2 已经能顺利连接绝大多数公共服务器与普通好友，只有当你和另一位 NAT 严格的朋友总是互相进不去房间时，才需要冲击开放 NAT。' },
      { q: '为什么连手机 5G 热点打 Switch 经常是 NAT D？', a: '移动蜂窝网络普遍采用非常严格的运营商级 CGNAT 映射策略，几乎必然为 NAT C/D，并非手机故障。' },
      { q: '给电脑开 FullCone NAT 会影响日常上网安全吗？', a: '家庭用家用路由器在常规防火墙保护下启用标准 UPnP 或规范 FullCone 属于行业通行做法，切记不要把跑着敏感服务的 Windows 电脑直接放进 DMZ 即可。' },
    ],
    dataNote: 'WAN 口内网保留段依据 RFC 1918 与 RFC 6598（CGNAT 100.64.0.0/10）标准判定。',
    updatedAt: '2026-11-29',
  },
  {
    section: 'troubleshooting',
    slug: 'firewall',
    seoTitle: '游戏防火墙问题排查手册：Windows Defender 放行、安全软件误杀与路由器 SPI 核查',
    seoDescription: '解决游戏被防火墙静默拦截导致的无法联机、语音无声或局域网搜不到房间：提供安全精准放行步骤，杜绝盲目永久关闭防火墙。',
    h1: '游戏防火墙问题排查手册（精准放行不裸奔）',
    topicType: '故障排查SOP型',
    primaryKeyword: '游戏防火墙设置',
    longTailKeywords: ['Windows 防火墙拦截游戏', '联机被防火墙阻止', '游戏语音被拦截'],
    searchIntent: '精准放行被拦截的游戏程序与端口同时保留系统防护',
    keywordBoundary: '本页聚焦本机系统防火墙、第三方杀软及路由器防火墙误拦截排查；端口受限的广义连接排查见 /troubleshooting/connection-failed/。',
    directAnswer: '游戏第一次启动弹出 Windows 安全警报时若误点了“取消”，系统就会在防火墙生成一条隐蔽的阻止规则，导致单机正常但永远连不上多人房间或局域网联机。正确解法不是“永久关闭整个防火墙让电脑裸奔”，而是在 Windows Defender 高级防火墙里找到对应游戏条目改为“允许连接”，同时确认当前家庭网络被设为“专用网络”。',
    sections: [
      {
        id: 'firewall-steps',
        heading: '一、三步精准放行游戏（安全不降级）',
        paragraphs: ['按以下路径核查并修复被误拦截的联机权限：'],
        bullets: [
          '步骤 1（核对网络配置文件）：打开 Windows 设置 → 网络和 Internet → 当前连接属性，确保家庭宽带选为“专用网络”（公用网络模式默认拦截几乎所有局域网发现与入站响应）；',
          '步骤 2（清除误点取消的阻止规则）：打开“Windows Defender 防火墙 → 允许应用通过防火墙”，找到游戏主程序与反作弊程序，同时勾选对应网络放行；若列表内有重复“阻止”项，打开“高级安全 Windows 防火墙 → 入站规则”直接删除阻止条目；',
          '步骤 3（排查第三方安全软件与路由器）：短时暂停第三方安全卫士的“流量防火墙/网盾”做对照测试；在路由器安全设置中核实是否误开了过严的 SPI/DoS 阈值把高频游戏 UDP 包误判为泛洪攻击。',
        ],
      },
    ],
    relatedLinks: [
      { title: '游戏连接失败排查手册', href: '/troubleshooting/connection-failed/', note: '区分本机防火墙拦截与运营商/校园网拦截。' },
      { title: 'Windows 游戏网络设置教程', href: '/guides/windows-setup/', note: '完成整机网络健康体检。' },
      { title: 'PC 国际服平台专题', href: '/platforms/pc-global/', note: '了解内核反作弊驱动与安全软件的常见冲突。' },
    ],
    backlogTopics: [
      { title: '路由器 DoS 攻击防护阈值过低误封高频 UDP 射击游戏的排查方法', keyword: '路由器 DoS 防护 误封游戏', intent: '路由器排错', priority: 'P2' },
    ],
    faq: [
      { q: '短时关闭 Windows 防火墙测试能不能联网安全吗？', a: '在自家路由器后的局域网里，临时关闭 2 分钟验证是否由防火墙拦截是安全的；验证出确实是防火墙问题后，应立即重新开启防火墙并只给该游戏添加精确白名单。' },
      { q: '为什么游戏更新大版本后突然又被防火墙拦住了？', a: '因为部分游戏更新后会变更主程序 `.exe` 路径或签名哈希，原有白名单失效，重新添加新版可执行文件放行即可。' },
      { q: '装了第三方安全软件后，还需要管 Windows 自带防火墙吗？', a: '如果第三方杀软接管了防火墙模块，放行规则必须去第三方软件的“联网控制/防火墙白名单”里配置，修改系统自带面板可能不会生效。' },
    ],
    dataNote: '切勿为图省事永久关闭操作系统防火墙，应遵循最小权限精准放行原则。',
    updatedAt: '2026-11-29',
  },
];
