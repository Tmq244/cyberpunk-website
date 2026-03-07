"use client"

import Link from "next/link"
import { Zap, Github, Twitter, Mail, MapPin, Phone, ArrowUpRight, Activity } from "lucide-react"

export function Footer() {
  const currentYear = 2077

  return (
    <footer className="relative border-t border-neon-cyan/20 bg-dark-surface/80 backdrop-blur-xl overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-neon-cyan/10 blur-3xl" />
        <div className="absolute top-0 right-1/4 h-64 w-64 rounded-full bg-neon-magenta/10 blur-3xl" />
      </div>
      
      {/* Grid pattern */}
      <div className="absolute inset-0 cyber-grid" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {/* Main footer content */}
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-neon-cyan/50 bg-neon-cyan/10">
                <Zap className="h-5 w-5 text-neon-cyan" />
              </div>
              <span className="font-mono text-xl font-bold tracking-wider text-foreground">
                NEX<span className="text-neon-cyan text-glow-cyan">US</span>
              </span>
            </div>
            <p className="font-mono text-sm text-muted-foreground leading-relaxed">
              2077年的超级都市网络枢纽，连接人类与科技的未来。
            </p>
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground/60">
              <Activity className="h-3 w-3 text-green-500 animate-pulse" />
              <span>系统运行时间: 2,847,392 小时</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-mono text-sm font-semibold text-foreground">
              <span className="text-neon-cyan">//</span> 快速链接
            </h4>
            <ul className="space-y-3">
              {[
                { label: "新闻动态", href: "/news" },
                { label: "城市档案", href: "/archives" },
                { label: "探索城市", href: "/explore" },
                { label: "接入系统", href: "/access" },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="group flex items-center gap-2 font-mono text-sm text-muted-foreground transition-all hover:text-neon-cyan"
                  >
                    <span className="h-[1px] w-0 bg-neon-cyan transition-all group-hover:w-3" />
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <h4 className="font-mono text-sm font-semibold text-foreground">
              <span className="text-neon-magenta">//</span> 法律信息
            </h4>
            <ul className="space-y-3">
              {[
                { label: "隐私政策", href: "/privacy" },
                { label: "服务条款", href: "/terms" },
                { label: "技术支持", href: "/support" },
              ].map((link) => (
                <li key={link.label}>
                  <Link 
                    href={link.href}
                    className="group flex items-center gap-2 font-mono text-sm text-muted-foreground transition-all hover:text-neon-magenta"
                  >
                    <span className="h-[1px] w-0 bg-neon-magenta transition-all group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-mono text-sm font-semibold text-foreground">
              <span className="text-neon-yellow">//</span> 联系方式
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-mono text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-neon-cyan" />
                <span>Night City, 企业广场 1号</span>
              </li>
              <li className="flex items-center gap-3 font-mono text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-neon-magenta" />
                <span>contact@nexus.corp</span>
              </li>
              <li className="flex items-center gap-3 font-mono text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-neon-yellow" />
                <span>+86 2077-NEXUS</span>
              </li>
            </ul>

            {/* Social */}
            <div className="flex gap-3 pt-2">
              <a 
                href="#" 
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon-cyan/30 bg-neon-cyan/5 text-muted-foreground transition-all hover:border-neon-cyan hover:bg-neon-cyan/10 hover:text-neon-cyan hover:shadow-[0_0_15px_rgba(0,255,255,0.3)]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-neon-magenta/30 bg-neon-magenta/5 text-muted-foreground transition-all hover:border-neon-magenta hover:bg-neon-magenta/10 hover:text-neon-magenta hover:shadow-[0_0_15px_rgba(255,0,255,0.3)]"
              >
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neon-cyan/10 pt-8 md:flex-row">
          <p className="font-mono text-xs text-muted-foreground/50">
            © {currentYear} NEXUS Corporation. 版权所有。保留所有权利。
          </p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground/50">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              所有系统运行正常
            </span>
            <span className="font-mono text-xs text-muted-foreground/30">
              v3.2.1-stable
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
