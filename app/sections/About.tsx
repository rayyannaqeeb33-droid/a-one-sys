"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Code2, Bot, Cloud, Layers, Zap, Globe } from "lucide-react"

const features = [
  {
    icon: Code2,
    title: "Software Development",
    description: "Custom-built applications engineered for performance, scalability, and user experience.",
  },
  {
    icon: Bot,
    title: "AI Solutions",
    description: "Intelligent systems that learn, adapt, and automate complex business processes.",
  },
  {
    icon: Cloud,
    title: "Cloud Systems",
    description: "Enterprise-grade cloud infrastructure designed for reliability and infinite scale.",
  },
  {
    icon: Layers,
    title: "Full Stack Apps",
    description: "End-to-end development from database architecture to pixel-perfect interfaces.",
  },
  {
    icon: Zap,
    title: "Automation",
    description: "Workflow automation that eliminates manual tasks and accelerates operations.",
  },
  {
    icon: Globe,
    title: "Management Platforms",
    description: "Centralized dashboards and tools for complete business oversight and control.",
  },
]

export default function About() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] via-[#0a0e1a] to-[#02040a]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Who We Are
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Engineering the <span className="gradient-text">Future</span>
          </h2>
          <p className="text-white/60 text-lg max-w-3xl mx-auto font-satoshi">
            A-ONE Systems & Technologies is a next-generation software company building 
            intelligent digital ecosystems. We combine cutting-edge technology with 
            visionary design to create systems that define tomorrow.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-8 rounded-2xl glass hover:border-[#00f0ff]/30 transition-all duration-500"
              whileHover={{ y: -5 }}
            >
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00f0ff]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-[#00f0ff]/10 flex items-center justify-center mb-6 group-hover:bg-[#00f0ff]/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-[#00f0ff]" />
                </div>
                <h3 className="text-xl font-clash font-semibold mb-3">{feature.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
