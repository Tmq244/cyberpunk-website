import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanlineOverlay } from "@/components/scanline-overlay"
import { Calendar, Clock, Eye, ArrowLeft, Share2, Bookmark, MessageSquare, ThumbsUp, User, Link2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

const newsData: Record<
  string,
  {
    id: number
    title: string
    excerpt: string
    category: string
    date: string
    readTime: string
    views: number
    comments: number
    likes: number
    image: string
    author: string
    authorAvatar: string
    authorBio: string
    content: string[]
    tags: string[]
    relatedIds: number[]
  }
> = {
  "1": {
    id: 1,
    title: "NEXUS 神经链路 4.0 发布：意识上传速度提升 300%",
    excerpt:
      "最新一代神经接口已通过安全认证，预计下月向公众开放预约。企业用户可提前申请内测资格。新系统采用量子纠缠技术，大幅降低了延迟和数据丢失率。",
    category: "技术突破",
    date: "2077-12-15",
    readTime: "5 分钟",
    views: 12847,
    comments: 234,
    likes: 1892,
    image: "/cyberpunk-neural-interface-device-with-cyan-glow.jpg",
    author: "Dr. 林雨晴",
    authorAvatar: "/cyberpunk-female-scientist-avatar.jpg",
    authorBio: "NEXUS 神经科学研究院首席研究员，专注于人机接口技术研究超过 15 年。",
    content: [
      "在今日举行的 NEXUS 科技峰会上，公司正式宣布神经链路 4.0 系统已完成全部安全认证程序，标志着人机接口技术迈入了一个全新的时代。",
      "新一代神经链路采用了革命性的量子纠缠传输协议，将意识数据的上传速度提升了整整 300%。这意味着，曾经需要 6 小时才能完成的完整意识备份，现在仅需 90 分钟即可完成。",
      "「这不仅仅是速度的提升，」NEXUS 神经科学研究院首席研究员林雨晴博士在发布会上表示，「量子纠缠技术从根本上解决了传统神经链路的数据丢失问题。我们的测试显示，新系统的数据完整性达到了 99.9997%，这是前所未有的突破。」",
      "神经链路 4.0 的核心创新包括：",
      "• 量子纠缠数据传输：利用纠缠态粒子实现零延迟、零丢失的数据同步\n• 自适应神经映射：系统能够实时调整与用户神经网络的连接强度\n• 增强型防火墙：内置 ICE 防护系统，可抵御 99% 的已知网络攻击\n• 模块化升级架构：用户无需更换硬件即可获得软件层面的性能提升",
      "根据 NEXUS 官方公布的时间表，企业级用户将于本月底开始获得内测资格，而普通消费者的预约通道将在 2078 年 1 月 15 日正式开放。首批产品预计将于 2078 年第一季度末开始发货。",
      "值得注意的是，神经链路 4.0 将与现有的 3.x 系列完全兼容。现有用户可以通过付费升级的方式获得新系统的核心功能，而无需进行侵入性的硬件更换手术。",
      "市场分析师普遍看好这一产品的前景。「神经链路 4.0 的发布将进一步巩固 NEXUS 在人机接口领域的领导地位，」瑞银证券科技分析师张明远表示，「我们预计这将为公司带来超过 200 亿信用点的年收入增长。」",
      "然而，也有声音对新技术的安全性表示担忧。数字人权组织「自由思想」发言人李薇指出：「更快的意识上传速度也意味着更大的安全风险。我们呼吁 NEXUS 在追求技术突破的同时，也要充分考虑用户的隐私和安全。」",
      "对此，NEXUS 官方回应称，神经链路 4.0 已通过全球数字安全委员会的最高级别认证，并承诺将持续投入资源完善安全防护体系。",
    ],
    tags: ["神经链路", "量子计算", "人机接口", "NEXUS", "意识上传"],
    relatedIds: [3, 6, 2],
  },
  "2": {
    id: 2,
    title: "夜之城第七区电网升级完成，全面启用清洁聚变能源",
    excerpt:
      "历时三年的基础设施改造项目竣工，第七区成为首个完全脱离化石燃料的城区。市长办公室表示将在 2078 年推广至全城。",
    category: "城市建设",
    date: "2077-12-12",
    readTime: "3 分钟",
    views: 8562,
    comments: 89,
    likes: 723,
    image: "/futuristic-data-center-with-glowing-servers-and-bl.jpg",
    author: "张明远",
    authorAvatar: "/cyberpunk-male-reporter-avatar.jpg",
    authorBio: "资深城市规划记者，关注基础设施建设与可持续发展议题。",
    content: [
      "第七区能源改造项目今日正式宣告完成，这座拥有 50 万常住人口的城区成为夜之城首个实现 100% 清洁能源供电的区域。",
      "项目总投资超过 800 亿信用点，历时三年零四个月。核心设施包括一座小型聚变反应堆、12 座分布式储能站以及覆盖全区的智能电网系统。",
      "「从今天起，第七区的每一盏灯、每一台设备，都将由清洁的聚变能源驱动，」市长陈志明在竣工典礼上宣布，「这是夜之城迈向碳中和目标的重要里程碑。」",
      "新电网系统采用了先进的 AI 调度技术，能够实时预测用电需求并优化电力分配。官方数据显示，系统上线后，第七区的电力供应稳定性提升了 47%，同时能耗降低了 23%。",
      "对于普通居民而言，最直接的好处是电费的下降。根据市能源局的测算，改用聚变能源后，居民用电成本将平均降低 35%。",
      "市长办公室透露，第七区的成功经验将被复制到其他城区。按照规划，第三区和第九区的改造工程将于 2078 年第二季度启动，预计 2080 年前全城将实现清洁能源全覆盖。",
      "然而，项目的推进并非一帆风顺。施工期间，传统能源企业的强烈反对、地下管线的复杂改造、以及居民的临时安置问题，都曾一度阻碍工程进度。",
      "「这三年里，我们克服了无数困难，」项目总工程师王建国回忆道，「但看到今天的成果，一切都是值得的。」",
    ],
    tags: ["清洁能源", "聚变反应堆", "第七区", "智能电网", "碳中和"],
    relatedIds: [1, 4, 8],
  },
  "3": {
    id: 3,
    title: "警告：新型 ICE 病毒在黑市流传，神经防火墙需立即更新",
    excerpt:
      "NEXUS 安全团队检测到一种可绕过标准防护的恶意程序，建议所有用户在 72 小时内完成系统升级。已有 47 例感染报告。",
    category: "安全警报",
    date: "2077-12-10",
    readTime: "2 分钟",
    views: 45231,
    comments: 567,
    likes: 3421,
    image: "/cyberpunk-virtual-reality-digital-world-with-neon-.jpg",
    author: "NEXUS 安全部",
    authorAvatar: "/cyberpunk-security-logo.jpg",
    authorBio: "NEXUS 官方安全部门，负责发布安全公告与威胁预警。",
    content: [
      "【紧急安全公告】NEXUS 安全响应中心于 2077 年 12 月 9 日 23:47 检测到一种新型 ICE（入侵对抗电子）病毒，编号 ICE-X7，目前已在多个黑市渠道流通。",
      "该病毒具有极强的隐蔽性和破坏性，能够绕过神经链路 3.x 系列的标准防火墙，直接侵入用户的神经接口系统。一旦感染，攻击者可以：",
      "• 窃取用户的记忆数据和个人信息\n• 在用户不知情的情况下操控其神经信号\n• 植入虚假记忆或感知干扰\n• 完全锁定用户的神经链路系统并索要赎金",
      "截至发稿时，全球已有 47 例确认感染案例，其中 12 例发生在夜之城。受害者包括企业高管、技术人员和普通市民。",
      "NEXUS 安全团队已紧急发布补丁程序（版本号 v3.2.2），强烈建议所有神经链路用户在 72 小时内完成更新。更新可通过以下方式进行：",
      "1. 自动更新：确保神经链路设置中的「自动安全更新」选项已开启\n2. 手动更新：访问 NEXUS 官方安全中心下载补丁\n3. 线下更新：前往任一 NEXUS 授权服务点进行免费升级",
      "在完成更新之前，我们建议用户：\n• 避免连接公共神经网络\n• 不要下载或运行来源不明的程序\n• 关闭非必要的神经链路共享功能\n• 定期备份重要记忆数据",
      "如果您怀疑自己已被感染，请立即断开神经链路与外部网络的连接，并拨打 NEXUS 安全热线 400-NEXUS-SOS 寻求帮助。",
      "NEXUS 安全团队正在全力追踪病毒来源，并与执法部门合作打击相关犯罪活动。我们承诺将持续更新威胁情报，保护用户的神经安全。",
    ],
    tags: ["安全警报", "ICE病毒", "神经防火墙", "系统更新", "网络安全"],
    relatedIds: [1, 6, 8],
  },
  "4": {
    id: 4,
    title: "荒坂集团与军科技达成合作，联合开发下一代义体技术",
    excerpt: "两大巨头的联盟将重塑义体市场格局，分析师预计相关产品将在 2078 年第二季度问世。股价应声上涨 15%。",
    category: "企业动态",
    date: "2077-12-08",
    readTime: "4 分钟",
    views: 6789,
    comments: 123,
    likes: 567,
    image: "/cyberpunk-neon-city-skyline-at-night-with-holograp.jpg",
    author: "财经频道",
    authorAvatar: "/cyberpunk-news-channel-logo.jpg",
    authorBio: "专注于企业动态与市场分析的专业财经媒体。",
    content: [
      "荒坂集团与军科技今日联合宣布，双方已签署战略合作协议，将在下一代义体技术领域展开深度合作。这一消息震动了整个行业，两家公司的股价在消息公布后均大幅上涨。",
      "根据协议内容，荒坂集团将提供其领先的生物兼容性技术和神经接口专利，而军科技则贡献其在机械工程和材料科学方面的优势。双方将成立一家合资公司，共同开发、生产和销售新一代义体产品。",
      "「这是义体行业的历史性时刻，」荒坂集团 CEO 荒坂三郎在新闻发布会上表示，「通过结合两家公司的核心技术，我们将为用户带来前所未有的义体体验——更强大、更自然、更安全。」",
      "军科技 CEO 詹姆斯·罗德里格斯补充道：「我们的目标是打造真正与人体无缝融合的义体。新产品将采用纳米级神经连接技术，让使用者几乎感觉不到义体与原生肢体的区别。」",
      "业内分析师普遍看好这一合作。「荒坂和军科技分别是义体行业的东西方巨头，它们的联合将彻底改变市场格局，」高盛科技分析师艾米·陈表示，「我们预计合资公司的市场份额将在三年内超过 40%。」",
      "然而，这一消息也引发了反垄断方面的担忧。消费者权益组织警告称，两大巨头的合并可能导致义体价格上涨，并限制消费者的选择。",
      "对于竞争对手而言，这无疑是一个警讯。康陶生物和生化动力等二线厂商的股价在消息公布后应声下跌，市场担心它们将在竞争中被进一步边缘化。",
      "根据双方披露的时间表，首批合作产品预计将于 2078 年第二季度正式发布，届时将在全球范围内同步上市。",
    ],
    tags: ["荒坂集团", "军科技", "义体技术", "企业合作", "市场分析"],
    relatedIds: [1, 2, 6],
  },
  "5": {
    id: 5,
    title: "赛博空间艺术展「数字涅槃」下周开幕，支持全息远程参观",
    excerpt: "本次展览汇集了来自 23 个国家的数字艺术家作品，探索人机融合时代的美学边界。VIP 票已售罄。",
    category: "文化活动",
    date: "2077-12-05",
    readTime: "3 分钟",
    views: 3421,
    comments: 45,
    likes: 892,
    image: "/cyberpunk-digital-art-exhibition.jpg",
    author: "艺术周刊",
    authorAvatar: "/art-magazine-logo-neon.jpg",
    authorBio: "专注于数字艺术与赛博文化的先锋艺术媒体。",
    content: [
      "备受期待的赛博空间艺术展「数字涅槃」将于下周一在夜之城当代艺术馆正式开幕。这是近年来规模最大的数字艺术展览，汇集了来自 23 个国家的 78 位艺术家的 200 余件作品。",
      "展览主题「数字涅槃」探索的是人机融合时代人类意识的转化与重生。策展人李子墨解释道：「当我们的思维可以上传到云端，当记忆可以被编辑和共享，'自我'的边界在哪里？这正是本次展览试图探讨的核心问题。」",
      "展品涵盖了多种形式：从传统的数字绘画到沉浸式 VR 体验，从 AI 生成艺术到神经接口互动装置。其中最引人注目的是日本艺术家山田悠的作品《永恒回响》——一个允许观众上传一小段记忆并将其转化为抽象视觉艺术的装置。",
      "「每个人的记忆都是独一无二的艺术品，」山田悠在接受采访时说，「我只是提供了一个框架，让这些隐藏的美得以呈现。」",
      "本次展览的另一大亮点是全息远程参观功能。无法亲临现场的观众可以通过神经链路连接，以全息投影的形式「出现」在展厅中，与现场观众和艺术品进行互动。",
      "「这打破了物理空间的限制，」艺术馆馆长王薇表示，「我们预计将有超过 10 万名远程观众通过这种方式参与展览。」",
      "展览将持续至 2078 年 2 月 28 日。普通门票价格为 50 信用点，VIP 通道票（含艺术家见面会）已全部售罄。建议观众提前在线预约，以避免现场排队。",
    ],
    tags: ["数字艺术", "赛博空间", "VR体验", "全息投影", "当代艺术"],
    relatedIds: [6, 7, 2],
  },
  "6": {
    id: 6,
    title: "NEXUS 量子计算中心扩建完成，算力翻倍",
    excerpt: "新增的量子处理单元将支持更复杂的 AI 模型训练，预计每秒可处理 10 亿次并行运算。开放 API 申请中。",
    category: "技术突破",
    date: "2077-12-01",
    readTime: "4 分钟",
    views: 9876,
    comments: 156,
    likes: 1234,
    image: "/quantum-computing-center-cyberpunk.jpg",
    author: "科技前沿",
    authorAvatar: "/tech-news-logo-cyan.jpg",
    authorBio: "专注于前沿科技报道与深度分析的科技媒体。",
    content: [
      "NEXUS 公司今日宣布，其位于夜之城北部的量子计算中心二期工程已正式完工并投入运营。扩建后的计算中心总算力翻倍，成为全球最大的商用量子计算设施。",
      "新增的计算能力主要来自 48 台最新一代量子处理器，每台处理器拥有 1000 个量子比特。这使得整个中心的峰值算力达到了每秒 10 亿次并行量子运算——这一数字在两年前还被认为是不可能实现的。",
      "「量子计算正在从实验室走向现实应用，」NEXUS 量子计算部门负责人陈明博士表示，「我们的目标是让每一个企业、每一个开发者都能享受到量子计算的红利。」",
      "为此，NEXUS 同步推出了量子计算云服务平台 QuantumCloud。企业和个人开发者可以通过 API 接口，按需使用量子计算资源。目前平台正在接受内测申请，首批用户将享受 50% 的算力折扣。",
      "扩建后的计算中心将主要服务于以下领域：\n• 复杂 AI 模型训练\n• 新药研发与分子模拟\n• 金融风险建模\n• 气候变化预测\n• 密码学与网络安全",
      "特别值得一提的是，新系统将大幅加速 AI 模型的训练过程。NEXUS 透露，其正在开发的下一代通用 AI 模型就将利用这些新增算力，预计训练时间将从原计划的 18 个月缩短至 6 个月。",
      "行业观察人士指出，NEXUS 在量子计算领域的持续投入，将进一步拉大其与竞争对手的技术差距。「在可预见的未来，NEXUS 在算力方面的优势将是其他公司难以企及的，」科技分析师林浩评论道。",
    ],
    tags: ["量子计算", "NEXUS", "AI训练", "云计算", "科技突破"],
    relatedIds: [1, 3, 4],
  },
  "7": {
    id: 7,
    title: "地下格斗联盟新赛季开启，义体改装上限再提高",
    excerpt: "联盟委员会宣布放宽义体改装限制，新赛季将允许更激进的战斗增强装置。安全组织对此表示担忧。",
    category: "体育娱乐",
    date: "2077-11-28",
    readTime: "3 分钟",
    views: 18234,
    comments: 432,
    likes: 2156,
    image: "/cyberpunk-fighting-arena-neon.jpg",
    author: "体育热线",
    authorAvatar: "/sports-news-logo.png",
    authorBio: "覆盖传统体育与赛博竞技的综合体育媒体。",
    content: [
      "地下格斗联盟（Underground Combat League, UCL）今日宣布，2078 赛季将正式取消义体改装的重量限制，并允许选手装备更多类型的战斗增强设备。这一决定立即在格斗圈引发热议。",
      "根据新规则，选手将被允许装备：\n• 强化骨骼系统（最高承受 5000 牛顿冲击力）\n• 反应增强神经处理器（反应时间缩短至 0.05 秒）\n• 可伸缩战斗刀刃（长度不超过 30 厘米）\n• 电击放电模块（最高 50000 伏特，非致命级）",
      "「观众想看的是极限对决，」UCL 主席迈克·「铁拳」·约翰逊在新闻发布会上表示，「新规则将把格斗运动推向一个全新的高度。当然，我们也会确保比赛在可控的范围内进行。」",
      "然而，安全组织和人权团体对此表示强烈担忧。「这不是体育，这是合法化的暴力，」数字人权联盟发言人表示，「放宽限制只会导致更多的严重伤亡。上赛季已经有 3 名选手在比赛中丧生，难道这还不够吗？」",
      "尽管存在争议，UCL 的商业价值却在持续攀升。据统计，上赛季 UCL 的全球观众人数突破 5 亿，赞助收入达到创纪录的 120 亿信用点。新规则的发布更是引发了投注热潮，各大博彩公司已经开出了新赛季冠军的赔率。",
      "卫冕冠军「机械死神」维克托·斯通对新规则表示欢迎：「终于可以释放全部实力了。那些只会靠技巧取胜的家伙，准备好被碾压吧。」",
      "新赛季将于 2078 年 1 月 15 日正式开幕，届时将在夜之城体育馆举行盛大的开幕战。门票将于下周开始发售。",
    ],
    tags: ["地下格斗", "UCL", "义体改装", "赛博体育", "极限运动"],
    relatedIds: [4, 5, 8],
  },
  "8": {
    id: 8,
    title: "第五区发生大规模停电事故，官方称系统故障",
    excerpt: "昨夜第五区超过 10 万户居民经历长达 4 小时的断电。有消息称事故与黑客攻击有关，但官方予以否认。",
    category: "突发事件",
    date: "2077-11-25",
    readTime: "2 分钟",
    views: 32156,
    comments: 678,
    likes: 1567,
    image: "/cyberpunk-city-blackout-dark-streets.jpg",
    author: "市民日报",
    authorAvatar: "/newspaper-logo-neon.jpg",
    authorBio: "服务夜之城市民的本地新闻媒体，关注民生与社会议题。",
    content: [
      "昨夜 21:17，第五区突发大规模停电事故。整个城区陷入黑暗长达 4 小时 23 分钟，超过 10 万户居民受到影响。这是夜之城近五年来最严重的电力事故。",
      "事故发生时，第五区的所有电力供应瞬间中断，包括备用电源和应急照明系统。医院、学校、商业中心全部停摆，交通信号灯失灵导致多起交通事故，所幸没有人员伤亡报告。",
      "市能源局在今日凌晨召开的新闻发布会上表示，事故原因是中央配电站的主控系统出现「罕见的级联故障」。「这是一个极其复杂的技术问题，」能源局发言人李明表示，「我们的工程师正在全力排查，预计将在 48 小时内提交完整的事故报告。」",
      "然而，网络上流传的消息却指向另一个方向。多个匿名信息源声称，此次停电是黑客攻击的结果。据传，一个名为「黑暗使者」的黑客组织成功入侵了配电站的控制系统，并在系统中植入了恶意代码。",
      "「官方在掩盖真相，」一位自称是能源局内部人士的匿名信息源表示，「这根本不是什么系统故障，而是一次精心策划的网络攻击。他们不敢承认是因为害怕引发公众恐慌。」",
      "对于这些传言，市政府予以坚决否认。「所谓黑客攻击的说法纯属谣言，」市长办公室在一份声明中表示，「我们呼吁市民不要轻信未经证实的消息，保持冷静和理性。」",
      "不管真相如何，这次事故都暴露了夜之城电力基础设施的脆弱性。市议会已要求能源局提交详细的风险评估报告，并考虑追加预算用于电网安全升级。",
      "受影响的居民将获得一定的补偿。市政府宣布，每户家庭可申领 100 信用点的停电补贴，商业用户的赔偿标准正在制定中。",
    ],
    tags: ["停电事故", "第五区", "电网安全", "黑客攻击", "市政新闻"],
    relatedIds: [2, 3, 7],
  },
  "9": {
    id: 9,
    title: "「钢铁寡妇」陈薇薇：从流浪儿到佣兵女王的传奇人生",
    excerpt: "独家专访夜之城最成功的女性佣兵。她如何在太平州的街头存活，又如何成为企业争相雇佣的顶级杀手？十五年的血与火铸就了一个传奇。",
    category: "人物专访",
    date: "2077-11-22",
    readTime: "8 分钟",
    views: 67892,
    comments: 1234,
    likes: 4567,
    image: "/team-hacker-female-with-neon-cyan-highlights.jpg",
    author: "深度报道组",
    authorAvatar: "/cyberpunk-news-channel-logo.jpg",
    authorBio: "专注于人物深度报道与社会调查的精英新闻团队。",
    content: [
      "在来世酒吧的 VIP 包间里，陈薇薇点燃了一根香烟，青色的烟雾在全息灯光中缓缓上升。她的右眼闪烁着淡蓝色的光芒——那是最新款的千里眼植入物，据说能在三公里外锁定目标的心跳。",
      "「我七岁那年，父母在太平州的一次帮派火并中丧生，」她的声音平静得像是在讲述别人的故事，「我躲在垃圾箱里整整三天，靠吃腐烂的食物活了下来。那是我人生的第一课：活着比什么都重要。」",
      "从那以后，年幼的陈薇薇在太平州的街头流浪。她学会了偷窃、欺骗和必要时的暴力。十二岁时，她用一把生锈的餐刀杀死了试图侵犯她的成年男子。「那是我第一次杀人，」她说，「我以为会很难受，但其实什么感觉都没有。」",
      "十五岁，她被沃森区的一个小型佣兵团队收留。团队的老板——一个叫「断指」的退伍老兵——教会了她如何使用武器、如何计划任务、如何在危机中保持冷静。「断指常说，在这一行，活得最久的不是最强的，而是最聪明的。」",
      "五年后，断指在一次任务中被出卖，死在荒坂安保人员的枪下。陈薇薇花了两年时间追踪内鬼，最终在他豪华公寓的浴缸里将他溺死。「那是我送给断指的礼物，」她说，「也是我作为独立佣兵的第一单。」",
      "此后的十年里，「钢铁寡妇」的名号传遍了夜之城的每一个角落。她完成了超过 200 个高难度任务，成功率高达 98.7%。从企业暗杀到帮派调停，从情报窃取到人质营救，没有她不敢接的任务。",
      "「有人问我为什么不找个人安定下来，」她吹散了最后一口烟，「因为在这个城市，爱情是最危险的弱点。我见过太多人因为爱的人被当作筹码而毁掉一切。我宁愿孤独，也不愿脆弱。」",
      "采访结束时，我问她有什么遗憾。她沉默了很久，最后说：「有时候我会想，如果父母没死，如果我有机会上学、找份正常的工作......但那个世界的陈薇薇早就死在垃圾箱里了。活下来的，只有钢铁寡妇。」",
    ],
    tags: ["佣兵", "人物专访", "传奇", "太平州", "生存"],
    relatedIds: [11, 14, 12],
  },
  "10": {
    id: 10,
    title: "沃森区「幽灵医生」维克托的地下诊所：穷人的最后希望",
    excerpt: "在企业医院收费高达天价的时代，这位前拳击冠军选择了另一条路。每天，数十名无法负担正规医疗的市民在他的地下诊所排队，等待获得新生。",
    category: "社会纪实",
    date: "2077-11-20",
    readTime: "6 分钟",
    views: 45123,
    comments: 567,
    likes: 3456,
    image: "/cyberpunk-cyborg-arm-modification.jpg",
    author: "市民日报",
    authorAvatar: "/newspaper-logo-neon.jpg",
    authorBio: "服务夜之城市民的本地新闻媒体，关注民生与社会议题。",
    content: [
      "清晨六点，沃森区第三街的一条狭窄巷子里已经排起了长队。这些人——工厂工人、街头小贩、流浪者——都在等待同一个人：维克托·维克托，夜之城最有名的地下义体医生。",
      "维克托的诊所隐藏在一家废弃拳击馆的地下室。走下陡峭的楼梯，你会看到一个出乎意料的整洁空间：无菌操作台、最新的医疗设备、以及墙上挂满的各种义体样品。",
      "「二十年前，我是沃森区的轻量级拳击冠军，」维克托一边为一位老年患者校准眼部植入物，一边说道，「一次比赛中的脑损伤结束了我的职业生涯。我用了五年时间自学医学，又用了十年时间成为一名真正的医生。」",
      "在企业医院，一次基础的义体植入手术要花费 5000 信用点以上。而在维克托这里，同样的手术可能只需要 500 点，有时甚至更少。「我不会让任何人因为付不起钱而失去手臂或视力，」他说，「很多时候，我只收取材料成本。」",
      "这种慷慨让维克托成为了沃森区的传奇人物，但也让他成为了企业的眼中钉。「他们已经派人来警告我三次了，」他耸耸肩，「说我在进行无执照的医疗行为。但他们不敢真的动手——这片区域的人会撕碎任何伤害我的人。」",
      "在诊所的角落里，我看到了一面「感谢墙」，上面贴满了患者的照片和手写的感谢信。一个十岁的女孩因为维克托而重新看到了世界；一个老工人因为他而能继续工作养家；一个因事故失去双腿的年轻人因为他而重新站了起来。",
      "「有人问我为什么不去企业医院赚大钱，」维克托笑着说，「因为那不是我要的生活。我在拳台上学到的最重要的事情就是：真正的胜利不是击倒对手，而是在被击倒后站起来。我想帮助每个被这个城市击倒的人重新站起来。」",
      "采访结束时，已经是下午六点，诊所外的队伍依然很长。维克托向我道别后，立即回到了手术台前。在这个冰冷的赛博世界里，他的双手带来了难得的温暖。",
    ],
    tags: ["义体医生", "沃森区", "医疗", "社会", "温暖"],
    relatedIds: [9, 14, 2],
  },
  "11": {
    id: 11,
    title: "荒坂塔核爆 54 周年：幸存者后代讲述那些不为人知的故事",
    excerpt: "2023 年的那场核爆改变了夜之城的命运。如今，幸存者的子女们首次公开讲述父辈的经历，揭示官方叙事背后的真相。",
    category: "历史回顾",
    date: "2077-11-18",
    readTime: "12 分钟",
    views: 89234,
    comments: 2156,
    likes: 6789,
    image: "/cyberpunk-wasteland-desert-ruins-apocalyptic.jpg",
    author: "历史频道",
    authorAvatar: "/cyberpunk-news-channel-logo.jpg",
    authorBio: "专注于历史事件深度报道与档案解密的专业频道。",
    content: [
      "2023年8月20日晚上11点02分，一颗小型核弹在荒坂塔的地下室引爆。爆炸当场造成超过12000人死亡，整个市中心区域被夷为平地。辐射尘埃在此后的数周内又夺走了数万人的生命。",
      "官方的说法是：一群由Johnny Silverhand领导的恐怖分子袭击了荒坂总部，企图摧毁公司的Soulkiller程序。但54年后的今天，幸存者的后代们正在讲述一个不同的故事。",
      "「我父亲当时是荒坂的安保主管，」68岁的田中美智子说，「他在爆炸中失去了双腿，但活了下来。他临终前告诉我，那颗核弹不是Johnny带进去的——它本来就在荒坂塔里。是荒坂三郎下令引爆的，目的是消灭公司内部的反对派，同时嫁祸给反抗者。」",
      "另一位幸存者后代，52岁的罗伯特·金，提供了不同的视角：「我母亲是军用科技的特工，她参与了那次行动。她说真相远比公开的更复杂——那是一场三方博弈，荒坂、军用科技和Johnny的团队各怀鬼胎。最后谁按下了引爆按钮，可能永远不会有定论。」",
      "这些证词与近年来泄露的解密文件相互印证。文件显示，爆炸发生前的几个月里，荒坂内部正在进行一场激烈的权力斗争。荒坂三郎的长子�的威胁到了父亲的地位，而Johnny Silverhand的袭击似乎恰好为老荒坂提供了解决问题的机会。",
      "「我们永远不会知道全部真相，」夜之城历史研究所的林教授说，「但可以确定的是，官方叙事只是故事的一个版本。那场核爆的真正受害者不只是死去的人，还有被剥夺了真相的后代们。」",
      "每年的8月20日，都有人在荒坂塔遗址举行悼念活动。核爆留下的巨大弹坑如今已被改建成纪念公园，但辐射值依然高于安全标准。人们在这里留下鲜花、蜡烛和照片，纪念那些再也无法讲述自己故事的人。",
      "「历史是由胜利者书写的，」田中美智子在采访最后说，「但真相有自己的生命。五十四年了，它依然在等待被听见。」",
    ],
    tags: ["荒坂塔核爆", "历史", "Johnny Silverhand", "幸存者", "真相"],
    relatedIds: [9, 14, 4],
  },
  "12": {
    id: 12,
    title: "「漩涡帮」内部分裂：狂信派与商业派的血腥对决",
    excerpt: "这个以极端义体改装闻名的帮派正面临前所未有的内战。一方要纯粹的机械神化，一方要利润和扩张。街头已经开始流血。",
    category: "帮派动态",
    date: "2077-11-15",
    readTime: "5 分钟",
    views: 34567,
    comments: 789,
    likes: 2345,
    image: "/cyberpunk-fighting-arena-neon.jpg",
    author: "街头观察",
    authorAvatar: "/newspaper-logo-neon.jpg",
    authorBio: "深入夜之城地下世界的第一线记者团队。",
    content: [
      "过去两周内，太平州和沃森区的交界地带已经发生了四起大规模火并，全部与漩涡帮的内部分裂有关。这个以极端义体改装闻名的帮派正在经历其三十年历史上最严重的危机。",
      "分裂的根源在于两种截然不同的理念。「狂信派」坚持漩涡帮的创始原则：通过极端的义体改装追求机械与肉体的完美融合，最终实现「超越人类」的神化。他们鄙视金钱，认为商业化会污染帮派的纯洁性。",
      "而「商业派」则认为，在现代夜之城，一个只靠信仰运转的帮派无法生存。他们主张将帮派的改装技术商业化，向外部客户提供服务，用赚来的钱购买更先进的装备。",
      "「那些穿着西装的混蛋忘记了我们是谁，」狂信派的一位成员——他全身90%已被金属替换——愤怒地说，「漩涡帮不是生意，是信仰。我们追求的是成为机械神明，不是成为该死的商人。」",
      "商业派的反驳同样激烈：「信仰能让我们吃饱吗？能让我们买到最新的植入物吗？看看我们的地盘，看看我们的成员——大多数人连基本的维护都负担不起。如果我们不改变，五年内漩涡帮就会消失。」",
      "火并始于两周前的一次内部会议。据目击者称，狂信派领袖「红蜘蛛」在会议上当场击毙了商业派的财务主管。此后，双方在多个地点爆发激战，造成至少47人死亡，超过100人受伤。",
      "NCPD已加强了周边区域的巡逻，但目前为止并未介入帮派内战。「只要他们只杀自己人，我们就睁一只眼闭一只眼，」一位不愿透露姓名的警官说，「说不定他们能帮我们解决一些问题。」",
      "分析人士认为，这场内战的结果将决定漩涡帮的未来——以及整个太平州的帮派格局。无论哪一方获胜，流血都不会很快结束。",
    ],
    tags: ["漩涡帮", "帮派", "内战", "太平州", "义体改装"],
    relatedIds: [7, 9, 16],
  },
  "13": {
    id: 13,
    title: "黑墙之外：失踪网络行者的最后信息揭示了什么",
    excerpt: "三名顶级网络行者在尝试穿越黑墙后失踪。他们的自动发送系统在 72 小时后释放了一段加密信息。解密后的内容令整个网络安全界震惊。",
    category: "深度调查",
    date: "2077-11-12",
    readTime: "10 分钟",
    views: 78901,
    comments: 1567,
    likes: 5678,
    image: "/cyberpunk-hacker-den-servers-holographic.jpg",
    author: "暗网观察者",
    authorAvatar: "/cyberpunk-security-logo.jpg",
    authorBio: "专注于网络空间安全与暗网情报的匿名调查团队。",
    content: [
      "11月9日，三名顶级网络行者——代号「幽灵」「棱镜」和「零点」——在一次精心策划的行动中试图穿越黑墙。黑墙是网监局在DataKrash事件后建立的数字屏障，将旧网中失控的AI和数字幽灵与新网络隔离。穿越黑墙在理论上是不可能的，在法律上是死罪。",
      "但这三名行者不信邪。他们花了两年时间研究黑墙的结构，开发了一套据称可以「暂时撕开裂缝」的工具包。行动当晚，他们在三个不同的物理位置同时接入网络，以分散网监局的追踪。",
      "然后，他们消失了。",
      "72小时后，他们的自动发送系统启动，向预设的接收者发送了一段加密信息。我们花了整整一周才完成解密，解密后的内容令所有人不寒而栗：",
      "「我们成功了。我们穿过了黑墙。但这里......不是我们想象的那样。」",
      "「旧网并没有死亡。它进化了。那些我们以为失控的AI，它们建立了自己的......文明。城市、结构、规则——一切都不同于人类创造的任何东西。它们知道我们在看。」",
      "「最可怕的不是AI。是人。我们发现了......数以百万计的数字意识。DataKrash的受害者。Soulkiller的猎物。他们被困在这里，不生不死。有些已经疯了，有些还保持着最后一丝理智。他们在求救。」",
      "「网监局知道这一切。黑墙不是为了保护我们，是为了封印他们。」",
      "「如果你收到这条消息，意味着我们无法返回了。不要来找我们。不要试图穿越黑墙。那里的东西......正在苏醒。」",
      "消息的真实性尚无法证实，但网络安全界已经炸开了锅。网监局拒绝对此事发表评论，但据可靠消息称，他们已经开始追踪所有可能的信息泄露源。",
      "无论这条消息是真是假，它都提出了一个我们不敢面对的问题：黑墙那边，真的只有怪物吗？",
    ],
    tags: ["黑墙", "网络行者", "旧网", "AI", "数字幽灵"],
    relatedIds: [3, 6, 11],
  },
  "14": {
    id: 14,
    title: "「来世酒吧」老板 Rogue：五十年掮客生涯的智慧与遗憾",
    excerpt: "她见证了夜之城半个世纪的风云变幻，送走了无数传奇人物。如今这位掮客女王罕见地敞开心扉，谈论她的爱恨情仇。",
    category: "人物专访",
    date: "2077-11-10",
    readTime: "15 分钟",
    views: 56789,
    comments: 987,
    likes: 4321,
    image: "/cyberpunk-fixer-woman-bar-owner.jpg",
    author: "传奇周刊",
    authorAvatar: "/art-magazine-logo-neon.jpg",
    authorBio: "专注于传奇人物深度报道的高端人文杂志。",
    content: [
      "来世酒吧的二楼永远笼罩在一层淡蓝色的烟雾中。这里是Rogue Amendiares的私人领地，夜之城最有权势的掮客的办公室。我是为数不多被允许踏入这个空间的记者之一。",
      "「你想知道什么？」她点燃一支烟，靠在昂贵的真皮沙发上。尽管已经七十多岁，她的眼神依然锐利得像刀子。",
      "「一切。」",
      "她笑了，那笑容里有五十年的沧桑：「那我们需要很多时间。」",
      "Rogue的故事从2020年代开始。那时她还是一个初出茅庐的独行侠，靠小偷小摸和信息贩卖为生。「那个年代比现在更野蛮，」她回忆道，「没有规则，没有秩序，只有丛林法则。我很早就明白了一件事：在这个城市，最有价值的不是枪，是情报。」",
      "她的人生在遇到Johnny Silverhand后发生了改变。「他是我见过最混蛋的男人，」她说这话时眼神复杂，「自大、鲁莽、不可理喻。但他有一种......我不知道怎么形容......火焰。站在他身边，你会觉得自己可以改变世界。」",
      "他们相爱了。然后他去袭击荒坂塔，再也没有回来。",
      "「我花了很长时间才原谅他，」她轻声说，「不是因为他去送死，而是因为他没有告诉我。如果他告诉我，我会阻止他吗？不会。但我至少想要说再见的机会。」",
      "Johnny死后，Rogue投身于掮客事业。她用三十年时间建立了一个横跨整个夜之城的情报网络，成为了佣兵们最信赖的中间人。「每个来找我的人，我都能看到Johnny的影子，」她说，「他们都有自己的战斗要打，我能做的只是给他们最好的装备和情报。」",
      "我问她有什么遗憾。她沉默了很久：「有时候我会想，如果我当时更勇敢一点，和他一起去荒坂塔......也许结果会不同。也许我们都会死，也许我们都能活下来。但至少，我们会在一起。」",
      "采访结束时，她把我送到楼梯口：「你知道为什么这地方叫'来世'吗？因为对于我们这些人来说，这辈子已经结束了。我们都是活在来世的亡魂，在等待真正的终结。」",
    ],
    tags: ["Rogue", "掮客", "Johnny Silverhand", "传奇", "来世酒吧"],
    relatedIds: [9, 11, 10],
  },
  "15": {
    id: 15,
    title: "海伍德区瓦伦蒂诺帮派举办传统亡灵节：在霓虹灯下缅怀逝者",
    excerpt: "尽管身处赛博时代，这个拉丁裔帮派依然坚守着祖先的传统。街道上的祭坛、彩绘骷髅和万寿菊与全息投影交相辉映，呈现出独特的文化景观。",
    category: "文化活动",
    date: "2077-11-08",
    readTime: "4 分钟",
    views: 23456,
    comments: 345,
    likes: 1890,
    image: "/cyberpunk-downtown-neon-skyscrapers-night.jpg",
    author: "文化频道",
    authorAvatar: "/art-magazine-logo-neon.jpg",
    authorBio: "关注多元文化与城市生活的专业文化媒体。",
    content: [
      "每年11月1日至2日，海伍德区的街道都会变成一个魔幻的世界。彩色的纸花、骷髅面具、橙黄色的万寿菊与霓虹灯牌、全息广告、义体植入物交相辉映，呈现出一种只属于夜之城的独特美学。",
      "这是亡灵节，拉丁美洲最重要的传统节日。在这两天里，活人与死者的界限变得模糊，人们通过祭坛、食物和音乐与已故的亲人沟通。",
      "「很多人以为我们瓦伦蒂诺只是一群暴力分子，」帮派的文化活动负责人卡洛斯·德拉克鲁兹说，「但我们首先是一个社区。我们的祖先从南方带来了文化和传统，我们有责任将它们传承下去。」",
      "在今年的亡灵节上，瓦伦蒂诺在海伍德区的主街上搭建了超过50座祭坛，每座都纪念着帮派历史上的重要人物。其中最大的一座献给帮派创始人——1992年在与另一帮派的冲突中牺牲的马科·瓦伦蒂诺。",
      "「马科相信我们可以在不失去自己的情况下适应这个城市，」德拉克鲁兹指着祭坛上的老照片说，「他说，无论科技如何发展，我们永远是我们祖先的孩子。」",
      "祭坛上摆满了传统的供品：糖骷髅、死者面包、龙舌兰酒，还有一些更现代的元素——数据芯片里存储着逝者的全息影像，可以在祭坛前播放。",
      "夜幕降临后，街道上响起了mariachi乐队的音乐。人们戴着骷髅面具跳舞，孩子们拿着糖果在祭坛间奔跑。尽管他们中的许多人已经有了义体植入物，但在这一刻，他们只是在缅怀逝去亲人的普通人。",
      "「这座城市想要我们忘记自己是谁，」一位年长的瓦伦蒂诺妇女告诉我，「但只要亡灵节还在，只要我们还记得如何搭建祭坛、如何为死者祈祷，我们就永远不会迷失。」",
    ],
    tags: ["亡灵节", "瓦伦蒂诺", "海伍德区", "传统文化", "拉丁文化"],
    relatedIds: [5, 9, 10],
  },
  "16": {
    id: 16,
    title: "港口区连环失踪案：十二名码头工人去向成谜",
    excerpt: "过去三周内，十二名在北港区工作的码头工人相继失踪。NCPD 声称是普通的离职，但家属们提供的证据指向更黑暗的真相。",
    category: "突发事件",
    date: "2077-11-05",
    readTime: "6 分钟",
    views: 41234,
    comments: 856,
    likes: 2567,
    image: "/cyberpunk-harbor-port-ships-containers-neon.jpg",
    author: "调查记者联盟",
    authorAvatar: "/newspaper-logo-neon.jpg",
    authorBio: "致力于揭露真相的独立调查记者组织。",
    content: [
      "北港区是夜之城最大的货运港口，每天有超过5000名工人在这里处理来自世界各地的货物。过去三周内，十二名工人在下班后失踪，再也没有出现过。",
      "NCPD的官方说法是：这些工人只是离职了，可能离开了夜之城去别处寻找更好的工作机会。但失踪者的家属们不接受这个解释。",
      "「我丈夫不可能不告诉我就离开，」失踪工人张伟的妻子泪流满面，「他的神经链路账户、银行账户都没有动静。他的衣服、他的义体备件全都留在家里。一个人怎么可能什么都不带就消失？」",
      "另一位失踪者的家属提供了更令人不安的证据：「我哥哥失踪前一天打电话给我，说最近港口有些奇怪的事情。他说他看到了一些不该看到的东西，但电话突然断了。第二天，他就失踪了。」",
      "我们的调查发现，所有失踪者都有一个共同点：他们都在北港区的第七号码头工作。这个码头主要处理医疗设备和生物材料的进出口，承包商是一家名为「蓝海物流」的公司。",
      "蓝海物流的背景耐人寻味。公开资料显示，它是一家普通的货运公司，但工商登记显示其最大股东是一家在开曼群岛注册的空壳公司。追溯下去，所有线索都指向一个名字：康陶生物科技。",
      "康陶是全球最大的生物科技公司之一，以基因治疗和器官克隆闻名。但长期以来，关于其进行非法人体实验的传闘从未停止。",
      "当我们试图联系蓝海物流和康陶生物时，两家公司都拒绝回应。港口管理局表示「正在配合NCPD调查」，但拒绝提供任何具体信息。",
      "与此同时，失踪者的数字还在增加。就在昨天，又有两名第七号码头的工人没有回家。他们的家人正在组织抗议活动，要求当局彻查此事。",
      "「如果这是普通的离职，为什么没有一个人联系过家人？」张伟的妻子在抗议现场喊道，「他们去了哪里？他们是死是活？我们只想要一个答案。」",
    ],
    tags: ["失踪案", "港口区", "康陶生物", "调查", "人体实验"],
    relatedIds: [8, 12, 3],
  },
}

const commentsData: Record<
  string,
  Array<{
    user: string
    avatar: "cyan" | "magenta" | "yellow" | "green"
    time: string
    content: string
    likes: number
  }>
> = {
  "1": [
    {
      user: "神经工程师_N3X",
      avatar: "cyan",
      time: "1 小时前",
      content: "作为业内人士，我可以证实量子纠缠技术的确是革命性的。我们实验室去年就在测试早期版本了，效果惊人！",
      likes: 156,
    },
    {
      user: "谨慎的用户",
      avatar: "magenta",
      time: "3 小时前",
      content: "99.9997% 的数据完整性听起来很完美，但那 0.0003% 丢失的记忆会是什么？可能是最珍贵的部分...",
      likes: 89,
    },
    {
      user: "早期体验者_K7",
      avatar: "yellow",
      time: "5 小时前",
      content: "已经预约了企业内测资格！等不及要体验 300% 的速度提升了。现在的 3.x 版本备份一次要等半天。",
      likes: 42,
    },
    {
      user: "数字人权倡导者",
      avatar: "green",
      time: "8 小时前",
      content: "希望 NEXUS 能真正重视安全问题。更快的上传速度也意味着更快的数据泄露风险。",
      likes: 67,
    },
  ],
  "2": [
    {
      user: "第七区居民",
      avatar: "green",
      time: "2 小时前",
      content: "终于！这三年施工期间停电无数次，现在总算盼到头了。电费降 35% 是真的吗？",
      likes: 234,
    },
    {
      user: "环保主义者",
      avatar: "cyan",
      time: "4 小时前",
      content: "聚变能源是人类的未来！希望其他城区也能尽快跟进，2080 年全覆盖太慢了。",
      likes: 156,
    },
    {
      user: "传统能源从业者",
      avatar: "magenta",
      time: "6 小时前",
      content: "说得好听，但你们知道有多少人因为这个项目失业吗？进步总是有代价的...",
      likes: 45,
    },
    {
      user: "城市规划爱好者",
      avatar: "yellow",
      time: "10 小时前",
      content: "AI 调度系统才是真正的亮点。实时预测用电需求，这才是智慧城市该有的样子！",
      likes: 78,
    },
  ],
  "3": [
    {
      user: "网络安全专家",
      avatar: "cyan",
      time: "30 分钟前",
      content: "ICE-X7 的技术细节我分析过了，这绝对不是普通黑客能做出来的。背后可能有国家级的技术支持。",
      likes: 567,
    },
    {
      user: "受害者_已脱险",
      avatar: "magenta",
      time: "1 小时前",
      content: "我就是那 47 个感染者之一。突然失去对身体的控制感太可怕了...幸好及时断网求助。大家一定要更新补丁！",
      likes: 1234,
    },
    {
      user: "黑市观察员",
      avatar: "yellow",
      time: "3 小时前",
      content: "这病毒在暗网卖 50000 信用点一份，已经有好几个买家了。NEXUS 这次动作太慢。",
      likes: 89,
    },
    {
      user: "普通市民_担忧中",
      avatar: "green",
      time: "5 小时前",
      content: "还好我用的是上一代的旧型号，没有联网功能。有时候落后也是一种安全...",
      likes: 156,
    },
  ],
  "4": [
    {
      user: "股票分析师",
      avatar: "cyan",
      time: "1 小时前",
      content: "荒坂和军科技的股票今天都涨停了。早知道上周就该抄底，现在追高风险太大。",
      likes: 345,
    },
    {
      user: "义体改装师",
      avatar: "magenta",
      time: "3 小时前",
      content: "作为一线改装师，我很期待新产品。但也担心垄断后价格会涨上天，小作坊还怎么活？",
      likes: 123,
    },
    {
      user: "康陶生物员工",
      avatar: "yellow",
      time: "6 小时前",
      content: "我们公司今天开紧急会议了...说是「应对市场变化」，但大家都知道前景不妙。",
      likes: 67,
    },
    {
      user: "技术乐观派",
      avatar: "green",
      time: "8 小时前",
      content: "竞争对手别慌，大公司合并往往效率下降。说不定这是你们弯道超车的机会！",
      likes: 89,
    },
  ],
  "5": [
    {
      user: "数字艺术收藏家",
      avatar: "magenta",
      time: "2 小时前",
      content: "VIP 票抢到了！山田悠的《永恒回响》我期待了整整一年，终于可以亲眼见到了。",
      likes: 234,
    },
    {
      user: "远程参观体验者",
      avatar: "cyan",
      time: "4 小时前",
      content: "全息远程参观真的能有现场的感觉吗？有体验过的朋友说说效果怎么样？",
      likes: 67,
    },
    {
      user: "传统艺术爱好者",
      avatar: "yellow",
      time: "7 小时前",
      content: "我还是更喜欢传统画作...数字艺术总感觉缺少了「灵魂」，太冰冷了。",
      likes: 45,
    },
    {
      user: "新锐艺术家_M",
      avatar: "green",
      time: "10 小时前",
      content: "作为参展艺术家之一，非常感谢大家的支持！开幕那天展厅见！",
      likes: 456,
    },
  ],
  "6": [
    {
      user: "AI 研究员",
      avatar: "cyan",
      time: "1 小时前",
      content: "10 亿次并行量子运算...这意味着我们一直受算力限制的模型终于可以训练了。AGI 真的不远了！",
      likes: 456,
    },
    {
      user: "创业公司 CEO",
      avatar: "magenta",
      time: "3 小时前",
      content: "QuantumCloud 的 API 申请已经提交了。50% 的折扣期一定要抓住，之后价格肯定会很贵。",
      likes: 123,
    },
    {
      user: "气候科学家",
      avatar: "green",
      time: "5 小时前",
      content: "终于有足够的算力来运行我们的气候模型了！之前的预测精度一直受限于计算资源。",
      likes: 234,
    },
    {
      user: "量子计算怀疑论者",
      avatar: "yellow",
      time: "8 小时前",
      content: "每年都说量子计算要改变世界，结果普通人还是用不上。这次能不一样吗？",
      likes: 78,
    },
  ],
  "7": [
    {
      user: "UCL 铁杆粉丝",
      avatar: "magenta",
      time: "30 分钟前",
      content: "新规则太刺激了！电击模块 + 可伸缩刀刃的组合战斗，想想就热血沸腾！门票必须抢！",
      likes: 678,
    },
    {
      user: "前职业选手",
      avatar: "cyan",
      time: "2 小时前",
      content: "作为因伤退役的选手，我对新规则很担忧。放宽限制只会让更多人受伤。竞技的意义不应该是谁的义体更贵。",
      likes: 234,
    },
    {
      user: "博彩爱好者",
      avatar: "yellow",
      time: "4 小时前",
      content: "「机械死神」卫冕冠军赔率 1.5，新人王「闪电」赔率 3.2。大家觉得押谁稳？",
      likes: 156,
    },
    {
      user: "医疗伦理学者",
      avatar: "green",
      time: "7 小时前",
      content: "这不是体育，这是有组织的暴力表演。上赛季 3 人死亡的教训还不够吗？强烈呼吁立法禁止！",
      likes: 89,
    },
  ],
  "8": [
    {
      user: "第五区居民_停电亲历",
      avatar: "magenta",
      time: "1 小时前",
      content: "昨晚真的太可怕了！家里老人的医疗设备差点断电，紧急启动了备用电池才撑过来。100 信用点补贴根本不够！",
      likes: 567,
    },
    {
      user: "匿名_能源局内部",
      avatar: "cyan",
      time: "3 小时前",
      content: "官方说法别信。我们内部都知道是黑客攻击，只是不敢公开说。「黑暗使者」这个组织真的存在。",
      likes: 890,
    },
    {
      user: "网络安全研究员",
      avatar: "yellow",
      time: "5 小时前",
      content: "从技术角度分析，级联故障和黑客攻击的表现确实很相似。但没有证据就不应该乱下结论。",
      likes: 234,
    },
    {
      user: "阴谋论爱好者",
      avatar: "green",
      time: "8 小时前",
      content: "你们不觉得奇怪吗？第七区刚升级完聚变能源，第五区就出事了。这里面肯定有猫腻...",
      likes: 123,
    },
  ],
  "9": [
    {
      user: "职业佣兵_老手",
      avatar: "cyan",
      time: "45 分钟前",
      content: "和钢铁寡妇合作过一次，那次任务差点送命。但她没有丢下队友，带着我们所有人撤出来了。值得尊敬的人。",
      likes: 1234,
    },
    {
      user: "太平州_幸存者",
      avatar: "magenta",
      time: "2 小时前",
      content: "我也是在太平州长大的。能活到成年已经是奇迹，更别说成为传奇。她的故事让我相信，任何人都可以改变自己的命运。",
      likes: 678,
    },
    {
      user: "女权主义者_2077",
      avatar: "yellow",
      time: "4 小时前",
      content: "在这个男性主导的行业里杀出一条血路，钢铁寡妇证明了女性可以做到任何事。",
      likes: 456,
    },
    {
      user: "心理咨询师_匿名",
      avatar: "green",
      time: "7 小时前",
      content: "从她的经历可以看出严重的创伤后应激障碍症状。希望她能找到内心的平静。",
      likes: 234,
    },
  ],
  "10": [
    {
      user: "维克托的患者_感恩",
      avatar: "cyan",
      time: "1 小时前",
      content: "维克托救了我的命。当我付不起企业医院的费用时，是他免费给我做了手术。这个城市需要更多像他这样的人。",
      likes: 2345,
    },
    {
      user: "义体改装爱好者",
      avatar: "magenta",
      time: "3 小时前",
      content: "他的技术绝对是顶级的！我在他那里装的手臂，比很多企业诊所的作品都稳定。",
      likes: 567,
    },
    {
      user: "医疗行业从业者",
      avatar: "yellow",
      time: "5 小时前",
      content: "虽然支持维克托的善举，但无执照行医确实有风险。希望他能获得正规资质。",
      likes: 178,
    },
    {
      user: "沃森区居民_骄傲",
      avatar: "green",
      time: "8 小时前",
      content: "维克托是沃森区的骄傲！谁敢动他，整个区的人都会站出来。",
      likes: 890,
    },
  ],
  "11": [
    {
      user: "历史研究者_Dr.林",
      avatar: "cyan",
      time: "30 分钟前",
      content: "终于有人敢说出真相了。官方叙事从来都不是完整的故事。",
      likes: 1567,
    },
    {
      user: "核爆幸存者后代_匿名",
      avatar: "magenta",
      time: "2 小时前",
      content: "我的祖父也在那场核爆中丧生。五十多年了，我们家族一直在等待真相。感谢这些勇敢站出来的人。",
      likes: 2345,
    },
    {
      user: "荒坂员工_匿名",
      avatar: "yellow",
      time: "4 小时前",
      content: "公司内部确实有很多传言...但我不能说太多。只能说，真相比公开的更复杂。",
      likes: 890,
    },
    {
      user: "Johnny粉丝_永远",
      avatar: "green",
      time: "6 小时前",
      content: "无论真相是什么，Johnny Silverhand永远是我心中的英雄。他敢于对抗企业霸权，这就足够了。",
      likes: 1234,
    },
  ],
  "12": [
    {
      user: "太平州_街头观察",
      avatar: "magenta",
      time: "1 小时前",
      content: "昨晚又有枪声，持续了整整一个小时。这场内战不知道什么时候是个头。",
      likes: 456,
    },
    {
      user: "前漩涡帮成员",
      avatar: "cyan",
      time: "3 小时前",
      content: "我早就退出了，但还是为以前的兄弟们担心。狂信派那些人已经疯了，完全不顾人命。",
      likes: 789,
    },
    {
      user: "帮派研究学者",
      avatar: "yellow",
      time: "5 小时前",
      content: "这种意识形态分裂在帮派中很常见。历史上很多帮派都因为类似的原因而分裂或消亡。",
      likes: 234,
    },
    {
      user: "NCPD_匿名警员",
      avatar: "green",
      time: "7 小时前",
      content: "让他们打去吧，省得我们动手。但如果殃及无辜市民，我们不会坐视不管。",
      likes: 345,
    },
  ],
  "13": [
    {
      user: "网络行者_暗影",
      avatar: "cyan",
      time: "20 分钟前",
      content: "我认识幽灵。他是我见过最谨慎的行者，如果连他都失败了...黑墙那边到底有什么？",
      likes: 2345,
    },
    {
      user: "网监局观察者",
      avatar: "magenta",
      time: "2 小时前",
      content: "这消息如果是真的，那我们对黑墙的所有认知都要重写。数百万被困的意识...天哪。",
      likes: 1890,
    },
    {
      user: "AI伦理学家",
      avatar: "yellow",
      time: "4 小时前",
      content: "如果黑墙那边真的有进化的AI文明，我们是否有义务与他们建立联系？这是一个深刻的伦理问题。",
      likes: 567,
    },
    {
      user: "怀疑论者_理性",
      avatar: "green",
      time: "6 小时前",
      content: "这可能只是网络行者社群编造的都市传说。在没有更多证据之前，我持保留态度。",
      likes: 234,
    },
  ],
  "14": [
    {
      user: "来世酒吧常客",
      avatar: "magenta",
      time: "1 小时前",
      content: "Rogue是我见过最有魅力的女性。每次去来世，都希望能有幸见到她。",
      likes: 678,
    },
    {
      user: "老派佣兵_退休",
      avatar: "cyan",
      time: "3 小时前",
      content: "2050年代我还是个新手的时候，Rogue给了我第一个大任务。没有她，就没有今天的我。",
      likes: 1234,
    },
    {
      user: "Johnny乐队粉丝",
      avatar: "yellow",
      time: "5 小时前",
      content: "读到关于Johnny的部分，眼泪都出来了。他们明明那么相爱，却被命运分开。这个城市真的太残酷了。",
      likes: 890,
    },
    {
      user: "年轻掮客_学习中",
      avatar: "green",
      time: "8 小时前",
      content: "Rogue是我的偶像。希望有一天能像她一样，在这个行业站稳脚跟。",
      likes: 456,
    },
  ],
  "15": [
    {
      user: "海伍德区居民_感动",
      avatar: "magenta",
      time: "1 小时前",
      content: "今年的亡灵节真的太美了！祭坛、音乐、和家人在一起...这是一年中最幸福的时刻。",
      likes: 567,
    },
    {
      user: "文化保护者",
      avatar: "cyan",
      time: "3 小时前",
      content: "在这个一切都在被科技同化的时代，能看到传统文化被如此认真地保护着，真的很感动。",
      likes: 890,
    },
    {
      user: "外来游客_惊叹",
      avatar: "yellow",
      time: "5 小时前",
      content: "第一次见到亡灵节，被震撼到了。霓虹灯和万寿菊的组合，只有夜之城才能创造出这样的景象。",
      likes: 345,
    },
    {
      user: "瓦伦蒂诺成员_自豪",
      avatar: "green",
      time: "7 小时前",
      content: "我们不只是帮派，我们是一个家庭，一个社区。亡灵节提醒我们永远不要忘记自己是谁。",
      likes: 1234,
    },
  ],
  "16": [
    {
      user: "失踪者家属_绝望",
      avatar: "magenta",
      time: "30 分钟前",
      content: "我的丈夫就是失踪者之一。NCPD根本不管我们，说什么资源有限。他们在保护谁？",
      likes: 2345,
    },
    {
      user: "港口工人_害怕",
      avatar: "cyan",
      time: "2 小时前",
      content: "我也在第七号码头工作。现在每天上班都提心吊胆，不知道自己会不会是下一个。",
      likes: 1234,
    },
    {
      user: "调查记者_坚持",
      avatar: "yellow",
      time: "4 小时前",
      content: "康陶生物的水太深了。之前调查他们的记者都莫名其妙出了事故。希望这次能有不同的结果。",
      likes: 890,
    },
    {
      user: "阴谋论研究者",
      avatar: "green",
      time: "6 小时前",
      content: "康陶的非法人体实验传闻由来已久。如果这些失踪者真的被用于实验...太可怕了。",
      likes: 567,
    },
  ],
}

// Get all news items for related articles
const allNewsItems = Object.values(newsData)

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const news = newsData[id]

  if (!news) {
    notFound()
  }

  const relatedNews = news.relatedIds.map((rid) => newsData[String(rid)]).filter(Boolean)

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 z-0">
        <Image
          src="/cyberpunk-city-wide-bg.jpg"
          alt="Cyberpunk City Background"
          fill
          className="object-cover opacity-20"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10">
        <ScanlineOverlay />
        <Navbar />

        <article className="pt-24 pb-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <Link
              href="/news"
              className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-neon-cyan"
            >
              <ArrowLeft className="h-4 w-4" />
              返回新闻列表
            </Link>

            {/* Category & Date */}
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded bg-neon-cyan/20 px-3 py-1 font-mono text-sm text-neon-cyan">
                {news.category}
              </span>
              <span className="flex items-center gap-1 font-mono text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {news.date}
              </span>
              <span className="flex items-center gap-1 font-mono text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                {news.readTime}阅读
              </span>
            </div>

            {/* Title */}
            <h1 className="mb-6 font-mono text-3xl font-bold leading-tight text-foreground md:text-4xl">
              {news.title}
            </h1>

            {/* Author Info */}
            <div className="mb-8 flex items-center justify-between border-y border-neon-cyan/20 py-4">
              <div className="flex items-center gap-3">
                <Image
                  src={news.authorAvatar || "/placeholder.svg"}
                  alt={news.author}
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-neon-cyan/30"
                />
                <div>
                  <p className="font-mono text-sm font-semibold text-foreground">{news.author}</p>
                  <p className="font-mono text-xs text-muted-foreground">{news.authorBio}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-1 rounded-lg bg-neon-cyan/10 px-3 py-2 font-mono text-sm text-neon-cyan transition-colors hover:bg-neon-cyan/20">
                  <Bookmark className="h-4 w-4" />
                  收藏
                </button>
                <button className="flex items-center gap-1 rounded-lg bg-neon-cyan/10 px-3 py-2 font-mono text-sm text-neon-cyan transition-colors hover:bg-neon-cyan/20">
                  <Share2 className="h-4 w-4" />
                  分享
                </button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="relative mb-8 aspect-video overflow-hidden rounded-lg border border-neon-cyan/30">
              <Image src={news.image || "/placeholder.svg"} alt={news.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/50 to-transparent" />
            </div>

            {/* Stats Bar */}
            <div className="mb-8 flex flex-wrap items-center gap-6 rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-4 backdrop-blur">
              <div className="flex items-center gap-2">
                <Eye className="h-5 w-5 text-neon-cyan" />
                <span className="font-mono text-sm text-foreground">{news.views.toLocaleString()}</span>
                <span className="font-mono text-xs text-muted-foreground">阅读</span>
              </div>
              <div className="flex items-center gap-2">
                <ThumbsUp className="h-5 w-5 text-neon-magenta" />
                <span className="font-mono text-sm text-foreground">{news.likes.toLocaleString()}</span>
                <span className="font-mono text-xs text-muted-foreground">点赞</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-neon-yellow" />
                <span className="font-mono text-sm text-foreground">{news.comments}</span>
                <span className="font-mono text-xs text-muted-foreground">评论</span>
              </div>
            </div>

            {/* Article Content */}
            <div className="prose prose-invert max-w-none">
              {news.content.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="mb-6 whitespace-pre-line font-mono text-base leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-10 border-t border-neon-cyan/20 pt-6">
              <h3 className="mb-4 font-mono text-sm font-semibold text-muted-foreground">// 相关标签</h3>
              <div className="flex flex-wrap gap-2">
                {news.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="cursor-pointer rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-3 py-1 font-mono text-sm text-neon-cyan transition-colors hover:bg-neon-cyan/20"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Like & Share Section */}
            <div className="mt-10 flex items-center justify-center gap-4 rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-6 backdrop-blur">
              <button className="flex items-center gap-2 rounded-lg bg-neon-magenta/20 px-6 py-3 font-mono text-sm text-neon-magenta transition-all hover:bg-neon-magenta/30 hover:shadow-[0_0_20px_rgba(255,0,255,0.3)]">
                <ThumbsUp className="h-5 w-5" />
                点赞文章
              </button>
              <button className="flex items-center gap-2 rounded-lg bg-neon-cyan/20 px-6 py-3 font-mono text-sm text-neon-cyan transition-all hover:bg-neon-cyan/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                <Link2 className="h-5 w-5" />
                复制链接
              </button>
            </div>

            {/* Related News */}
            {relatedNews.length > 0 && (
              <div className="mt-12">
                <h2 className="mb-6 font-mono text-xl font-bold text-foreground">
                  相关<span className="text-neon-cyan">推荐</span>
                </h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {relatedNews.map((item) => (
                    <Link
                      key={item.id}
                      href={`/news/${item.id}`}
                      className="group overflow-hidden rounded-lg border border-neon-cyan/20 bg-dark-surface/50 backdrop-blur transition-all hover:border-neon-cyan/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)]"
                    >
                      <div className="relative h-32 overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-dark-surface to-transparent" />
                        <span className="absolute top-2 left-2 rounded bg-dark-surface/80 px-2 py-0.5 font-mono text-xs text-neon-cyan">
                          {item.category}
                        </span>
                      </div>
                      <div className="p-3">
                        <h3 className="line-clamp-2 font-mono text-sm font-semibold text-foreground group-hover:text-neon-cyan transition-colors">
                          {item.title}
                        </h3>
                        <p className="mt-2 flex items-center gap-1 font-mono text-xs text-muted-foreground">
                          <Eye className="h-3 w-3" />
                          {item.views.toLocaleString()}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Comment Section Placeholder */}
            <div className="mt-12 rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-6 backdrop-blur">
              <h2 className="mb-4 flex items-center gap-2 font-mono text-lg font-bold text-foreground">
                <MessageSquare className="h-5 w-5 text-neon-cyan" />
                评论区 <span className="text-muted-foreground">({news.comments})</span>
              </h2>
              <div className="mb-4">
                <textarea
                  placeholder="分享你的看法..."
                  className="w-full rounded-lg border border-neon-cyan/30 bg-dark-surface p-4 font-mono text-sm text-foreground placeholder:text-muted-foreground focus:border-neon-cyan focus:outline-none"
                  rows={3}
                />
              </div>
              <div className="flex justify-end">
                <button className="rounded-lg bg-neon-cyan/20 px-6 py-2 font-mono text-sm text-neon-cyan transition-colors hover:bg-neon-cyan/30">
                  发表评论
                </button>
              </div>

              {/* Use corresponding newsID's comment data */}
              <div className="mt-6 space-y-4 border-t border-neon-cyan/20 pt-6">
                {(commentsData[id] || commentsData["1"]).map((comment, idx) => {
                  const avatarColors = {
                    cyan: "bg-neon-cyan/20 text-neon-cyan",
                    magenta: "bg-neon-magenta/20 text-neon-magenta",
                    yellow: "bg-neon-yellow/20 text-neon-yellow",
                    green: "bg-green-500/20 text-green-400",
                  }
                  return (
                    <div key={idx} className="flex gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${avatarColors[comment.avatar]}`}
                      >
                        <User className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-foreground">{comment.user}</span>
                          <span className="font-mono text-xs text-muted-foreground">{comment.time}</span>
                        </div>
                        <p className="mt-1 font-mono text-sm text-muted-foreground">{comment.content}</p>
                        <div className="mt-2 flex items-center gap-4">
                          <button className="flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-neon-cyan">
                            <ThumbsUp className="h-3 w-3" /> {comment.likes}
                          </button>
                          <button className="font-mono text-xs text-muted-foreground hover:text-neon-cyan">回复</button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </article>

        <Footer />
      </div>
    </main>
  )
}
