"use client"

import { useEffect, useState } from "react"

export function ScanlineOverlay() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <>
      {/* Main scanline effect */}
      <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
        <div className="animate-scan absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent shadow-[0_0_10px_rgba(0,255,255,0.5)]" />
      </div>
      
      {/* Static scanlines overlay */}
      <div 
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          backgroundImage: "linear-gradient(transparent 50%, rgba(0, 0, 0, 0.05) 50%)",
          backgroundSize: "100% 4px",
        }}
      />
      
      {/* Grid overlay with gradient fade */}
      <div
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />

      {/* Corner vignette effect */}
      <div 
        className="pointer-events-none fixed inset-0 z-40"
        style={{
          background: "radial-gradient(ellipse at center, transparent 50%, rgba(0, 0, 0, 0.3) 100%)",
        }}
      />

      {/* Subtle chromatic aberration on edges */}
      <div 
        className="pointer-events-none fixed inset-0 z-40 opacity-30"
        style={{
          boxShadow: "inset 0 0 100px rgba(0, 255, 255, 0.03), inset 0 0 200px rgba(255, 0, 255, 0.02)",
        }}
      />
    </>
  )
}
