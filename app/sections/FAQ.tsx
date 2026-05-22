"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ChevronDown, HelpCircle } from "lucide-react"

const faqs = [
  {
    question: "What technologies do you specialize in?",
    answer: "We specialize in modern full-stack development using Next.js, React, TypeScript, Node.js, and cloud platforms like AWS, Vercel, and Firebase. We also have deep expertise in AI integration, automation systems, and mobile development with React Native and Flutter.",
  },
  {
    question: "How long does a typical project take?",
    answer: "Project timelines vary based on complexity. A standard web application typically takes 6-12 weeks, while enterprise solutions may take 3-6 months. We provide detailed timelines during our initial consultation and use agile methodologies to ensure timely delivery.",
  },
  {
    question: "Do you offer ongoing maintenance and support?",
    answer: "Absolutely. We offer comprehensive maintenance packages including 24/7 monitoring, security updates, performance optimization, and feature enhancements. Our support team ensures your systems remain secure, fast, and up-to-date.",
  },
  {
    question: "Can you integrate AI into existing systems?",
    answer: "Yes, we specialize in AI integration. Whether you need chatbots, predictive analytics, computer vision, or natural language processing, we can seamlessly integrate AI capabilities into your existing infrastructure without disrupting operations.",
  },
  {
    question: "What is your pricing model?",
    answer: "We offer flexible pricing based on project scope: fixed-price for well-defined projects, time-and-materials for evolving requirements, and retainer models for ongoing partnerships. We provide transparent quotes with no hidden costs.",
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes, we work with clients globally. Our team operates across multiple time zones and we use modern collaboration tools to ensure seamless communication regardless of location. We've successfully delivered projects for clients in North America, Europe, Asia, and the Middle East.",
  },
]

export default function FAQ() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#02040a]" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Common Questions
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Frequently <span className="gradient-text">Asked</span>
          </h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div
                className={`rounded-xl glass border transition-all duration-300 ${
                  openIndex === i ? "border-[#00f0ff]/30 bg-[#00f0ff]/5" : "border-white/5 hover:border-white/10"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                      openIndex === i ? "bg-[#00f0ff]/20" : "bg-white/5"
                    }`}>
                      <HelpCircle className={`w-4 h-4 transition-colors ${
                        openIndex === i ? "text-[#00f0ff]" : "text-white/40"
                      }`} />
                    </div>
                    <span className="font-clash font-semibold text-white">{faq.question}</span>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-5 h-5 text-white/40" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-[72px]">
                        <p className="text-white/60 text-sm leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
