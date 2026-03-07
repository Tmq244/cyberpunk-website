import type React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="relative py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-neon-magenta/5 blur-3xl" />
        <div className="absolute inset-0 cyber-grid opacity-50" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <div className="group relative overflow-hidden rounded-2xl border-2 border-neon-magenta/30 bg-card/50 p-8 backdrop-blur-xl sm:p-12 transition-all duration-500 hover:border-neon-magenta/50 hover:shadow-[0_0_60px_rgba(255,0,255,0.2)]">
          {/* Animated border gradient */}
          <div className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: "linear-gradient(90deg, transparent, rgba(255,0,255,0.1), transparent)", backgroundSize: "200% 100%", animation: "shimmer 2s infinite" }} />
          
          {/* Decorative elements with animation */}
          <div className="absolute -left-8 -top-8 h-32 w-32 rounded-full bg-neon-cyan/20 blur-3xl animate-pulse" />
          <div className="absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-neon-magenta/20 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          
          {/* Corner decorations */}
          <div className="absolute top-0 left-0 h-16 w-16 border-l-2 border-t-2 border-neon-magenta/30 transition-all duration-300 group-hover:h-20 group-hover:w-20 group-hover:border-neon-magenta" />
          <div className="absolute bottom-0 right-0 h-16 w-16 border-r-2 border-b-2 border-neon-magenta/30 transition-all duration-300 group-hover:h-20 group-hover:w-20 group-hover:border-neon-magenta" />

          {/* Icon with glow */}
          <div className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-neon-magenta/50 bg-neon-magenta/10 transition-all duration-300 group-hover:border-neon-magenta group-hover:shadow-[0_0_30px_rgba(255,0,255,0.5)]">
            <Sparkles className="h-10 w-10 text-neon-magenta" />
            <div className="absolute inset-0 rounded-full animate-pulse-ring bg-neon-magenta/30" />
          </div>

          <h2 className="font-mono text-3xl font-bold text-foreground sm:text-5xl">
            准备好<span className="text-neon-magenta text-glow-magenta">接入</span>了吗？
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-mono text-muted-foreground leading-relaxed">
            加入我们的神经网络，成为数字革命的一部分。<br />未来不会等待——现在就行动。
          </p>

          {/* Feature badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <div className="flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-2 font-mono text-xs text-neon-cyan">
              <Zap className="h-3 w-3" />
              <span>即时连接</span>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-neon-magenta/30 bg-neon-magenta/5 px-4 py-2 font-mono text-xs text-neon-magenta">
              <Shield className="h-3 w-3" />
              <span>量子加密</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/explore">
              <Button
                size="lg"
                className="group/btn relative overflow-hidden border-2 border-neon-magenta bg-neon-magenta/10 font-mono text-neon-magenta transition-all duration-300 hover:bg-neon-magenta hover:text-background hover:shadow-[0_0_40px_rgba(255,0,255,0.5)]"
              >
                <span className="relative z-10 flex items-center">
                  开始探索
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover/btn:translate-x-full" />
              </Button>
            </Link>
            <Link href="/access">
              <Button 
                size="lg" 
                variant="ghost" 
                className="group/btn relative font-mono text-muted-foreground transition-all duration-300 hover:text-neon-cyan hover:bg-neon-cyan/10"
              >
                <span className="relative z-10">接入系统</span>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-neon-cyan transition-all duration-300 group-hover/btn:w-full" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
