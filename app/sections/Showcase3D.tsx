"use client"

import { useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

function HolographicCore() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2
      canvas.height = canvas.offsetHeight * 2
      ctx.scale(2, 2)
    }
    resize()

    let time = 0
    let animationId: number

    const rings = [
      { radius: 80, speed: 0.01, tilt: 0.3, color: "#00f0ff" },
      { radius: 120, speed: -0.008, tilt: 0.5, color: "#00d4ff" },
      { radius: 160, speed: 0.006, tilt: 0.2, color: "#0099ff" },
      { radius: 200, speed: -0.004, tilt: 0.7, color: "#00f0ff" },
    ]

    const animate = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h / 2

      rings.forEach((ring) => {
        ctx.beginPath()
        ctx.strokeStyle = ring.color
        ctx.lineWidth = 1.5
        ctx.globalAlpha = 0.3

        for (let i = 0; i <= 360; i += 2) {
          const angle = (i * Math.PI) / 180
          const rotated = angle + time * ring.speed
          const x = cx + Math.cos(rotated) * ring.radius
          const y = cy + Math.sin(rotated) * ring.radius * Math.cos(ring.tilt)

          if (i === 0) ctx.moveTo(x, y)
          else ctx.lineTo(x, y)
        }
        ctx.closePath()
        ctx.stroke()
      })

      // Core sphere
      const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 50)
      gradient.addColorStop(0, "rgba(0, 240, 255, 0.8)")
      gradient.addColorStop(0.5, "rgba(0, 212, 255, 0.3)")
      gradient.addColorStop(1, "rgba(0, 240, 255, 0)")

      ctx.beginPath()
      ctx.arc(cx, cy, 50, 0, Math.PI * 2)
      ctx.fillStyle = gradient
      ctx.globalAlpha = 0.6
      ctx.fill()

      // Particles
      for (let i = 0; i < 50; i++) {
        const angle = (i / 50) * Math.PI * 2 + time * 0.02
        const r = 100 + Math.sin(time * 0.05 + i) * 80
        const x = cx + Math.cos(angle) * r
        const y = cy + Math.sin(angle) * r * 0.5

        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fillStyle = "#00f0ff"
        ctx.globalAlpha = 0.6 + Math.sin(time * 0.1 + i) * 0.4
        ctx.fill()
      }

      time++
      animationId = requestAnimationFrame(animate)
    }

    animate()
    window.addEventListener("resize", resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[500px] md:h-[600px]"
      style={{ imageRendering: "auto" }}
    />
  )
}

export default function Showcase3D() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] via-[#0a0e1a] to-[#02040a]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Visual Experience
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Digital <span className="gradient-text">Core</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Our technology stack visualized as a living, breathing digital organism
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative rounded-3xl glass border border-[#00f0ff]/10 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#00f0ff]/5 to-transparent" />
          <HolographicCore />

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-8">
            {["Neural Network", "Data Processing", "AI Core", "Cloud Sync"].map((label, i) => (
              <div key={label} className="text-center">
                <div className="w-2 h-2 rounded-full bg-[#00f0ff] mx-auto mb-2 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                <span className="text-xs text-white/40 font-mono">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
