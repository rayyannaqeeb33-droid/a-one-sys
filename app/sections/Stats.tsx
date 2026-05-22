"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import CountUp from "react-countup"

const stats = [
  { value: 50, suffix: "+", label: "Projects Completed", color: "#00f0ff" },
  { value: 30, suffix: "+", label: "Active Clients", color: "#00d4ff" },
  { value: 100, suffix: "+", label: "Systems Built", color: "#0099ff" },
  { value: 25, suffix: "+", label: "Technologies Used", color: "#00f0ff" },
]

export default function Stats() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#02040a]" />
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center p-8 rounded-2xl glass border border-white/5"
            >
              <div className="text-4xl md:text-5xl font-clash font-bold mb-2" style={{ color: stat.color }}>
                {inView ? (
                  <CountUp end={stat.value} duration={2.5} suffix={stat.suffix} />
                ) : (
                  `0${stat.suffix}`
                )}
              </div>
              <p className="text-white/50 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
