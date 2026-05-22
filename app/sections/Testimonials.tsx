"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechVenture Inc",
    content: "A-ONE transformed our entire digital infrastructure. Their AI integration reduced our operational costs by 40% while improving accuracy.",
    rating: 5,
  },
  {
    name: "Marcus Johnson",
    role: "Founder, FitPro Gym",
    content: "The gym management system they built is absolutely phenomenal. Member retention increased 60% within the first quarter.",
    rating: 5,
  },
  {
    name: "Dr. Aisha Patel",
    role: "Director, EduTech Academy",
    content: "Study Lounge OS revolutionized how we deliver education. The AI tutoring feature alone is worth the investment.",
    rating: 5,
  },
  {
    name: "James Wilson",
    role: "CEO, CloudScale Solutions",
    content: "Their cloud architecture expertise is unmatched. We scaled from 10K to 1M users without any downtime.",
    rating: 5,
  },
  {
    name: "Elena Rodriguez",
    role: "Product Lead, DataFlow",
    content: "The automation platform they built handles 50,000+ workflows daily. It's the backbone of our operations.",
    rating: 5,
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#02040a]" />
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00f0ff]/20 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Client Voices
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Trusted by <span className="gradient-text">Leaders</span>
          </h2>
        </motion.div>

        <div className="relative overflow-hidden">
          <motion.div
            animate={{ x: [0, -1920] }}
            transition={{
              x: {
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              },
            }}
            className="flex gap-6 w-max"
          >
            {[...testimonials, ...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                className="w-[400px] flex-shrink-0 p-8 rounded-2xl glass border border-white/5 hover:border-[#00f0ff]/20 transition-all duration-500"
              >
                <Quote className="w-8 h-8 text-[#00f0ff]/30 mb-4" />
                <p className="text-white/70 text-sm leading-relaxed mb-6">{t.content}</p>
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#00f0ff] text-[#00f0ff]" />
                  ))}
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00f0ff]/30 to-[#00d4ff]/20 flex items-center justify-center">
                    <span className="text-sm font-bold text-[#00f0ff]">{t.name[0]}</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
