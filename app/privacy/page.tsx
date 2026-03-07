"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanlineOverlay } from "@/components/scanline-overlay"
import { Shield, Eye, Database, Lock, UserCheck, Globe, AlertTriangle, FileText } from "lucide-react"
import Image from "next/image"

const sections = [
  {
    icon: Eye,
    title: "1. 信息收集",
    content: [
      "NEXUS Corporation（以下简称「我们」）在您使用城市网络服务时，可能收集以下类型的信息：",
      "神经链路数据：当您通过神经接口访问 NEXUS 网络时，我们会收集必要的连接参数，包括神经接口型号、固件版本和连接质量指标。我们不会读取或存储您的思维内容。",
      "生物特征数据：用于身份验证的虹膜扫描、指纹和神经纹理数据将以加密形式存储于隔离的生物数据库中，遵循《2071年生物信息保护法》的要求。",
      "网络活动数据：您在 NEXUS 网络中的浏览记录、数据传输日志和服务使用情况，将用于优化服务质量和维护网络安全。",
      "位置数据：通过城市传感器网络获取的位置信息，仅在您明确授权后才会被收集和使用。",
    ],
  },
  {
    icon: Database,
    title: "2. 信息存储与安全",
    content: [
      "所有用户数据均存储于 NEXUS 量子加密数据中心，采用军事级别的安全防护措施：",
      "量子加密传输：所有数据传输均使用 QE-2048 量子加密协议，确保传输过程中数据不可被截获或篡改。即使是最先进的企业级解密系统也无法破解此加密。",
      "分布式存储架构：用户数据分散存储于全球 47 个数据节点中，任何单点故障不会导致数据丢失。每个节点均配备独立的 ICE 防火墙系统。",
      "生物隔离数据库：生物特征数据存储于物理隔离的专用服务器中，与主网络完全断开，仅通过单向光纤链路进行身份验证查询。",
      "数据保留期限：常规活动数据保留 180 天后自动销毁；生物特征数据在用户注销账户后 30 天内完全清除；法律要求保留的数据除外。",
    ],
  },
  {
    icon: UserCheck,
    title: "3. 信息使用",
    content: [
      "我们收集的信息将用于以下目的：",
      "服务提供与优化：确保 NEXUS 网络服务的稳定运行，优化数据传输速度和神经链路连接质量。",
      "安全维护：监测和防御网络攻击、恶意软件入侵和未经授权的访问尝试。我们的 AI 安全系统会实时分析网络流量模式，识别潜在威胁。",
      "个性化服务：根据您的使用习惯和偏好，提供定制化的信息推送和服务推荐。您可以随时在隐私设置中关闭此功能。",
      "研究与开发：匿名化处理后的数据可能用于改进我们的技术和服务。任何研究项目都需经过 NEXUS 伦理委员会的审批。",
    ],
  },
  {
    icon: Globe,
    title: "4. 信息共享",
    content: [
      "我们承诺不会出售您的个人信息。在以下情况下，我们可能与第三方共享数据：",
      "合作企业：与经过严格安全审核的合作企业共享必要的服务数据，所有合作方均需签署数据保护协议，并接受定期安全审计。",
      "执法机构：在收到合法的数据调取令后，我们可能向夜之城执法部门提供相关数据。我们会在法律允许的范围内通知受影响的用户。",
      "紧急情况：当存在对用户生命安全的紧迫威胁时，我们可能在未经事先同意的情况下向急救服务机构提供位置数据。",
      "跨境传输：当数据需要跨越夜之城管辖区域时，我们会确保接收方提供不低于本政策标准的数据保护水平。",
    ],
  },
  {
    icon: Lock,
    title: "5. 用户权利",
    content: [
      "根据《2073年数字公民权利法案》，您享有以下权利：",
      "知情权：您有权了解我们收集了哪些关于您的数据，以及这些数据的使用方式。您可以随时通过 NEXUS 控制台请求完整的数据报告。",
      "删除权：您有权要求我们删除您的个人数据。在收到请求后的 72 小时内，我们将完成数据清除并提供确认证明。",
      "数据可携权：您有权以标准格式导出您的数据，以便迁移至其他服务提供商。",
      "拒绝权：您有权拒绝我们将您的数据用于个性化推荐或研究目的，且不会因此受到服务限制。",
      "申诉权：如果您认为您的数据权利受到侵害，可以向夜之城数据保护委员会提起申诉。",
    ],
  },
  {
    icon: AlertTriangle,
    title: "6. 特别声明",
    content: [
      "关于神经链路隐私的特别说明：",
      "我们严格遵守《2075年神经隐私保护条例》，绝不主动扫描、读取或存储通过神经接口传输的思维内容。任何违反此规定的行为将被视为严重违法。",
      "在使用增强现实叠加服务时，我们的系统仅处理视觉叠加所需的环境数据，不会记录您的主观视觉体验。",
      "如果您使用的是军用级或企业定制级神经接口，请注意相关设备制造商可能有独立的数据收集政策，不受本隐私政策约束。",
      "本隐私政策可能随法律法规变化或服务更新而修订。重大变更将通过神经通知、电子邮件和 NEXUS 网络公告三种方式同步通知用户。",
    ],
  },
]

