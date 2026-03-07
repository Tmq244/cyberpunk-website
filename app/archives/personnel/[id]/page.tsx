"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanlineOverlay } from "@/components/scanline-overlay"
import {
  Users,
  ArrowLeft,
  Calendar,
  Eye,
  Star,
  Shield,
  Heart,
  Skull,
  Target,
  MapPin,
  Briefcase,
  Clock,
  ChevronRight,
  Quote,
  AlertTriangle,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { useParams } from "next/navigation"

// Extended personnel data with full stories
const personnelData: Record<string, {
  id: number
  name: string
  alias?: string
  title: string
  role: string
  status: "活跃" | "已故" | "失踪" | "未知"
  threatLevel: "低" | "中" | "高" | "极高"
  affiliation: string
  location: string
  image: string
  coverImage: string
  tags: string[]
  birthYear?: string
  deathYear?: string
  classification: string
  views: number
  rating: number
  summary: string
  background: string[]
  keyEvents: Array<{
    year: string
    title: string
    description: string
  }>
  relationships: Array<{
    name: string
    relation: string
    status: string
  }>
  quotes: string[]
  skills: string[]
  relatedPersonnel: number[]
}> = {
  "1": {
    id: 1,
    name: "Johnny Silverhand",
    alias: "摇滚客传奇",
    title: "Johnny Silverhand - 传奇档案",
    role: "传奇摇滚客 / 反企业斗士",
    status: "已故",
    threatLevel: "高",
    affiliation: "武士乐队 / 反抗运动",
    location: "荒坂塔遗址（最后确认）",
    image: "/cyberpunk-rocker-male-silver-hair.jpg",
    coverImage: "/cyberpunk-city-hero-bg.jpg",
    tags: ["传奇", "摇滚客", "反抗者", "武士乐队"],
    birthYear: "1988",
    deathYear: "2023",
    classification: "机密",
    views: 567890,
    rating: 5.0,
    summary: "Johnny Silverhand，原名Robert John Linder，是武士乐队的主唱和灵魂人物，也是夜之城反企业运动的象征性人物。2023年带领袭击队伍攻入荒坂塔，引爆核弹，造成数万人死亡。官方记录显示他死于当场，但关于他的数字意识残留的传闻从未停止。",
    background: [
      "Johnny Silverhand出生于1988年的德克萨斯州，原名Robert John Linder。年轻时加入美国陆军，参加了中美洲战争。在战争中失去了左臂，被替换为标志性的银色义体手臂，这也成为他艺名的由来。",
      "战争的创伤让他对政府和企业产生了深深的不信任。退伍后，他来到夜之城，组建了武士乐队。他的音乐充满了对企业霸权的愤怒和对自由的渴望，迅速在地下音乐界引起轰动。",
      "2008年，Johnny与荒坂集团结下了不解之仇。他的女友Alt Cunningham被荒坂绑架，迫使她开发Soulkiller程序。Johnny试图营救她，但行动失败，Alt的肉体死亡，意识被困在网络空间。",
      "此后十五年，Johnny一直在秘密策划对荒坂的报复。2023年，他联合军用科技和一群佣兵，对荒坂塔发动了致命袭击。行动的细节至今众说纷纭，但最终结果是一枚小型核弹在荒坂塔地下室引爆，夷平了整个市中心区域。",
      "官方记录显示Johnny死于Adam Smasher之手，尸体从未找到。然而，民间一直流传着关于他的传说——有人说他的意识被困在Soulkiller中，有人说他正在等待复仇的机会，也有人说他已经与Alt在数字空间重聚。无论真相如何，Johnny Silverhand已经成为反抗精神的永恒象征。",
    ],
    keyEvents: [
      { year: "1988", title: "出生", description: "出生于德克萨斯州一个工人家庭" },
      { year: "2003", title: "参军", description: "加入美国陆军，被派往中美洲战场" },
      { year: "2008", title: "武士乐队成立", description: "退伍后在夜之城组建武士乐队" },
      { year: "2013", title: "Alt被绑架", description: "女友Alt Cunningham被荒坂绑架，首次袭击荒坂塔" },
      { year: "2023", title: "荒坂塔核爆", description: "带领袭击队攻入荒坂塔，引爆核弹，确认死亡" },
    ],
    relationships: [
      { name: "Alt Cunningham", relation: "恋人", status: "数字化存在" },
      { name: "Rogue Amendiares", relation: "前恋人/战友", status: "活跃" },
      { name: "Kerry Eurodyne", relation: "乐队成员/挚友", status: "活跃" },
      { name: "Adam Smasher", relation: "宿敌", status: "活跃" },
    ],
    quotes: [
      "「Wake the fuck up, Samurai. We have a city to burn.」",
      "「如果有一天我的时间到了，我希望是在与企业的战斗中倒下，而不是在医院的病床上慢慢腐烂。」",
      "「他们可以杀死摇滚客，但杀不死摇滚精神。」",
    ],
    skills: ["音乐创作", "武器专家", "领导力", "战术策划", "激励演说"],
    relatedPersonnel: [3, 5, 2],
  },
  "2": {
    id: 2,
    name: "Saburo Arasaka",
    alias: "企业帝王",
    title: "Saburo Arasaka - 企业帝王",
    role: "荒坂集团 CEO / 绝对统治者",
    status: "活跃",
    threatLevel: "极高",
    affiliation: "荒坂集团",
    location: "东京 / 夜之城荒坂塔",
    image: "/cyberpunk-japanese-old-businessman.jpg",
    coverImage: "/arasaka-corporation-cyberpunk-building.jpg",
    tags: ["企业", "荒坂", "领袖", "永生"],
    birthYear: "1919",
    classification: "限制",
    views: 345678,
    rating: 4.9,
    summary: "荒坂三郎，150多岁高龄，通过先进的生命延续技术维持着对荒坂帝国的控制。他是企业时代的活化石，亲身经历了四次企业战争。其对永生的执念和对权力的渴望塑造了当今世界的格局。",
    background: [
      "荒坂三郎出生于1919年的东京，是荒坂家族的嫡系后裔。他的祖父荒坂荣创立了荒坂集团的前身——一家小型制造公司。在二战期间，年轻的三郎亲眼目睹了日本的毁灭，这段经历塑造了他对权力和控制的执念。",
      "战后，三郎接手了家族企业，并将其转型为安保和军事承包商。在冷战时期，荒坂集团迅速扩张，成为全球最大的私人安保公司。三郎的商业手段冷酷无情，任何阻碍他的人都会被无情清除。",
      "进入21世纪后，三郎开始痴迷于永生技术。他投入巨资研发Soulkiller和意识转移技术，目的是让自己的意识能够永远存活。有传言说他已经准备好了多个年轻的克隆体，只等技术成熟就转移意识。",
      "2023年的荒坂塔核爆是三郎人生中最大的挫折，但他很快就重建了帝国。如今的荒坂三郎比以往任何时候都更加强大，他的影响力已经超越了单纯的商业范畴，触及到政治、军事和科技的每一个角落。",
      "关于他的私生活几乎一无所知。他的妻子在数十年前去世，两个儿子——�的威和Yorinobu——都与他关系紧张。赖威曾经是他的得力助手，但关于父子之间的权力斗争传闘从未停止。",
    ],
    keyEvents: [
      { year: "1919", title: "出生", description: "出生于东京荒坂家族" },
      { year: "1945", title: "战后重建", description: "接手家族企业，开始转型" },
      { year: "1985", title: "全球扩张", description: "荒坂集团成为全球最大安保公司" },
      { year: "2013", title: "Soulkiller项目", description: "开始大规模投资意识转移技术" },
      { year: "2023", title: "荒坂塔核爆", description: "总部被摧毁，但三郎幸存并重建帝国" },
    ],
    relationships: [
      { name: "荒坂赖威", relation: "长子", status: "活跃" },
      { name: "荒坂Yorinobu", relation: "次子", status: "活跃" },
      { name: "Adam Smasher", relation: "首席安保官", status: "活跃" },
      { name: "Johnny Silverhand", relation: "死敌", status: "已故" },
    ],
    quotes: [
      "「权力不是用来分享的，而是用来保持的。」",
      "「死亡只是另一个可以用金钱解决的问题。」",
      "「忠诚是可以购买的，但绝对的忠诚只能通过恐惧来获得。」",
    ],
    skills: ["商业谋略", "政治操控", "战略规划", "情报网络", "资源调配"],
    relatedPersonnel: [5, 1, 3],
  },
  "3": {
    id: 3,
    name: "Rogue Amendiares",
    alias: "掮客女王",
    title: "Rogue Amendiares - 掮客女王",
    role: "来世酒吧老板 / 顶级掮客",
    status: "活跃",
    threatLevel: "中",
    affiliation: "独立 / 来世酒吧",
    location: "夜之城来世酒吧",
    image: "/cyberpunk-fixer-woman-bar-owner.jpg",
    coverImage: "/cyberpunk-downtown-neon-skyscrapers-night.jpg",
    tags: ["掮客", "传奇", "地下世界", "来世酒吧"],
    birthYear: "2001",
    classification: "限制",
    views: 234567,
    rating: 4.8,
    summary: "Rogue曾是Johnny Silverhand的恋人和战友，如今是夜之城最有权势的掮客。她的来世酒吧是佣兵们接取高端任务的首选地点。没有她搞不定的任务，也没有她不知道的秘密。五十年的掮客生涯让她见证了无数传奇的诞生与陨落。",
    background: [
      "Rogue Amendiares的早年生活笼罩在神秘之中。她很少谈论自己的过去，只知道她从很年轻的时候就开始在街头讨生活。凭借敏锐的头脑和过人的胆识，她很快在佣兵圈子里崭露头角。",
      "2010年代，Rogue是夜之城最出色的独行侠之一，以完美的任务完成率和谨慎的行事风格闻名。正是在这个时期，她遇到了Johnny Silverhand。两人迅速相恋，成为了彼此最信任的战友。",
      "然而，Johnny对荒坂的复仇执念最终让两人分道扬镳。Rogue无法理解Johnny宁愿为仇恨而死的选择，而Johnny则认为Rogue太过谨慎。2023年的荒坂塔袭击中，Rogue没有参与行动。Johnny的死成为她心中永远的痛。",
      "此后，Rogue逐渐从一线任务中退出，转型成为掮客。她买下了来世酒吧，将其打造成佣兵世界的核心枢纽。她手中掌握着整个夜之城的情报网络，没有她不知道的秘密。",
      "如今的Rogue已经七十多岁，但依然精力充沛。她坐在来世酒吧的VIP包间里，像女王一样俯瞰着整个地下世界。年轻的佣兵们梦想着有一天能得到她的认可，而老一辈的传奇则对她保持着敬畏。",
    ],
    keyEvents: [
      { year: "2001", title: "出生", description: "出生于夜之城" },
      { year: "2015", title: "初出茅庐", description: "开始独行侠生涯" },
      { year: "2018", title: "遇见Johnny", description: "与Johnny Silverhand相恋" },
      { year: "2023", title: "分道扬镳", description: "未参与荒坂塔袭击，Johnny死亡" },
      { year: "2035", title: "来世酒吧", description: "购买来世酒吧，转型为掮客" },
    ],
    relationships: [
      { name: "Johnny Silverhand", relation: "前恋人", status: "已故" },
      { name: "Kerry Eurodyne", relation: "老友", status: "活跃" },
      { name: "陈薇薇「钢铁寡妇」", relation: "合作伙伴", status: "活跃" },
      { name: "Viktor Vektor", relation: "老友", status: "活跃" },
    ],
    quotes: [
      "「在这一行，活得最久的不是最强的，而是最聪明的。」",
      "「每个来找我的人，我都能看到Johnny的影子。他们都有自己的战斗要打。」",
      "「爱情是最危险的弱点。我宁愿孤独，也不愿脆弱。」",
    ],
    skills: ["情报收集", "谈判", "人脉网络", "战术评估", "危机管理"],
    relatedPersonnel: [1, 4, 6],
  },
  "4": {
    id: 4,
    name: "Viktor Vektor",
    alias: "幽灵医生",
    title: "Viktor Vektor - 地下医生",
    role: "义体医生 / 前拳击冠军",
    status: "活跃",
    threatLevel: "低",
    affiliation: "独立",
    location: "沃森区第三街地下诊所",
    image: "/cyberpunk-male-reporter-avatar.jpg",
    coverImage: "/cyberpunk-cyborg-arm-modification.jpg",
    tags: ["医生", "义体", "沃森区", "拳击手"],
    birthYear: "2027",
    classification: "公开",
    views: 123456,
    rating: 4.7,
    summary: "Viktor是沃森区最受信赖的义体医生，在地下诊所为无法负担企业医院费用的人提供服务。他的技术精湛，改装的义体既安全又可靠。很多传奇佣兵都是他的老客户。",
    background: [
      "Viktor Vektor出生于沃森区一个普通的工人家庭。年轻时，他是一名充满潜力的拳击手，曾获得沃森区轻量级冠军。然而，一次比赛中的严重脑损伤结束了他的职业生涯。",
      "失去拳击事业后，Viktor陷入了人生的低谷。但他没有放弃自己。他开始自学医学和义体技术，用了整整五年时间研读医学文献，又花了十年时间在各种地下诊所实习。",
      "最终，Viktor在沃森区开设了自己的诊所。它隐藏在一家废弃拳击馆的地下室，简陋但整洁。Viktor对所有患者一视同仁，不管他们是街头混混还是传奇佣兵，是企业走狗还是反抗者。",
      "Viktor的收费远低于企业医院，有时甚至免费为付不起钱的人手术。这让他成为了沃森区的传奇人物，但也招来了企业医院的敌意。他们曾多次派人警告他，威胁要举报他的无执照行医。",
      "但Viktor不为所动。他知道，只要沃森区的人们还需要他，他就会一直在这里。「我不是在修机器，」他常说，「我是在修复人生。」每天，数十名无法负担正规医疗的市民在他的诊所排队，等待这位幽灵医生给他们新的希望。",
    ],
    keyEvents: [
      { year: "2027", title: "出生", description: "出生于沃森区工人家庭" },
      { year: "2045", title: "拳击冠军", description: "获得沃森区轻量级拳击冠军" },
      { year: "2048", title: "职业终结", description: "因脑损伤被迫退役" },
      { year: "2055", title: "自学医学", description: "开始自学义体医学" },
      { year: "2065", title: "开设诊所", description: "在沃森区开设地下诊所" },
    ],
    relationships: [
      { name: "Rogue Amendiares", relation: "老友/客户", status: "活跃" },
      { name: "陈薇薇「钢铁寡妇」", relation: "客户", status: "活跃" },
      { name: "Misty Olszewski", relation: "邻居/朋友", status: "活跃" },
    ],
    quotes: [
      "「我不是在修机器，我是在修复人生。」",
      "「每个来到这里的人，都有自己的故事。我只是帮他们翻开新的一页。」",
      "「在拳台上学到的最重要的事就是：真正的胜利不是击倒对手，而是在被击倒后站起来。」",
    ],
    skills: ["义体手术", "神经接口", "紧急医疗", "心理辅导", "格斗技巧"],
    relatedPersonnel: [3, 6, 9],
  },
  "5": {
    id: 5,
    name: "Adam Smasher",
    alias: "机械怪物",
    title: "Adam Smasher - 企业杀手",
    role: "荒坂首席安保官 / 全机械化战士",
    status: "活跃",
    threatLevel: "极高",
    affiliation: "荒坂集团",
    location: "荒坂塔安保中心",
    image: "/cyberpunk-security-logo.jpg",
    coverImage: "/arasaka-corporation-cyberpunk-building.jpg",
    tags: ["企业", "杀手", "全机械", "荒坂"],
    birthYear: "1990",
    classification: "机密",
    views: 289012,
    rating: 4.6,
    summary: "Adam Smasher是人类改造的极端案例，全身90%以上已被机械替换。他是荒坂集团最可怕的武器，负责处理最棘手的问题。2023年亲手杀死了Johnny Silverhand，是夜之城最危险的存在之一。",
    background: [
      "Adam Smasher的原名和早年生活几乎无人知晓。他最早的记录出现在2000年代初期的佣兵数据库中，当时他已经是一个以残忍著称的独行侠。",
      "2019年，在一次爆炸事故中，Smasher的肉体几乎完全毁坏。荒坂集团提出了一个交易：用全机械化身体重建他，换取他的绝对效忠。Smasher毫不犹豫地接受了。",
      "重建后的Adam Smasher已经不再是传统意义上的人类。他的身体是一台精密的杀戮机器，装载着最先进的武器系统和装甲。他失去了大部分人类情感，只保留了对暴力的热爱和对任务的执着。",
      "2023年的荒坂塔事件中，Smasher与Johnny Silverhand进行了最后的对决。他亲手杀死了这位传奇摇滚客，将他的尸体带回给荒坂三郎。这一战让他成为了反抗者眼中的头号敌人。",
      "如今的Adam Smasher是荒坂的首席安保官，负责处理所有最危险的任务。有人说他已经完全失去了人性，只是一台披着人皮的机器。但更可怕的是，有人说他完全清楚自己在做什么，并且享受其中每一刻。",
    ],
    keyEvents: [
      { year: "1990", title: "出生", description: "具体背景不详" },
      { year: "2005", title: "成为佣兵", description: "最早的佣兵记录出现" },
      { year: "2019", title: "全机械化", description: "爆炸事故后被荒坂重建为全机械体" },
      { year: "2023", title: "杀死Johnny", description: "在荒坂塔事件中杀死Johnny Silverhand" },
      { year: "2077", title: "首席安保官", description: "担任荒坂集团首席安保官" },
    ],
    relationships: [
      { name: "Saburo Arasaka", relation: "雇主", status: "活跃" },
      { name: "Johnny Silverhand", relation: "已击杀", status: "已故" },
      { name: "Morgan Blackhand", relation: "宿敌", status: "失踪" },
    ],
    quotes: [
      "「我不是机器，我是进化。」",
      "「人类的弱点是情感。我没有情感，所以我没有弱点。」",
      "「杀人是我的工作，也是我的娱乐。」",
    ],
    skills: ["重型武器", "近战格斗", "装甲突击", "战术压制", "心理威慑"],
    relatedPersonnel: [2, 1, 6],
  },
  "6": {
    id: 6,
    name: "陈薇薇",
    alias: "钢铁寡妇",
    title: "陈薇薇「钢铁寡妇」 - 佣兵女王",
    role: "传奇佣兵 / 独行侠",
    status: "活跃",
    threatLevel: "高",
    affiliation: "独立",
    location: "夜之城各区域",
    image: "/team-hacker-female-with-neon-cyan-highlights.jpg",
    coverImage: "/cyberpunk-city-wide-bg.jpg",
    tags: ["佣兵", "传奇", "太平州", "独行侠"],
    birthYear: "2047",
    classification: "限制",
    views: 198765,
    rating: 4.9,
    summary: "陈薇薇，代号「钢铁寡妇」，是夜之城最成功的女性佣兵。7岁时失去双亲，在太平州街头流浪长大。15年佣兵生涯中完成超过200个高难度任务，成功率98.7%。",
    background: [
      "陈薇薇出生于2047年太平州的一个贫困家庭。她的父母都是工厂工人，在她七岁那年死于一次帮派火并。年幼的薇薇躲在垃圾箱里整整三天才被发现，这段经历成为了她性格形成的关键。",
      "此后，薇薇在太平州的街头流浪。她学会了偷窃、欺骗和必要时的暴力。十二岁时，她用一把生锈的餐刀杀死了试图侵犯她的成年男子。那是她第一次杀人，也是她从受害者转变为掠食者的开始。",
      "十五岁时，薇薇被沃森区的一个小型佣兵团队收留。团队老板「断指」——一个退伍老兵——教会了她战斗技巧、任务策划和生存之道。她迅速展现出惊人的天赋，成为团队中最出色的成员。",
      "五年后，断指在一次任务中被内鬼出卖，死于荒坂安保人员之手。薇薇花了两年时间追踪内鬼，最终将其溺死在他自己豪华公寓的浴缸里。这是她独立佣兵生涯的开始。",
      "此后的十年里，「钢铁寡妇」的名号传遍夜之城。她完成了超过200个高难度任务，成功率高达98.7%。企业和帮派都争相雇佣她的服务。她的信条是：「在这个城市，活着比什么都重要。」",
    ],
    keyEvents: [
      { year: "2047", title: "出生", description: "出生于太平州贫困家庭" },
      { year: "2054", title: "失去双亲", description: "父母在帮派火并中丧生" },
      { year: "2059", title: "第一次杀人", description: "杀死侵犯者，开始街头生存" },
      { year: "2062", title: "加入佣兵团", description: "被「断指」收留，学习战斗技巧" },
      { year: "2069", title: "独立佣兵", description: "为「断指」复仇后开始独立生涯" },
    ],
    relationships: [
      { name: "Rogue Amendiares", relation: "合作伙伴/导师", status: "活跃" },
      { name: "Viktor Vektor", relation: "私人医生", status: "活跃" },
      { name: "「断指」", relation: "恩师", status: "已故" },
    ],
    quotes: [
      "「活着比什么都重要。」",
      "「在这个城市，爱情是最危险的弱点。我见过太多人因为爱的人被当作筹码而毁掉一切。」",
      "「我七岁那年学到的第一课是：只有活下来的人才有资格讲述故事。」",
    ],
    skills: ["潜入暗杀", "近战格斗", "武器专家", "情报分析", "生存技能"],
    relatedPersonnel: [3, 4, 8],
  },
  "7": {
    id: 7,
    name: "赵明",
    alias: "暗影",
    title: "赵明「暗影」 - 传奇网络行者",
    role: "传奇网络行者 / 黑客",
    status: "失踪",
    threatLevel: "高",
    affiliation: "独立",
    location: "未知",
    image: "/cyberpunk-hacker-den-servers-holographic.jpg",
    coverImage: "/cyberpunk-virtual-reality-digital-world-with-neon-.jpg",
    tags: ["网络行者", "黑墙", "传奇", "黑客"],
    birthYear: "2035",
    classification: "机密",
    views: 345678,
    rating: 4.8,
    summary: "赵明，代号「暗影」，是网络行者圈子里的传奇人物。据传他是唯一成功穿越黑墙并安全返回的人。网监局悬赏一亿信用点缉拿他，但至今无人能找到他的踪迹。",
    background: [
      "赵明的早年生活几乎无从考证。已知的是他在2050年代开始以「暗影」的代号活跃于网络空间，迅速成为最出色的网络行者之一。他的技术精湛到几乎是艺术，能够绕过最先进的企业防火墙而不留下任何痕迹。",
      "2065年，暗影尝试了一件被认为不可能的事情：穿越黑墙。黑墙是网监局在DataKrash事件后建立的数字屏障，将旧网中失控的AI和数字幽灵与新网络隔离。穿越黑墙在理论上是不可能的，在法律上是死罪。",
      "但暗影成功了——至少传闘是这么说的。他在黑墙那边待了据说整整三天，然后安全返回。关于他在那里看到了什么，他守口如瓶。但有人说，他带回了某种东西，某种来自旧网的知识或力量。",
      "此后，暗影变得更加神秘。他切断了与大多数旧联系人的联系，只通过加密通道与极少数信任的人交流。网监局悬赏一亿信用点缉拿他，将他列为最高级别的网络威胁。",
      "有人说他已经死了，被黑墙那边的东西吞噬。有人说他躲在某个秘密地点，继续研究黑墙的秘密。也有人说，他已经不完全是人类了——穿越黑墙改变了他，使他成为了某种人与AI的混合体。真相，只有暗影自己知道。",
    ],
    keyEvents: [
      { year: "2035", title: "出生", description: "具体背景不详" },
      { year: "2050", title: "出道", description: "以「暗影」代号开始网络行者生涯" },
      { year: "2060", title: "传奇声望", description: "成为夜之城最出色的网络行者" },
      { year: "2065", title: "穿越黑墙", description: "据传成功穿越黑墙并返回" },
      { year: "2070", title: "失踪", description: "切断联系，下落不明" },
    ],
    relationships: [
      { name: "Alt Cunningham", relation: "据传有联系", status: "数字化存在" },
      { name: "网监局", relation: "通缉", status: "敌对" },
    ],
    quotes: [
      "「黑墙不是保护我们的，而是保护那边的东西不被我们打扰。」",
      "「如果你见到了我在那边看到的东西，你也会选择沉默。」",
      "「真相太危险，不是所有人都能承受。」",
    ],
    skills: ["网络入侵", "ICE破解", "AI交互", "数据挖掘", "身份隐藏"],
    relatedPersonnel: [1, 9],
  },
  "8": {
    id: 8,
    name: "红蜘蛛",
    alias: "机械神教祭司",
    title: "「红蜘蛛」 - 漩涡帮狂信派领袖",
    role: "漩涡帮狂信派领袖",
    status: "活跃",
    threatLevel: "高",
    affiliation: "漩涡帮（狂信派）",
    location: "太平州漩涡帮领地",
    image: "/team-cyberpunk-mechanic-male-with-cybernetic-arm.jpg",
    coverImage: "/cyberpunk-fighting-arena-neon.jpg",
    tags: ["漩涡帮", "狂信派", "义体", "极端主义"],
    classification: "限制",
    views: 156789,
    rating: 4.3,
    summary: "「红蜘蛛」真名不详，全身95%已被机械替换，是漩涡帮狂信派的精神领袖。他坚信人类必须通过极端的义体改装才能「进化」为更高等的存在。",
    background: [
      "「红蜘蛛」的真名和来历至今成谜。他首次出现在漩涡帮的记录中是2060年代，当时已经是一个全身高度机械化的改装狂人。他的外表令人不安：六条蜘蛛般的机械肢体从背部延伸出来，全身覆盖着血红色的装甲。",
      "红蜘蛛是漩涡帮中最极端的机械神化信徒。他相信人类的肉体是软弱的、有缺陷的，只有通过彻底的机械化才能实现「进化」。他的信条吸引了大量狂热追随者，形成了漩涡帮内部的「狂信派」。",
      "2077年，红蜘蛛与漩涡帮内部的「商业派」发生了根本性冲突。商业派主张将帮派的改装技术商业化，而红蜘蛛认为这是对信仰的亵渎。在一次内部会议上，他当场击毙了商业派的财务主管，引发了帮派内战。",
      "这场内战至今仍在继续。红蜘蛛领导的狂信派控制着太平州北部的大部分地盘，与商业派进行着血腥的战争。据估计，内战已造成超过50人死亡，上百人受伤。",
      "红蜘蛛的终极目标是将自己的意识完全数字化，成为「纯粹的机械神明」。他相信这是人类进化的最终形态，也是他一生追求的圣杯。为此，他愿意付出一切代价——包括帮派兄弟的生命。",
    ],
    keyEvents: [
      { year: "2060", title: "首次出现", description: "在漩涡帮记录中首次出现" },
      { year: "2068", title: "狂信派形成", description: "聚集追随者，形成狂信派" },
      { year: "2075", title: "95%机械化", description: "完成全身95%的机械替换" },
      { year: "2077", title: "发起内战", description: "击毙商业派财务主管，帮派内战爆发" },
    ],
    relationships: [
      { name: "漩涡帮商业派", relation: "敌对", status: "战争中" },
      { name: "NCPD", relation: "通缉", status: "敌对" },
    ],
    quotes: [
      "「肉体是锁链，机械是解放。」",
      "「我们不是在改装身体，我们是在创造神明。」",
      "「那些追求金钱的人忘记了我们的本质——我们是进化的先驱，不是生意人。」",
    ],
    skills: ["义体战斗", "极端改装", "信徒煽动", "技术整合", "近战杀戮"],
    relatedPersonnel: [6, 4],
  },
  "9": {
    id: 9,
    name: "林雨晴",
    alias: "神经链路之母",
    title: "林雨晴博士 - NEXUS 首席科学家",
    role: "NEXUS 首席研究员 / 神经科学家",
    status: "活跃",
    threatLevel: "低",
    affiliation: "NEXUS 神经科学研究院",
    location: "NEXUS 研究中心",
    image: "/cyberpunk-female-scientist-avatar.jpg",
    coverImage: "/quantum-computing-center-cyberpunk.jpg",
    tags: ["科学家", "NEXUS", "神经链路", "伦理"],
    birthYear: "2032",
    classification: "公开",
    views: 234567,
    rating: 4.7,
    summary: "林雨晴博士是NEXUS神经科学研究院的首席研究员，神经链路4.0项目的主要设计者。她在人机接口领域拥有超过15年的研究经验，发表论文200余篇。",
    background: [
      "林雨晴出生于2032年的新上海，从小就展现出惊人的智力天赋。她在15岁时进入复旦大学学习神经科学，20岁获得博士学位，成为校史上最年轻的博士生。",
      "毕业后，她加入了NEXUS神经科学研究院，开始了神经接口技术的研究。她的研究方向是如何让人机接口更加安全、稳定，减少对大脑的损伤。在这个领域，她很快成为了世界级的权威。",
      "神经链路4.0项目是她职业生涯的巅峰之作。这一代神经接口采用量子纠缠技术进行信号传输，大幅降低了延迟和数据丢失率，同时将植入风险降低了75%。这项突破将改变数百万人的生活。",
      "然而，林博士与NEXUS高层之间的矛盾日益加深。她坚持认为技术应该服务于人类福祉，反对将神经链路用于监控或控制目的。有传闘说，她曾多次拒绝参与NEXUS的某些「特殊项目」。",
      "林博士的私生活很低调。她未婚，将大部分时间都投入到研究中。她相信，科技的发展需要伦理的引导，否则将成为人类的诅咒而非祝福。这种理想主义在企业主导的世界里显得格格不入，但也赢得了同行的尊重。",
    ],
    keyEvents: [
      { year: "2032", title: "出生", description: "出生于新上海" },
      { year: "2047", title: "进入大学", description: "15岁进入复旦大学" },
      { year: "2052", title: "博士学位", description: "20岁获得神经科学博士学位" },
      { year: "2055", title: "加入NEXUS", description: "成为NEXUS研究员" },
      { year: "2077", title: "神经链路4.0", description: "主持设计神经链路4.0" },
    ],
    relationships: [
      { name: "NEXUS 高层", relation: "雇主/分歧", status: "紧张" },
      { name: "Viktor Vektor", relation: "技术顾问关系", status: "友好" },
    ],
    quotes: [
      "「技术是中立的，但使用技术的人不是。」",
      "「我们有能力改变人类的大脑，但我们是否有权利这样做？」",
      "「科学家最大的责任不是创造新技术，而是确保技术不被滥用。」",
    ],
    skills: ["神经科学", "生物工程", "数据分析", "项目管理", "学术写作"],
    relatedPersonnel: [4, 7],
  },
  "10": {
    id: 10,
    name: "马科·瓦伦蒂诺",
    alias: "海伍德之魂",
    title: "马科·瓦伦蒂诺 - 帮派创始人遗档",
    role: "瓦伦蒂诺帮派创始人",
    status: "已故",
    threatLevel: "低",
    affiliation: "瓦伦蒂诺帮派",
    location: "海伍德区（纪念祭坛）",
    image: "/cyberpunk-downtown-neon-skyscrapers-night.jpg",
    coverImage: "/cyberpunk-downtown-neon-skyscrapers-night.jpg",
    tags: ["瓦伦蒂诺", "创始人", "海伍德区", "传奇"],
    birthYear: "1965",
    deathYear: "1992",
    classification: "公开",
    views: 145678,
    rating: 4.6,
    summary: "马科·瓦伦蒂诺（1965-1992），瓦伦蒂诺帮派的创始人。他于1980年代带领一群拉丁裔移民在海伍德区建立了这个以家庭和荣誉为核心价值的帮派。",
    background: [
      "马科·瓦伦蒂诺出生于1965年的墨西哥一个贫困村庄。十几岁时，他与家人一起非法越境来到夜之城，定居在海伍德区。作为没有合法身份的移民，他们面临着歧视、剥削和暴力。",
      "1980年代，海伍德区充斥着针对拉丁裔移民的仇恨犯罪。马科看够了自己的同胞被欺负，决定组织起来进行自卫。他召集了一群志同道合的年轻人，成立了瓦伦蒂诺帮派——以他自己的姓氏命名。",
      "与其他帮派不同，瓦伦蒂诺强调家庭、荣誉和对社区的保护。马科制定了严格的规矩：不得伤害无辜，不得贩卖毒品给孩子，要尊重女性和老人。这些规矩至今仍是瓦伦蒂诺的核心准则。",
      "在马科的领导下，瓦伦蒂诺迅速壮大，成为海伍德区的主导力量。他们保护社区免受其他帮派和企业的侵害，同时也从事一些非法活动来维持运营。马科在社区中享有很高的声望，人们称他为「海伍德之魂」。",
      "1992年，马科在与敌对帮派的冲突中牺牲，年仅27岁。他的遗言——「我们是我们祖先的孩子」——成为了瓦伦蒂诺的座右铭。每年亡灵节，帮派成员都会在他的祭坛前致敬，缅怀这位为社区奉献一切的英雄。",
    ],
    keyEvents: [
      { year: "1965", title: "出生", description: "出生于墨西哥贫困村庄" },
      { year: "1978", title: "来到夜之城", description: "与家人移居夜之城海伍德区" },
      { year: "1985", title: "创立瓦伦蒂诺", description: "组建瓦伦蒂诺帮派保护社区" },
      { year: "1990", title: "帮派壮大", description: "瓦伦蒂诺成为海伍德区主导力量" },
      { year: "1992", title: "牺牲", description: "在帮派冲突中牺牲，年仅27岁" },
    ],
    relationships: [
      { name: "现任瓦伦蒂诺领导层", relation: "精神导师", status: "已故" },
      { name: "海伍德区社区", relation: "守护者", status: "永恒" },
    ],
    quotes: [
      "「我们是我们祖先的孩子。」",
      "「家庭高于一切——这是我们与野兽的区别。」",
      "「保护你的同胞，尊重你的敌人，永远不要忘记你从哪里来。」",
    ],
    skills: ["领导力", "社区组织", "街头智慧", "谈判", "近战格斗"],
    relatedPersonnel: [3, 6],
  },
}

function getStatusColor(status: string) {
  switch (status) {
    case "活跃":
      return "bg-green-500/20 text-green-400 border-green-500/30"
    case "已故":
      return "bg-red-500/20 text-red-400 border-red-500/30"
    case "失踪":
      return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
    default:
      return "bg-gray-500/20 text-gray-400 border-gray-500/30"
  }
}

function getThreatColor(threat: string) {
  switch (threat) {
    case "极高":
      return "bg-red-500/20 text-red-400"
    case "高":
      return "bg-orange-500/20 text-orange-400"
    case "中":
      return "bg-yellow-500/20 text-yellow-400"
    case "低":
      return "bg-green-500/20 text-green-400"
    default:
      return "bg-gray-500/20 text-gray-400"
  }
}

export default function PersonnelDetailPage() {
  const params = useParams()
  const id = params.id as string
  const person = personnelData[id]

  if (!person) {
    notFound()
  }

  const relatedPeople = person.relatedPersonnel
    .map((id) => personnelData[id.toString()])
    .filter(Boolean)

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Fixed Background */}
      <div className="fixed inset-0 z-0">
        <Image
          src="/cyberpunk-city-wide-bg.jpg"
          alt="City Background"
          fill
          className="object-cover opacity-15"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10">
        <ScanlineOverlay />
        <Navbar />

        {/* Hero Section */}
        <section className="relative min-h-[60vh] overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src={person.coverImage}
              alt={person.name}
              fill
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 to-transparent" />
          </div>

        <div className="container relative mx-auto px-4 pb-12 pt-32">
          {/* Back Button */}
          <Link
            href="/archives/personnel"
            className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-neon-cyan transition-colors hover:text-neon-magenta"
          >
            <ArrowLeft className="h-4 w-4" />
            返回人物档案
          </Link>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end">
            {/* Profile Image */}
            <div className="relative h-64 w-64 shrink-0 overflow-hidden rounded-lg border-2 border-neon-yellow/50 shadow-lg shadow-neon-yellow/20">
              <Image
                src={person.image}
                alt={person.name}
                fill
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark-bg to-transparent p-4">
                <span className={`inline-block rounded border px-2 py-1 font-mono text-xs ${getStatusColor(person.status)}`}>
                  {person.status}
                </span>
              </div>
            </div>

            {/* Basic Info */}
            <div className="flex-1">
              <div className="mb-2 flex items-center gap-3">
                <span className="rounded bg-neon-yellow/20 px-2 py-1 font-mono text-xs text-neon-yellow">
                  {person.classification}
                </span>
                <span className={`rounded px-2 py-1 font-mono text-xs ${getThreatColor(person.threatLevel)}`}>
                  威胁等级: {person.threatLevel}
                </span>
              </div>
              <h1 className="mb-2 font-mono text-4xl font-bold text-neon-yellow md:text-5xl">
                {person.name}
              </h1>
              {person.alias && (
                <p className="mb-4 font-mono text-xl text-neon-cyan">「{person.alias}」</p>
              )}
              <p className="mb-4 text-lg text-muted-foreground">{person.role}</p>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-neon-yellow" />
                  <span>{person.affiliation}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-neon-cyan" />
                  <span>{person.location}</span>
                </div>
                {person.birthYear && (
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-neon-magenta" />
                    <span>
                      {person.birthYear}
                      {person.deathYear && ` - ${person.deathYear}`}
                    </span>
                  </div>
                )}
              </div>

              {/* Stats */}
              <div className="mt-6 flex gap-6">
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4 text-neon-cyan" />
                  <span className="font-mono text-sm">{person.views.toLocaleString()} 次访问</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-neon-yellow" />
                  <span className="font-mono text-sm">{person.rating.toFixed(1)} 评分</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Summary */}
              <div className="rounded-lg border border-neon-yellow/20 bg-dark-surface/50 p-6 backdrop-blur">
                <h2 className="mb-4 flex items-center gap-2 font-mono text-lg font-semibold text-neon-yellow">
                  <Users className="h-5 w-5" />
                  档案摘要
                </h2>
                <p className="text-muted-foreground leading-relaxed">{person.summary}</p>
              </div>

              {/* Background Story */}
              <div className="rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-6 backdrop-blur">
                <h2 className="mb-4 font-mono text-lg font-semibold text-neon-cyan">
                  // 完整传记
                </h2>
                <div className="space-y-4">
                  {person.background.map((paragraph, idx) => (
                    <p key={idx} className="text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Key Events Timeline */}
              <div className="rounded-lg border border-neon-magenta/20 bg-dark-surface/50 p-6 backdrop-blur">
                <h2 className="mb-6 font-mono text-lg font-semibold text-neon-magenta">
                  // 重要事件时间线
                </h2>
                <div className="relative space-y-6 pl-6 before:absolute before:left-0 before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-neon-magenta/30">
                  {person.keyEvents.map((event, idx) => (
                    <div key={idx} className="relative">
                      <div className="absolute -left-6 top-1 h-3 w-3 rounded-full bg-neon-magenta shadow-lg shadow-neon-magenta/50" />
                      <div className="font-mono text-sm text-neon-magenta">{event.year}</div>
                      <div className="font-semibold text-foreground">{event.title}</div>
                      <div className="text-sm text-muted-foreground">{event.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quotes */}
              {person.quotes.length > 0 && (
                <div className="rounded-lg border border-neon-yellow/20 bg-dark-surface/50 p-6 backdrop-blur">
                  <h2 className="mb-4 flex items-center gap-2 font-mono text-lg font-semibold text-neon-yellow">
                    <Quote className="h-5 w-5" />
                    经典语录
                  </h2>
                  <div className="space-y-4">
                    {person.quotes.map((quote, idx) => (
                      <blockquote
                        key={idx}
                        className="border-l-2 border-neon-yellow/50 pl-4 italic text-muted-foreground"
                      >
                        {quote}
                      </blockquote>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Tags */}
              <div className="rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-4 backdrop-blur">
                <h3 className="mb-3 font-mono text-sm font-semibold text-neon-cyan">标签</h3>
                <div className="flex flex-wrap gap-2">
                  {person.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded bg-neon-cyan/10 px-2 py-1 font-mono text-xs text-neon-cyan"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div className="rounded-lg border border-neon-magenta/20 bg-dark-surface/50 p-4 backdrop-blur">
                <h3 className="mb-3 font-mono text-sm font-semibold text-neon-magenta">技能</h3>
                <div className="space-y-2">
                  {person.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-neon-magenta" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* Relationships */}
              <div className="rounded-lg border border-neon-yellow/20 bg-dark-surface/50 p-4 backdrop-blur">
                <h3 className="mb-3 font-mono text-sm font-semibold text-neon-yellow">人物关系</h3>
                <div className="space-y-3">
                  {person.relationships.map((rel, idx) => (
                    <div key={idx} className="flex items-center justify-between text-sm">
                      <div>
                        <div className="text-foreground">{rel.name}</div>
                        <div className="text-xs text-muted-foreground">{rel.relation}</div>
                      </div>
                      <span
                        className={`rounded px-2 py-0.5 font-mono text-xs ${getStatusColor(rel.status)}`}
                      >
                        {rel.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Related Personnel */}
              {relatedPeople.length > 0 && (
                <div className="rounded-lg border border-neon-cyan/20 bg-dark-surface/50 p-4 backdrop-blur">
                  <h3 className="mb-3 font-mono text-sm font-semibold text-neon-cyan">相关档案</h3>
                  <div className="space-y-3">
                    {relatedPeople.map((related) => (
                      <Link
                        key={related.id}
                        href={`/archives/personnel/${related.id}`}
                        className="group flex items-center gap-3 rounded-lg p-2 transition-all hover:bg-neon-cyan/10"
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded">
                          <Image
                            src={related.image}
                            alt={related.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="truncate text-sm text-foreground group-hover:text-neon-cyan">
                            {related.name}
                          </div>
                          <div className="truncate text-xs text-muted-foreground">
                            {related.role}
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Warning */}
              {person.classification === "机密" && (
                <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4">
                  <div className="flex items-center gap-2 text-red-400">
                    <AlertTriangle className="h-5 w-5" />
                    <span className="font-mono text-sm font-semibold">安全警告</span>
                  </div>
                  <p className="mt-2 text-xs text-red-400/80">
                    此档案包含机密信息。未经授权的访问、复制或传播将被追究法律责任。
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
