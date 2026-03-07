"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ScanlineOverlay } from "@/components/scanline-overlay"
import {
  Headphones, MessageSquare, Book, Wrench, Wifi, Shield, Brain,
  ChevronDown, ChevronUp, Send, Clock, CheckCircle2, AlertTriangle, Search
} from "lucide-react"
import Image from "next/image"

const faqItems = [
  {
    question: "如何重置我的神经链路连接？",
    answer: "请进入 NEXUS 控制台 > 设置 > 神经链路管理 > 重置连接。系统将自动断开当前链路并重新建立加密通道。整个过程大约需要 15-30 秒。如果问题持续存在，可能需要检查您的神经接口硬件。请前往最近的 NEXUS 授权服务中心进行诊断。",
  },
  {
    question: "为什么我的增强现实叠加出现延迟？",
    answer: "AR 叠加延迟通常由以下原因造成：1) 网络带宽不足——请检查您当前区域的网络覆盖状态；2) 神经接口固件版本过旧——请更新至最新版本 v8.4.2；3) 环境传感器干扰——某些工业区的电磁干扰可能影响 AR 性能。尝试切换至低延迟模式（设置 > AR > 性能模式 > 低延迟优先）可以显著改善体验。",
  },
  {
    question: "我的账户被锁定了，该怎么办？",
    answer: "账户锁定可能因多次登录失败、异常活动检测或安全策略触发。请按以下步骤操作：1) 等待 15 分钟后尝试通过生物特征认证登录；2) 如仍无法登录，使用注册时绑定的备用验证方式（紧急通讯码或物理密钥）；3) 如所有方式均失败，请携带有效身份证明前往 NEXUS 线下服务点进行人工解锁。",
  },
  {
    question: "如何升级我的订阅等级？",
    answer: "您可以通过以下方式升级：NEXUS 控制台 > 账户 > 订阅管理 > 升级计划。升级即时生效，系统将按比例计算剩余周期的费用差额。企业级订阅需要联系专属客户经理进行方案定制。当前可用方案：基础层（免费）、标准订阅（299 信用币/月）、高级订阅（599 信用币/月）、企业级（定制报价）。",
  },
  {
    question: "数据传输速度低于承诺值怎么办？",
    answer: "首先使用 NEXUS 内置速度测试工具验证实际速度（控制台 > 诊断 > 带宽测试）。如确认低于您订阅等级的承诺值：1) 检查是否处于网络高峰时段（18:00-22:00）；2) 确认您的神经接口支持当前速率标准；3) 检查区域基站负载情况。如问题非上述原因造成，请提交工单，我们将在 24 小时内进行调查，并根据 SLA 协议进行补偿。",
  },
  {
    question: "如何举报网络中的可疑活动？",
    answer: "如果您发现可疑的网络活动、潜在的安全威胁或违规行为，请通过以下渠道举报：1) 紧急威胁——使用控制台中的红色警报按钮，将立即接通安全响应团队；2) 一般举报——提交安全工单并附上相关日志和截图；3) 匿名举报——通过加密匿名通道 NEXUS_SEC://report.anonymous 提交。所有举报将在 4 小时内得到响应。",
  },
]

const supportChannels = [
  {
    icon: MessageSquare,
    title: "在线客服",
    description: "AI 智能客服 24/7 全天候在线，人工客服工作时间 08:00-24:00",
    status: "在线",
    statusColor: "text-green-400",
    response: "即时响应",
  },
  {
    icon: Headphones,
    title: "语音支持",
    description: "通过 NEXUS 安全语音通道直接与技术专家通话",
    status: "可用",
    statusColor: "text-green-400",
    response: "平均等待 < 3 分钟",
  },
  {
    icon: Brain,
    title: "神经链路诊断",
    description: "远程诊断您的神经接口连接状态和性能参数",
    status: "可用",
    statusColor: "text-green-400",
    response: "自动诊断 < 30 秒",
  },
  {
    icon: Wrench,
    title: "现场服务",
    description: "预约 NEXUS 授权技术人员上门服务或前往服务中心",
    status: "预约制",
    statusColor: "text-neon-yellow",
    response: "预约后 24 小时内",
  },
]