export default function PrivacyPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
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

        <main className="container mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 px-4 py-1.5">
            <Shield className="h-4 w-4 text-neon-cyan" />
            <span className="font-mono text-xs text-neon-cyan">PRIVACY PROTOCOL v4.7</span>
          </div>
          <h1 className="mb-4 font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            <span className="text-neon-cyan">{"// "}</span>隐私政策
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            NEXUS Corporation 致力于保护每一位用户的数据安全与隐私权利。本政策详细说明了我们如何收集、使用、存储和保护您的信息。
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 font-mono text-xs text-muted-foreground">
            <span>最后更新: 2077.03.15</span>
            <span className="text-neon-cyan/50">|</span>
            <span>版本: 4.7.2</span>
            <span className="text-neon-cyan/50">|</span>
            <span>生效日期: 2077.04.01</span>
          </div>
        </div>

        {/* Content */}
        <div className="mx-auto max-w-4xl space-y-8">
          {sections.map((section, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-neon-cyan/20 bg-dark-surface/60 p-6 backdrop-blur transition-colors hover:border-neon-cyan/40"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon-cyan/10">
                  <section.icon className="h-5 w-5 text-neon-cyan" />
                </div>
                <h2 className="font-mono text-xl font-semibold text-foreground">{section.title}</h2>
              </div>
              <div className="space-y-3 pl-13">
                {section.content.map((paragraph, pIdx) => (
                  <p key={pIdx} className={`text-sm leading-relaxed ${pIdx === 0 ? "text-foreground/90" : "text-muted-foreground"}`}>
                    {pIdx > 0 && <span className="mr-2 text-neon-cyan/60">{">"}</span>}
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}

          {/* Contact */}
          <div className="rounded-lg border border-neon-magenta/30 bg-neon-magenta/5 p-6">
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-5 w-5 shrink-0 text-neon-magenta" />
              <div>
                <h3 className="mb-2 font-mono font-semibold text-foreground">联系数据保护官</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  如果您对本隐私政策有任何疑问或需要行使您的数据权利，请联系 NEXUS 数据保护官办公室：
                </p>
                <div className="mt-3 space-y-1 font-mono text-xs text-muted-foreground">
                  <p><span className="text-neon-cyan">NEXUS_NET://</span> privacy.nexus.corp</p>
                  <p><span className="text-neon-cyan">ENCRYPTED_MAIL://</span> dpo@nexus-corp.nc</p>
                  <p><span className="text-neon-cyan">PHYSICAL://</span> 夜之城中心区 NEXUS 大厦 72F 数据保护部</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}
