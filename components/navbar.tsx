"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, Zap, Activity } from "lucide-react"
import { Button } from "@/components/ui/button"

const navItems = [
  { label: "首页", href: "/" },
  { label: "新闻动态", href: "/news" },
  { label: "城市档案", href: "/archives" },
  { label: "技术", href: "/#features" },
  { label: "数据", href: "/#stats" },
  { label: "联系", href: "/#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 z-50 w-full transition-all duration-500 ${
      scrolled 
        ? "border-b border-neon-cyan/30 bg-background/95 backdrop-blur-xl shadow-[0_0_30px_rgba(0,255,255,0.1)]" 
        : "border-b border-neon-cyan/10 bg-background/60 backdrop-blur-md"
    }`}>
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-50" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 animate-pulse-ring rounded-full bg-neon-cyan/30" />
              <div className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-neon-cyan/50 bg-neon-cyan/10 transition-all group-hover:border-neon-cyan group-hover:bg-neon-cyan/20 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.4)]">
                <Zap className="h-5 w-5 text-neon-cyan" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-mono text-xl font-bold tracking-wider text-foreground">
                NEX<span className="text-neon-cyan text-glow-cyan">US</span>
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] text-muted-foreground/60">
                <Activity className="h-2 w-2 text-green-500 animate-pulse" />
                系统在线
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex md:items-center md:gap-1">
            {navItems.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                className="group relative px-4 py-2"
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(-1)}
              >
                <span className="relative z-10 font-mono text-sm tracking-wide text-muted-foreground transition-all duration-300 group-hover:text-neon-cyan">
                  {item.label}
                </span>
                {/* Hover background */}
                <span className={`absolute inset-0 rounded-md bg-neon-cyan/10 transition-all duration-300 ${
                  activeIndex === index ? "opacity-100 scale-100" : "opacity-0 scale-95"
                }`} />
                {/* Bottom line */}
                <span className={`absolute bottom-0 left-1/2 h-[2px] bg-neon-cyan transition-all duration-300 ${
                  activeIndex === index ? "w-full -translate-x-1/2" : "w-0 -translate-x-1/2"
                }`} />
              </Link>
            ))}
            
            <div className="ml-4 flex items-center gap-3">
              <Link href="/explore">
                <Button
                  variant="ghost"
                  className="relative overflow-hidden font-mono text-neon-magenta hover:text-neon-magenta hover:bg-neon-magenta/10 group"
                >
                  <span className="relative z-10">开始探索</span>
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-neon-magenta/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
                </Button>
              </Link>
              <Link href="/access">
                <Button className="relative overflow-hidden border border-neon-cyan bg-neon-cyan/10 font-mono text-neon-cyan transition-all duration-300 hover:bg-neon-cyan hover:text-background hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] group">
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-current animate-pulse" />
                    接入系统
                  </span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="border-t border-neon-cyan/20 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="font-mono text-sm tracking-wide text-muted-foreground transition-all hover:text-neon-cyan"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/explore"
                className="font-mono text-sm tracking-wide text-neon-magenta transition-all hover:text-neon-magenta"
                onClick={() => setIsOpen(false)}
              >
                开始探索
              </Link>
              <Link href="/access" onClick={() => setIsOpen(false)}>
                <Button className="w-full border border-neon-cyan bg-transparent font-mono text-neon-cyan hover:bg-neon-cyan hover:text-background">
                  接入系统
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
