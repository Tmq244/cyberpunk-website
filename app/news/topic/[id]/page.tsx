import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanlineOverlay } from "@/components/scanline-overlay"
import {
  ArrowLeft,
  Eye,
  MessageSquare,
  Flame,
  TrendingUp,
  Clock,
  Users,
  Hash,
  Share2,
  Bookmark,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

const topicsData: Record<string, {
  id: string
  tag: string
  title: string
  description: string
  image: string
  posts: number
  participants: number
  trending: boolean
  content: string[]
  relatedNews: number[]
  timeline: { date: string; event: string }[]
}> = {
  "neural-link-4": {
    id: "neural-link-4",
    tag: "#神经链路4.0",
    title: "神经链路 4.0：下一代人机接口革命",
    description: "NEXUS 最新发布的神经链路 4.0 系统引发全城热议，意识上传速度提升 300%，延迟降低至微秒级。",
    image: "/cyberpunk-neural-interface-device-with-cyan-glow.jpg",
    posts: 12453,
    participants: 8934,
    trending: true,
    content: [
      "神经链路 4.0 是 NEXUS 公司历时五年研发的革命性产品，标志着人机接口技术进入了新纪元。新系统采用量子纠缠技术进行数据传输，彻底解决了传统神经接口的延迟问题。",
      "根据 NEXUS 官方数据，新系统的意识上传速度比 3.0 版本提升了 300%，数据丢失率从 0.03% 降低到 0.001%。这意味着用户可以更流畅、更安全地体验赛博空间。",
      "然而，新技术也引发了广泛的伦理讨论。批评者担忧，过于高效的意识上传技术可能导致人们逐渐忽视肉体的价值，甚至催生新型的数字犯罪。支持者则认为，这是人类进化的必经之路。",
      "目前，神经链路 4.0 已获得市医疗委员会的安全认证，企业用户可提前申请内测资格，预计下月向公众开放预约。首批名额已被抢购一空，黑市上甚至出现了炒作预约资格的现象。",
    ],
    relatedNews: [1, 6],
    timeline: [
      { date: "2077-12-15", event: "NEXUS 正式发布神经链路 4.0" },
      { date: "2077-12-10", event: "获得市医疗委员会安全认证" },
      { date: "2077-11-28", event: "企业内测版本开始部署" },
      { date: "2077-09-15", event: "首批临床试验完成，成功率 99.7%" },
      { date: "2072-03-01", event: "神经链路 4.0 研发项目启动" },
    ],
  },
  "cyberware-blackmarket": {
    id: "cyberware-blackmarket",
    tag: "#义体黑市",
    title: "义体黑市：灰色地带的繁荣与危险",
    description: "在企业垄断和高昂价格的压力下，地下义体市场蓬勃发展，但也带来了巨大的安全隐患。",
    image: "/cyberpunk-cyborg-arm-modification.jpg",
    posts: 8921,
    participants: 6543,
    trending: true,
    content: [
      "夜之城的义体黑市是这座城市最隐秘却最活跃的经济领域之一。在企业医院一次基础义体植入手术动辄五千信用点的时代，黑市为无数普通市民提供了另一种选择。",
      "黑市义体来源复杂：有从企业工厂流出的残次品，有战场上回收的二手货，甚至有来路不明的「器官农场」产品。价格从正规渠道的十分之一到三分之一不等，吸引了大量低收入群体。",
      "然而，便宜的代价往往是巨大的风险。劣质义体的排异反应、感染、系统崩溃等问题层出不穷。更危险的是，一些黑市义体被植入了后门程序，可以被远程控制或窃取使用者的数据。",
      "NCPD 多次尝试打击黑市交易，但收效甚微。一方面，黑市网络错综复杂，深入城市的每一个角落；另一方面，许多执法人员自己也是黑市的顾客。这是一个无解的困局。",
    ],
    relatedNews: [10, 12],
    timeline: [
      { date: "2077-12-08", event: "NCPD 突袭沃森区黑市，查获价值两百万义体" },
      { date: "2077-11-20", event: "维克托医生诊所报道引发公众对黑市的关注" },
      { date: "2077-10-15", event: "某企业员工因使用黑市义体被解雇事件" },
      { date: "2077-08-01", event: "太平州黑市大火，三名交易者死亡" },
      { date: "2075-01-01", event: "企业联盟提高义体关税，黑市交易量激增" },
    ],
  },
  "district7-energy": {
    id: "district7-energy",
    tag: "#第七区能源",
    title: "第七区能源革命：清洁聚变的未来",
    description: "第七区成为夜之城首个完全脱离化石燃料的城区，聚变能源时代正式开启。",
    image: "/futuristic-data-center-with-glowing-servers-and-bl.jpg",
    posts: 6543,
    participants: 4567,
    trending: false,
    content: [
      "经过三年的艰苦建设，第七区的能源改造项目终于完工。这个曾经以高污染工业闻名的城区，如今成为了夜之城清洁能源的标杆。",
      "新的聚变发电站采用最新的托卡马克反应堆技术，能够以极高的效率将氢同位素转化为电能。与传统的核裂变相比，聚变反应几乎不产生放射性废料，也不存在堆芯熔毁的风险。",
      "市长办公室宣布，第七区的成功经验将在 2078 年推广至全城。届时，夜之城将成为全球首个完全使用清洁能源的超大型都市。这一成就不仅具有环保意义，更将大幅降低城市的运营成本。",
      "然而，第五区近期的大停电事故给这一美好愿景蒙上了阴影。有分析人士指出，旧电网与新能源系统的衔接存在安全隐患，需要更谨慎的规划和更充足的投资。",
    ],
    relatedNews: [2, 8],
    timeline: [
      { date: "2077-12-12", event: "第七区能源改造项目正式完工" },
      { date: "2077-11-25", event: "第五区停电事故，引发对新旧系统衔接的担忧" },
      { date: "2077-06-01", event: "聚变发电站开始并网发电" },
      { date: "2076-03-15", event: "托卡马克反应堆安装完成" },
      { date: "2074-12-01", event: "第七区能源改造项目启动" },
    ],
  },
  "cyber-art-expo": {
    id: "cyber-art-expo",
    tag: "#赛博艺术展",
    title: "数字涅槃：人机融合时代的美学探索",
    description: "来自 23 个国家的数字艺术家齐聚夜之城，探索赛博时代艺术的无限可能。",
    image: "/cyberpunk-digital-art-exhibition.jpg",
    posts: 4532,
    participants: 3210,
    trending: false,
    content: [
      "「数字涅槃」赛博空间艺术展是夜之城艺术界的年度盛事，今年的规模更是空前。来自 23 个国家的 156 位数字艺术家将展出超过 500 件作品，探索人机融合时代的美学边界。",
      "展览分为四个主题区：「肉体的消逝」探讨人类身体在义体化时代的意义；「数字的永生」展示意识上传和数字存在的艺术诠释；「机械的温度」聚焦人与机器之间的情感连接；「混沌的和谐」则呈现AI与人类协作创作的实验性作品。",
      "值得一提的是，本届展览首次支持全息远程参观，世界各地的观众可以通过神经链路「亲临」现场，与作品进行交互。这一创新吸引了超过 50 万人预约，VIP 票在开售一小时内即告售罄。",
      "策展人陈艾琳表示：「艺术始终是时代的镜子。在这个人与机器界限日益模糊的时代，艺术家们正在用自己的方式回答一个永恒的问题：什么是人？」",
    ],
    relatedNews: [5, 15],
    timeline: [
      { date: "2077-12-20", event: "「数字涅槃」艺术展正式开幕" },
      { date: "2077-12-05", event: "VIP 票开售一小时内售罄" },
      { date: "2077-11-15", event: "全息远程参观系统测试完成" },
      { date: "2077-10-01", event: "参展艺术家名单公布" },
      { date: "2077-06-01", event: "「数字涅槃」项目启动" },
    ],
  },
  "ice-virus-alert": {
    id: "ice-virus-alert",
    tag: "#ICE病毒预警",
    title: "ICE 病毒危机：神经网络的新威胁",
    description: "一种新型恶意程序正在黑市流传，可绕过标准神经防火墙，已有数十例感染报告。",
    image: "/cyberpunk-virtual-reality-digital-world-with-neon-.jpg",
    posts: 3876,
    participants: 5678,
    trending: true,
    content: [
      "NEXUS 安全团队近日发出紧急警告：一种新型 ICE（入侵对抗电子设备）病毒正在夜之城的黑市流传。这种病毒的特殊之处在于，它可以绕过目前市面上绝大多数神经防火墙的防护。",
      "据初步调查，该病毒被命名为「幽灵刺客」，主要通过受感染的义体驱动程序传播。一旦感染，病毒会潜伏在神经链路中，窃取用户的感知数据、记忆片段甚至银行账户信息。更可怕的是，某些变种还能在特定触发条件下导致义体失控。",
      "截至目前，已有 47 例确认感染报告，分布在沃森区、太平州和海伍德区。NEXUS 已紧急发布了防火墙补丁 v3.2.2，建议所有用户在 72 小时内完成升级。对于已感染的用户，需要前往授权维修点进行深度清理。",
      "安全专家推测，「幽灵刺客」可能是某个高级黑客组织的作品，其技术水平远超普通黑市病毒。有传言称，病毒的源代码与网监局内部泄露的某些项目存在相似之处，但这一说法尚未得到证实。",
    ],
    relatedNews: [3, 13],
    timeline: [
      { date: "2077-12-10", event: "NEXUS 发布紧急安全警告" },
      { date: "2077-12-08", event: "感染报告数量突破 30 例" },
      { date: "2077-12-05", event: "首批感染病例在沃森区发现" },
      { date: "2077-11-28", event: "黑市出现「幽灵刺客」病毒交易" },
      { date: "2077-11-15", event: "安全研究人员首次发现病毒样本" },
    ],
  },
}

const allNews = [
  {
    id: 1,
    title: "NEXUS 神经链路 4.0 发布：意识上传速度提升 300%",
    excerpt: "最新一代神经接口已通过安全认证，预计下月向公众开放预约。",
    category: "技术突破",
    date: "2077-12-15",
    views: 12847,
    comments: 234,
    image: "/cyberpunk-neural-interface-device-with-cyan-glow.jpg",
    hot: true,
  },
  {
    id: 2,
    title: "夜之城第七区电网升级完成，全面启用清洁聚变能源",
    excerpt: "历时三年的基础设施改造项目竣工，第七区成为首个完全脱离化石燃料的城区。",
    category: "城市建设",
    date: "2077-12-12",
    views: 8562,
    comments: 89,
    image: "/futuristic-data-center-with-glowing-servers-and-bl.jpg",
    hot: false,
  },
  {
    id: 3,
    title: "警告：新型 ICE 病毒在黑市流传，神经防火墙需立即更新",
    excerpt: "NEXUS 安全团队检测到一种可绕过标准防护的恶意程序。",
    category: "安全警报",
    date: "2077-12-10",
    views: 45231,
    comments: 567,
    image: "/cyberpunk-virtual-reality-digital-world-with-neon-.jpg",
    hot: true,
  },
  {
    id: 5,
    title: "赛博空间艺术展「数字涅槃」下周开幕",
    excerpt: "本次展览汇集了来自 23 个国家的数字艺术家作品。",
    category: "文化活动",
    date: "2077-12-05",
    views: 3421,
    comments: 45,
    image: "/cyberpunk-digital-art-exhibition.jpg",
    hot: false,
  },
  {
    id: 6,
    title: "NEXUS 量子计算中心扩建完成，算力翻倍",
    excerpt: "新增的量子处理单元将支持更复杂的 AI 模型训练。",
    category: "技术突破",
    date: "2077-12-01",
    views: 9876,
    comments: 156,
    image: "/quantum-computing-center-cyberpunk.jpg",
    hot: false,
  },
  {
    id: 8,
    title: "第五区发生大规模停电事故，官方称系统故障",
    excerpt: "昨夜第五区超过 10 万户居民经历长达 4 小时的断电。",
    category: "突发事件",
    date: "2077-11-25",
    views: 32156,
    comments: 678,
    image: "/cyberpunk-city-blackout-dark-streets.jpg",
    hot: true,
  },
  {
    id: 10,
    title: "沃森区「幽灵医生」维克托的地下诊所",
    excerpt: "在企业医院收费高达天价的时代，这位前拳击冠军选择了另一条路。",
    category: "社会纪实",
    date: "2077-11-20",
    views: 45123,
    comments: 567,
    image: "/cyberpunk-cyborg-arm-modification.jpg",
    hot: false,
  },
  {
    id: 12,
    title: "「漩涡帮」内部分裂：狂信派与商业派的血腥对决",
    excerpt: "这个以极端义体改装闻名的帮派正面临前所未有的内战。",
    category: "帮派动态",
    date: "2077-11-15",
    views: 34567,
    comments: 789,
    image: "/cyberpunk-fighting-arena-neon.jpg",
    hot: true,
  },
  {
    id: 13,
    title: "黑墙之外：失踪网络行者的最后信息",
    excerpt: "三名顶级网络行者在尝试穿越黑墙后失踪。",
    category: "深度调查",
    date: "2077-11-12",
    views: 78901,
    comments: 1567,
    image: "/cyberpunk-hacker-den-servers-holographic.jpg",
    hot: true,
  },
  {
    id: 15,
    title: "海伍德区瓦伦蒂诺帮派举办传统亡灵节",
    excerpt: "尽管身处赛博时代，这个拉丁裔帮派依然坚守着祖先的传统。",
    category: "文化活动",
    date: "2077-11-08",
    views: 23456,
    comments: 345,
    image: "/cyberpunk-downtown-neon-skyscrapers-night.jpg",
    hot: false,
  },
]

export default async function TopicPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const topic = topicsData[id]

  if (!topic) {
    notFound()
  }

  const relatedNews = allNews.filter((news) => topic.relatedNews.includes(news.id))

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="fixed inset-0 z-0">
        <Image
          src={topic.image}
          alt={topic.title}
          fill
          className="object-cover opacity-15"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>

      <div className="relative z-10">
        <ScanlineOverlay />
        <Navbar />

        <section className="pt-24 pb-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* Back Button */}
            <Link
              href="/news"
              className="mb-8 inline-flex items-center gap-2 font-mono text-sm text-muted-foreground transition-colors hover:text-neon-cyan"
            >
              <ArrowLeft className="h-4 w-4" />
              返回新闻动态
            </Link>

            {/* Topic Header */}
            <div className="mb-8 overflow-hidden rounded-xl border border-neon-magenta/30 bg-dark-surface/50 backdrop-blur">
              <div className="relative h-64 md:h-80">
                <Image
                  src={topic.image}
                  alt={topic.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface via-dark-surface/50 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <span className="flex items-center gap-1 rounded bg-neon-magenta/80 px-3 py-1">
                      <Hash className="h-3 w-3 text-white" />
                      <span className="font-mono text-sm text-white">热门话题</span>
                    </span>
                    {topic.trending && (
                      <span className="flex items-center gap-1 rounded bg-neon-yellow/80 px-3 py-1">
                        <TrendingUp className="h-3 w-3 text-black" />
                        <span className="font-mono text-sm text-black">趋势上升</span>
                      </span>
                    )}
                  </div>
                  <h1 className="font-mono text-3xl font-bold text-white md:text-4xl">
                    {topic.tag}
                  </h1>
                  <p className="mt-2 font-mono text-lg text-gray-300">
                    {topic.title}
                  </p>
                </div>
              </div>

              <div className="border-t border-neon-magenta/20 p-6">
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MessageSquare className="h-4 w-4 text-neon-cyan" />
                    <span className="font-mono text-sm">{topic.posts.toLocaleString()} 讨论</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4 text-neon-magenta" />
                    <span className="font-mono text-sm">{topic.participants.toLocaleString()} 参与者</span>
                  </div>
                  <div className="ml-auto flex items-center gap-3">
                    <button className="flex items-center gap-2 rounded border border-neon-cyan/30 px-4 py-2 font-mono text-sm text-neon-cyan transition-all hover:bg-neon-cyan/10">
                      <Bookmark className="h-4 w-4" />
                      关注话题
                    </button>
                    <button className="flex items-center gap-2 rounded border border-neon-magenta/30 px-4 py-2 font-mono text-sm text-neon-magenta transition-all hover:bg-neon-magenta/10">
                      <Share2 className="h-4 w-4" />
                      分享
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Topic Description */}
                <div className="rounded-xl border border-neon-cyan/20 bg-dark-surface/50 p-6 backdrop-blur">
                  <h2 className="mb-4 font-mono text-lg font-semibold text-neon-cyan">// 话题概述</h2>
                  <p className="mb-6 font-mono text-base text-muted-foreground leading-relaxed">
                    {topic.description}
                  </p>
                  <div className="space-y-4">
                    {topic.content.map((paragraph, idx) => (
                      <p key={idx} className="font-mono text-sm text-foreground/90 leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Related News */}
                <div className="rounded-xl border border-neon-cyan/20 bg-dark-surface/50 p-6 backdrop-blur">
                  <h2 className="mb-6 font-mono text-lg font-semibold text-neon-cyan">// 相关报道</h2>
                  <div className="space-y-4">
                    {relatedNews.map((news) => (
                      <Link
                        key={news.id}
                        href={`/news/${news.id}`}
                        className="group flex gap-4 rounded-lg border border-transparent p-3 transition-all hover:border-neon-cyan/30 hover:bg-neon-cyan/5"
                      >
                        <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={news.image}
                            alt={news.title}
                            fill
                            className="object-cover transition-transform group-hover:scale-105"
                          />
                          {news.hot && (
                            <div className="absolute top-1 left-1 flex items-center gap-1 rounded bg-neon-magenta/80 px-1.5 py-0.5">
                              <Flame className="h-2.5 w-2.5 text-white" />
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="mb-1 inline-block rounded bg-neon-cyan/20 px-2 py-0.5 font-mono text-xs text-neon-cyan">
                            {news.category}
                          </span>
                          <h3 className="mb-2 font-mono text-sm font-semibold text-foreground line-clamp-2 group-hover:text-neon-cyan transition-colors">
                            {news.title}
                          </h3>
                          <p className="mb-2 font-mono text-xs text-muted-foreground line-clamp-2">
                            {news.excerpt}
                          </p>
                          <div className="flex items-center gap-4 text-muted-foreground">
                            <span className="flex items-center gap-1 text-xs">
                              <Eye className="h-3 w-3" />
                              {news.views.toLocaleString()}
                            </span>
                            <span className="flex items-center gap-1 text-xs">
                              <MessageSquare className="h-3 w-3" />
                              {news.comments}
                            </span>
                            <span className="font-mono text-xs">{news.date}</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Timeline */}
                <div className="rounded-xl border border-neon-magenta/20 bg-dark-surface/50 p-6 backdrop-blur">
                  <h2 className="mb-6 font-mono text-lg font-semibold text-neon-magenta">// 事件时间线</h2>
                  <div className="relative space-y-6 pl-6 before:absolute before:left-1.5 before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-neon-magenta/30">
                    {topic.timeline.map((item, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-6 top-1 h-3 w-3 rounded-full border-2 border-neon-magenta bg-dark-surface" />
                        <div className="font-mono text-xs text-neon-magenta">{item.date}</div>
                        <div className="mt-1 font-mono text-sm text-foreground">{item.event}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                <div className="rounded-xl border border-neon-yellow/20 bg-dark-surface/50 p-6 backdrop-blur">
                  <h2 className="mb-4 font-mono text-lg font-semibold text-neon-yellow">// 话题数据</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm text-muted-foreground">讨论热度</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-dark-surface">
                          <div 
                            className="h-full bg-gradient-to-r from-neon-cyan to-neon-magenta" 
                            style={{ width: `${Math.min((topic.posts / 15000) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-neon-cyan">{Math.round((topic.posts / 15000) * 100)}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm text-muted-foreground">参与活跃度</span>
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-24 overflow-hidden rounded-full bg-dark-surface">
                          <div 
                            className="h-full bg-gradient-to-r from-neon-yellow to-neon-magenta" 
                            style={{ width: `${Math.min((topic.participants / 10000) * 100, 100)}%` }}
                          />
                        </div>
                        <span className="font-mono text-xs text-neon-yellow">{Math.round((topic.participants / 10000) * 100)}%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm text-muted-foreground">今日新增</span>
                      <span className="font-mono text-sm text-green-400">+{Math.floor(Math.random() * 500 + 100)}</span>
                    </div>
                  </div>
                </div>

                {/* Participate CTA */}
                <div className="rounded-xl border border-neon-cyan/30 bg-gradient-to-b from-neon-cyan/10 to-transparent p-6">
                  <h3 className="mb-2 font-mono text-base font-semibold text-foreground">参与讨论</h3>
                  <p className="mb-4 font-mono text-xs text-muted-foreground">
                    发表你对 {topic.tag} 的看法，与数千名用户一起讨论
                  </p>
                  <button className="w-full rounded bg-neon-cyan/20 py-2 font-mono text-sm text-neon-cyan transition-all hover:bg-neon-cyan/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]">
                    发起新讨论
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </main>
  )
}