const systemStatus = [
  { name: "核心网络", status: "operational", uptime: "99.97%" },
  { name: "神经链路网关", status: "operational", uptime: "99.94%" },
  { name: "AR 叠加引擎", status: "operational", uptime: "99.89%" },
  { name: "加密通讯", status: "operational", uptime: "99.99%" },
  { name: "数据存储集群", status: "operational", uptime: "99.95%" },
  { name: "身份验证系统", status: "maintenance", uptime: "98.72%" },
]

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [ticketSubject, setTicketSubject] = useState("")
  const [ticketMessage, setTicketMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredFaq = searchQuery
    ? faqItems.filter(
        (item) =>
          item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqItems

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
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-neon-magenta/30 bg-neon-magenta/10 px-4 py-1.5">
            <Headphones className="h-4 w-4 text-neon-magenta" />
            <span className="font-mono text-xs text-neon-magenta">SUPPORT TERMINAL v2.8</span>
          </div>
          <h1 className="mb-4 font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            <span className="text-neon-cyan">{"// "}</span>技术支持
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            无论您遇到什么问题，NEXUS 技术支持团队随时准备为您提供帮助。选择以下方式获取支持。
          </p>
        </div>

        {/* System Status */}
        <div className="mx-auto mb-12 max-w-4xl rounded-lg border border-neon-cyan/20 bg-dark-surface/60 p-6 backdrop-blur">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-lg font-semibold text-foreground">
            <Wifi className="h-5 w-5 text-neon-cyan" />
            系统运行状态
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {systemStatus.map((sys, idx) => (
              <div key={idx} className="flex items-center justify-between rounded-md border border-neon-cyan/10 bg-background/40 px-4 py-3">
                <div className="flex items-center gap-2">
                  <div className={`h-2 w-2 rounded-full ${sys.status === "operational" ? "bg-green-400" : "bg-neon-yellow animate-pulse"}`} />
                  <span className="font-mono text-sm text-foreground">{sys.name}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{sys.uptime}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center font-mono text-xs text-muted-foreground">
            <Clock className="mr-1 inline h-3 w-3" />
            最后检查: 2077.{new Date().toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" })} {new Date().toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Shanghai" })} CST
          </p>
        </div>

        {/* Support Channels */}
        <div className="mx-auto mb-12 max-w-4xl">
          <h2 className="mb-6 font-mono text-xl font-semibold text-foreground">
            <span className="text-neon-cyan">{"// "}</span>支持渠道
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {supportChannels.map((channel, idx) => (
              <div
                key={idx}
                className="group cursor-pointer rounded-lg border border-neon-cyan/20 bg-dark-surface/60 p-5 backdrop-blur transition-all hover:border-neon-cyan/50 hover:shadow-[0_0_20px_rgba(0,255,255,0.08)]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neon-cyan/10 transition-colors group-hover:bg-neon-cyan/20">
                      <channel.icon className="h-5 w-5 text-neon-cyan" />
                    </div>
                    <h3 className="font-mono font-semibold text-foreground">{channel.title}</h3>
                  </div>
                  <span className={`font-mono text-xs ${channel.statusColor}`}>{channel.status}</span>
                </div>
                <p className="mb-2 text-sm text-muted-foreground">{channel.description}</p>
                <p className="font-mono text-xs text-neon-cyan/70">
                  <Clock className="mr-1 inline h-3 w-3" />
                  {channel.response}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mx-auto mb-12 max-w-4xl">
          <h2 className="mb-6 font-mono text-xl font-semibold text-foreground">
            <span className="text-neon-cyan">{"// "}</span>常见问题
          </h2>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索常见问题..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-neon-cyan/20 bg-dark-surface/60 py-3 pl-10 pr-4 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan/50 focus:outline-none"
            />
          </div>

          <div className="space-y-3">
            {filteredFaq.map((item, idx) => (
              <div
                key={idx}
                className="rounded-lg border border-neon-cyan/20 bg-dark-surface/60 backdrop-blur transition-colors hover:border-neon-cyan/30"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="flex w-full items-center justify-between p-5 text-left"
                >
                  <span className="pr-4 font-mono text-sm font-medium text-foreground">{item.question}</span>
                  {openFaq === idx ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-neon-cyan" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
                  )}
                </button>
                {openFaq === idx && (
                  <div className="border-t border-neon-cyan/10 px-5 py-4">
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
                  </div>
                )}
              </div>
            ))}
            {filteredFaq.length === 0 && (
              <div className="rounded-lg border border-neon-cyan/10 bg-dark-surface/40 p-8 text-center">
                <p className="font-mono text-sm text-muted-foreground">未找到匹配的问题，请尝试其他关键词或提交工单。</p>
              </div>
            )}
          </div>
        </div>

        {/* Submit Ticket */}
        <div className="mx-auto max-w-4xl rounded-lg border border-neon-cyan/20 bg-dark-surface/60 p-6 backdrop-blur">
          <h2 className="mb-6 font-mono text-xl font-semibold text-foreground">
            <span className="text-neon-cyan">{"// "}</span>提交工单
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block font-mono text-xs text-muted-foreground">问题主题</label>
              <input
                type="text"
                placeholder="简要描述您遇到的问题..."
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
                className="w-full rounded-lg border border-neon-cyan/20 bg-background/40 px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan/50 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-2 block font-mono text-xs text-muted-foreground">详细描述</label>
              <textarea
                rows={5}
                placeholder="请详细描述问题的具体情况，包括出现时间、操作步骤和错误信息..."
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                className="w-full resize-none rounded-lg border border-neon-cyan/20 bg-background/40 px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-neon-cyan/50 focus:outline-none"
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3 text-green-400" />
                  加密传输
                </span>
                <span className="flex items-center gap-1">
                  <AlertTriangle className="h-3 w-3 text-neon-yellow" />
                  预计响应: 4 小时内
                </span>
              </div>
              <button className="flex items-center gap-2 rounded-lg bg-neon-cyan/20 px-6 py-2.5 font-mono text-sm font-medium text-neon-cyan transition-colors hover:bg-neon-cyan/30">
                <Send className="h-4 w-4" />
                提交工单
              </button>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mx-auto mt-8 max-w-4xl rounded-lg border border-red-500/30 bg-red-500/5 p-5">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
            <div>
              <h3 className="mb-1 font-mono font-semibold text-foreground">紧急安全事件</h3>
              <p className="text-sm text-muted-foreground">
                如果您正在经历活跃的网络攻击、神经接口安全入侵或其他紧急安全事件，请立即使用紧急通道联系我们的安全响应团队：
              </p>
              <div className="mt-2 space-y-1 font-mono text-xs">
                <p className="text-red-400">EMERGENCY_LINE:// sec-response.nexus.corp</p>
                <p className="text-red-400">PRIORITY_CODE:// NEXUS-911</p>
                <p className="text-muted-foreground">紧急响应时间: {"<"} 5 分钟 | 全天候 24/7</p>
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
