"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ArrowRight, Zap } from "lucide-react"
import MagneticButton from "../components/MagneticButton"

export default function CTABanner() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] via-[#0a0e1a] to-[#02040a]" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00f0ff]/10 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#00f0ff]/20 mb-8"
            animate={{ boxShadow: ["0 0 20px rgba(0,240,255,0.1)", "0 0 40px rgba(0,240,255,0.2)", "0 0 20px rgba(0,240,255,0.1)"] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Zap className="w-4 h-4 text-[#00f0ff]" />
            <span className="text-sm text-[#00f0ff]/80">Ready to Launch?</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-clash font-bold mb-6 leading-tight">
            Let's Build Something
            <br />
            <span className="gradient-text">Extraordinary</span>
          </h2>

          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-12">
            From concept to deployment, we handle every aspect of your digital transformation. 
            Start your journey with A-ONE today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <MagneticButton>
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#00d4ff] text-[#02040a] font-bold text-sm"
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0,240,255,0.4)" }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Project
                <ArrowRight className="w-4 h-4" />
              </motion.a>
            </MagneticButton>

            <MagneticButton>
              <motion.a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-medium text-sm hover:border-[#00f0ff]/50 hover:bg-[#00f0ff]/5 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Our Work
              </motion.a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
