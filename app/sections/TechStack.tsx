"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

const technologies = [
  { name: "Next.js", level: 95 },
  { name: "React", level: 98 },
  { name: "TypeScript", level: 92 },
  { name: "Node.js", level: 90 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Firebase", level: 88 },
  { name: "Supabase", level: 85 },
  { name: "Vercel", level: 93 },
]

export default function TechStack() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] via-[#0a0e1a] to-[#02040a]" />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Our Arsenal
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Tech <span className="gradient-text">Stack</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Cutting-edge technologies we master to build tomorrow's solutions
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative p-6 rounded-xl glass border border-white/5 hover:border-[#00f0ff]/20 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-lg font-clash font-semibold group-hover:text-[#00f0ff] transition-colors">
                  {tech.name}
                </span>
                <span className="text-sm font-mono text-[#00f0ff]">{tech.level}%</span>
              </div>
              <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#00f0ff] to-[#00d4ff]"
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${tech.level}%` } : {}}
                  transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
