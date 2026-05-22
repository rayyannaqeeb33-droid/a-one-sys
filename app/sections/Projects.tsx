"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ExternalLink, Github, ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "Study Lounge OS",
    description: "An intelligent learning management system with AI-powered tutoring, real-time collaboration, and adaptive curriculum delivery.",
    tags: ["Next.js", "AI", "PostgreSQL", "WebRTC"],
    color: "#00f0ff",
    status: "Live",
  },
  {
    title: "Gym Management System",
    description: "Complete fitness center operations platform with member management, scheduling, billing, and performance analytics.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    color: "#00d4ff",
    status: "Live",
  },
  {
    title: "AI Dashboard Concepts",
    description: "Next-generation analytics dashboard featuring predictive modeling, natural language queries, and automated reporting.",
    tags: ["TypeScript", "D3.js", "OpenAI", "Tailwind"],
    color: "#0099ff",
    status: "Beta",
  },
  {
    title: "Automation Platforms",
    description: "Enterprise workflow automation suite connecting 200+ services with visual pipeline builders and AI decision engines.",
    tags: ["Python", "GraphQL", "Docker", "Redis"],
    color: "#00f0ff",
    status: "Live",
  },
]

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="projects" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#02040a]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00f0ff]/3 rounded-full blur-[200px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            Selected Work
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Our <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Premium software solutions built for real-world impact
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group relative"
            >
              <div className="relative rounded-2xl glass border border-white/5 hover:border-[#00f0ff]/20 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-[#00f0ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="relative p-8 md:p-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: project.color, boxShadow: `0 0 10px ${project.color}` }}
                      />
                      <span className="text-xs font-mono text-white/40 uppercase tracking-wider">
                        {project.status}
                      </span>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <motion.a
                        href="#"
                        className="w-8 h-8 rounded-full glass flex items-center justify-center text-white/60 hover:text-white"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Github className="w-4 h-4" />
                      </motion.a>
                      <motion.a
                        href="#"
                        className="w-8 h-8 rounded-full glass flex items-center justify-center text-white/60 hover:text-white"
                        whileHover={{ scale: 1.1 }}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </motion.a>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-clash font-bold mb-4 group-hover:text-[#00f0ff] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-8">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1.5 rounded-lg text-xs bg-white/5 text-white/60 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.a
                    href="#"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#00f0ff] group/link"
                    whileHover={{ x: 5 }}
                  >
                    View Live Demo
                    <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
