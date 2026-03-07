"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanlineOverlay } from "@/components/scanline-overlay"
import { Scale, FileCheck, Ban, Zap, CreditCard, ShieldAlert, Gavel, AlertCircle } from "lucide-react"
import Image from "next/image"

const sections = [
  {
    icon: FileCheck,
    title: "1. 服务概述",
    content: [
      "欢迎使用 NEXUS 城市网络服务。本服务条款（以下简称「条款」）构成您与 NEXUS Corporation 之间具有法律约束力的协议。",
      "NEXUS 网络提供包括但不限于以下服务：城市信息查询、神经链路数据传输、增强现实叠加、安全通讯、数字身份管理和区域导航等功能。",
      "通过注册账户、连接神经接口或以任何方式访问 NEXUS 网络，即表示您已阅读、理解并同意受本条款的约束。如果您不同意本条款的任何部分，请立即断开连接。",
      "本条款适用于夜之城管辖范围内的所有 NEXUS 网络用户，包括免费用户、标准订阅用户和企业级用户。",
    ],
  },
  {
    icon: Zap,
    title: "2. 账户注册与管理",
    content: [
      "使用 NEXUS 核心服务需要注册账户并完成身份验证：",
      "注册资格：您必须年满 16 周岁（或所在地区法定成年年龄），且持有有效的夜之城数字身份证明。企业账户需提供有效的营业执照和授权代表人信息。",
      "身份验证：首次注册需完成三级身份验证——生物特征扫描（虹膜+指纹）、神经纹理匹配和政府身份数据库交叉比对。验证过程通常在 30 秒内完成。",
      "账户安全：您有责任妥善保管账户凭证。任何通过您的账户进行的活动均视为您本人操作。如发现账户被未授权使用，请立即通过紧急频道联系我们。",
      "一人一户：每个自然人仅限注册一个 NEXUS 账户。多重账户将被系统自动检测并冻结。使用他人身份注册属于违法行为。",
    ],
  },
  {
    icon: Ban,
    title: "3. 禁止行为",
    content: [
      "在使用 NEXUS 网络时，以下行为被严格禁止：",
      "网络攻击：任何针对 NEXUS 基础设施、其他用户设备或第三方系统的黑客攻击、DDoS 攻击、ICE 破解或恶意代码传播行为。违反者将被永久封禁并移交执法部门。",
      "非法交易：利用 NEXUS 网络进行非法武器交易、违禁药品销售、被盗数据买卖或任何违反夜之城法律的商业活动。",
      "身份欺诈：伪造、篡改或冒用他人数字身份，包括使用深度伪造技术生成虚假生物特征数据。",
      "有害内容传播：传播恶意软件、勒索程序、间谍软件或任何可能损害网络安全和用户设备的程序代码。",
      "网络骚扰：对其他用户进行骚扰、威胁、跟踪或发送大量未经请求的信息。通过神经链路进行的骚扰行为将受到加重处罚。",
    ],
  },
  {
    icon: CreditCard,
    title: "4. 费用与支付",
    content: [
      "NEXUS 网络提供多种服务层级，对应不同的费用标准：",
      "基础层（免费）：提供基本城市信息查询、公共区域导航和低带宽数据传输服务。每日流量上限 500MB，传输速率不超过 10Gbps。",
      "标准订阅（月费 299 信用币）：解锁全频段数据传输、增强现实叠加、加密通讯和优先连接服务。无流量限制，传输速率最高 100Gbps。",
      "企业级（定制报价）：为企业客户提供定制化解决方案，包括专属数据通道、24/7 技术支持、SLA 保障和高级安全防护。",
      "支付方式：接受夜之城信用币、企业代币和主流加密货币。订阅费用在每月 1 日自动扣除。如需取消订阅，请在扣费日前 48 小时提交申请。",
      "退款政策：基于服务的特殊性质，已使用的服务不予退款。因系统故障导致的服务中断，将按实际中断时间进行补偿。",
    ],
  },
  {
    icon: ShieldAlert,
    title: "5. 服务中断与免责",
    content: [
      "虽然我们致力于提供稳定可靠的服务，但以下情况可能导致服务中断：",
      "计划维护：我们会提前 72 小时通过网络公告和神经通知告知用户。计划维护通常安排在凌晨 3:00-5:00（夜之城标准时间）。",
      "不可抗力：包括但不限于自然灾害、大规模网络攻击、政府强制命令、电力系统故障或企业战争导致的基础设施损毁。在不可抗力事件期间，我们将尽最大努力恢复服务。",
      "安全事件：当检测到严重的安全威胁时，我们可能在不事先通知的情况下暂停部分或全部服务，以保护用户数据安全。",
      "NEXUS Corporation 对因服务中断导致的间接损失、利润损失或数据丢失不承担责任，但因我们故意或重大过失造成的直接损害除外。",
    ],
  },
  {
    icon: Gavel,
    title: "6. 知识产权",
    content: [
      "关于 NEXUS 网络中的知识产权声明：",
      "NEXUS 所有权：NEXUS 网络的软件、界面设计、算法、协议和相关文档均为 NEXUS Corporation 的知识产权，受《2069年全球数字版权条约》保护。",
      "用户内容：您通过 NEXUS 网络创建或上传的内容，知识产权归您所有。但您授予我们为提供服务所需的有限许可，包括存储、传输和在必要时进行格式转换。",
      "开源组件：NEXUS 网络中使用的开源组件遵循其各自的许可协议。相关许可信息可在系统设置中查阅。",
      "反向工程禁止：严禁对 NEXUS 网络的任何组件进行反编译、反向工程或试图获取源代码。此限制不影响适用法律赋予您的权利。",
    ],
  },
  {
    icon: AlertCircle,
    title: "7. 条款变更与终止",
    content: [
      "关于本条款的变更和账户终止：",
      "条款变更：我们保留随时修改本条款的权利。重大变更将提前 30 天通知用户。继续使用服务即视为接受修改后的条款。",
      "用户终止：您可以随时申请注销账户。注销后，您的数据将按照隐私政策中规定的期限进行保留和删除。",
      "我方终止：如果您严重违反本条款，我们有权立即终止您的账户并限制访问。情节严重者，我们将保留追究法律责任的权利。",
      "争议解决：因本条款引起的争议，双方应首先通过友好协商解决。协商不成的，提交夜之城仲裁委员会进行仲裁，仲裁裁决为终局裁决。",
    ],
  },
]

