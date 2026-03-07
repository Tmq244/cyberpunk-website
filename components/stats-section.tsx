"use client"

import { useEffect, useState, useRef } from "react"
import { Activity, Users, Server, Clock } from "lucide-react"

const stats = [
  { label: "活跃节点", value: 12847, suffix: "+", icon: Server },
  { label: "数据处理", value: 99.9, suffix: "%", icon: Activity },
  { label: "全球用户", value: 2.4, suffix: "M", icon: Users },
  { label: "响应时间", value: 12, suffix: "ms", icon: Clock },
]

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [current, setCurrent] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    const duration = 2000
    const steps = 60
    const increment = value / steps
    let step = 0

    const timer = setInterval(() => {
      step++
      setCurrent(Math.min(increment * step, value))
      if (step >= steps) clearInterval(timer)
    }, duration / steps)

    return () => clearInterval(timer)
  }, [value, isVisible])

  return (
    <span ref={ref}>
      {value % 1 === 0 ? Math.floor(current).toLocaleString() : current.toFixed(1)}
      {suffix}
    </span>
  )
}

export function StatsSection() {
  return (
    <section id="stats" className="relative py-24 overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/5 to-transparent" />
        <div className="absolute left-1/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent" />
        <div className="absolute right-1/4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent" />
        <div className="absolute inset-0 cyber-grid" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-neon-magenta animate-pulse">// REAL_TIME_METRICS</p>
          <h2 className="font-mono text-2xl font-bold text-foreground sm:text-4xl">
            实时<span className="text-neon-cyan text-glow-cyan">数据</span>监控
          </h2>
          {/* Decorative line */}
          <div className="mx-auto mt-6 flex items-center justify-center gap-2">
            <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-neon-magenta" />
            <div className="h-2 w-2 rotate-45 border border-neon-magenta bg-neon-magenta/20" />
            <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-neon-magenta" />
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-lg border border-neon-cyan/20 bg-card/30 p-8 text-center backdrop-blur-xl transition-all duration-500 hover:border-neon-cyan/50 hover:shadow-[0_0_40px_rgba(0,255,255,0.2)] card-lift"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
              
              {/* Decorative corners - expanded on hover */}
              <div className="absolute right-0 top-0 h-10 w-10 border-r-2 border-t-2 border-neon-cyan/30 transition-all duration-300 group-hover:h-12 group-hover:w-12 group-hover:border-neon-cyan" />
              <div className="absolute bottom-0 left-0 h-10 w-10 border-b-2 border-l-2 border-neon-cyan/30 transition-all duration-300 group-hover:h-12 group-hover:w-12 group-hover:border-neon-cyan" />

              {/* Icon with glow effect */}
              <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-lg border border-neon-cyan/30 bg-neon-cyan/5 transition-all duration-300 group-hover:border-neon-cyan group-hover:bg-neon-cyan/10 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                <stat.icon className="h-7 w-7 text-neon-cyan/70 transition-colors group-hover:text-neon-cyan" />
              </div>

              <div className="font-mono text-4xl font-bold text-neon-cyan text-glow-cyan tabular-nums">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-3 font-mono text-sm uppercase tracking-wider text-muted-foreground">{stat.label}</div>
              
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-1/2 h-1 w-0 -translate-x-1/2 bg-gradient-to-r from-neon-cyan/0 via-neon-cyan to-neon-cyan/0 transition-all duration-500 group-hover:w-1/2" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
