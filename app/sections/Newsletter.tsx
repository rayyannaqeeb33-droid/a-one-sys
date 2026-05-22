"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Send, Check } from "lucide-react"

export default function Newsletter() {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const [email, setEmail] = useState("")
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubmitted(true)
      setEmail("")
      setTimeout(() => setIsSubmitted(false), 5000)
    }
  }

  return (
    <section className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] to-[#0a0e1a]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00f0ff]/5 rounded-full blur-[150px]" />

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h3 className="text-3xl md:text-4xl font-clash font-bold mb-4">
            Stay Ahead of the <span className="gradient-text">Curve</span>
          </h3>
          <p className="text-white/50 mb-8">
            Subscribe to our newsletter for insights on AI, automation, and the future of technology.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <div className="flex-1 relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-[#00f0ff]/50 focus:outline-none focus:ring-1 focus:ring-[#00f0ff]/30 transition-all"
              />
            </div>
            <motion.button
              type="submit"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#00f0ff] to-[#00d4ff] text-[#02040a] font-bold text-sm flex items-center justify-center gap-2"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,240,255,0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              {isSubmitted ? (
                <>
                  <Check className="w-4 h-4" />
                  Subscribed!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Subscribe
                </>
              )}
            </motion.button>
          </form>

          <p className="text-white/30 text-xs mt-4">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