export default function TermsPage() {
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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-yellow/30 bg-neon-yellow/10 px-4 py-1.5">
            <Scale className="h-4 w-4 text-neon-yellow" />
            <span className="font-mono text-xs text-neon-yellow">LEGAL FRAMEWORK v6.1</span>
          </div>
          <h1 className="mb-4 font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            <span className="text-neon-cyan">{"// "}</span>服务条款
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            在使用 NEXUS 城市网络服务之前，请仔细阅读以下条款。本条款明确了您的权利与义务，以及我们的服务承诺和责任范围。
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 font-mono text-xs text-muted-foreground">
            <span>最后更新: 2077.02.28</span>
            <span className="text-neon-cyan/50">|</span>
            <span>版本: 6.1.0</span>
            <span className="text-neon-cyan/50">|</span>
            <span>生效日期: 2077.03.15</span>
          </div>
        </div>

        {/* Important Notice */}
        <div className="mx-auto mb-8 max-w-4xl rounded-lg border border-neon-yellow/30 bg-neon-yellow/5 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-neon-yellow" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-neon-yellow">重要提示：</span>
              本条款包含仲裁条款和集体诉讼豁免条款。使用 NEXUS 网络即表示您同意通过个人仲裁而非法院诉讼来解决争议。
            </p>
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

          {/* Agreement */}
          <div className="rounded-lg border border-neon-cyan/40 bg-neon-cyan/5 p-6 text-center">
            <p className="font-mono text-sm text-muted-foreground">
              使用 NEXUS 网络服务即表示您已阅读、理解并同意上述所有条款。
            </p>
            <p className="mt-2 font-mono text-xs text-muted-foreground/60">
              NEXUS Corporation | 夜之城中心区 | 注册编号: NC-CORP-20410073
            </p>
          </div>
        </div>
        </main>

        <Footer />
      </div>
    </div>
  )
}
