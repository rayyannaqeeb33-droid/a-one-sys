"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Github, Linkedin, Twitter } from "lucide-react"

const team = [
  {
    name: "Rayyan Naqeeb",
    role: "Founder & CEO",
    description: "Visionary leader driving innovation and strategic growth.",
    gradient: "from-[#00f0ff] to-[#0099ff]",
  },
  {
    name: "Salik Farooq",
    role: "Co-Founder & CTO",
    description: "Technical architect building scalable systems and AI solutions.",
    gradient: "from-[#00d4ff] to-[#00f0ff]",
  },
  {
    name: "Huzaib Sajad Khan",
    role: "Lead Developer",
    description: "Full-stack engineer specializing in modern web technologies.",
    gradient: "from-[#0099ff] to-[#00d4ff]",
  },
  {
    name: "Basit Showkat",
    role: "Senior Developer",
    description: "Backend specialist focused on performance and reliability.",
    gradient: "from-[#00f0ff] to-[#00d4ff]",
  },
]

export default function Team() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <section id="team" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#02040a] via-[#0a0e1a] to-[#02040a]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            The Minds Behind
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Our <span className="gradient-text">Team</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl glass border border-white/5 hover:border-[#00f0ff]/30 transition-all duration-500 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-white/5 border-2 border-[#00f0ff]/20 flex items-center justify-center mb-6 group-hover:border-[#00f0ff]/50 transition-colors">
                    <span className="text-3xl font-clash font-bold gradient-text">
                      {member.name.split(" ").map(n => n[0]).join("")}
                    </span>
                  </div>

                  <h3 className="text-xl font-clash font-semibold mb-1">{member.name}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${member.gradient} text-white mb-4`}>
                    {member.role}
                  </span>
                  <p className="text-white/50 text-sm mb-6">{member.description}</p>

                  <div className="flex gap-3">
                    {[Github, Linkedin, Twitter].map((Icon, j) => (
                      <motion.a
                        key={j}
                        href="#"
                        className="w-9 h-9 rounded-full glass flex items-center justify-center text-white/50 hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
