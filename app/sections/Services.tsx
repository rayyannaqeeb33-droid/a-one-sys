"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { 
  Layers, 
  Cloud, 
  Bot, 
  LayoutDashboard, 
  Zap, 
  Smartphone, 
  Palette, 
  Database,
  Settings 
} from "lucide-react"

const services = [
  {
    icon: Layers,
    title: "Full Stack Development",
    description: "End-to-end web applications built with modern architectures and scalable infrastructure.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    icon: Cloud,
    title: "SaaS Platforms",
    description: "Cloud-native software solutions designed for multi-tenancy and global scale.",
    tags: ["AWS", "Vercel", "Docker"],
  },
  {
    icon: Bot,
    title: "AI Integrations",
    description: "Machine learning models and AI APIs seamlessly integrated into your products.",
    tags: ["OpenAI", "TensorFlow", "LLMs"],
  },
  {
    icon: LayoutDashboard,
    title: "Dashboard Systems",
    description: "Real-time data visualization and analytics dashboards for business intelligence.",
    tags: ["D3.js", "Charts", "WebSocket"],
  },
  {
    icon: Zap,
    title: "Automation Solutions",
    description: "Intelligent workflow automation that reduces manual work by up to 90%.",
    tags: ["Zapier", "n8n", "Custom"],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description: "Native and cross-platform mobile applications with premium user experiences.",
    tags: ["React Native", "Flutter", "iOS"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Human-centered design systems that combine aesthetics with functional excellence.",
    tags: ["Figma", "Motion", "3D"],
  },
  {
    icon: Database,
    title: "Management Software",
    description: "Enterprise resource planning and business management platforms.",
    tags: ["ERP", "CRM", "CMS"],
  },
  {
    icon: Settings,
    title: "Cloud Applications",
    description: "Serverless and containerized applications optimized for cloud environments.",
    tags: ["Kubernetes", "Lambda", "Edge"],
  },
]

export default function Services() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="services" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[#02040a]" />

      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#00f0ff]/5 rounded-full blur-[128px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-[128px]" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#00f0ff] text-sm font-mono tracking-widest uppercase mb-4 block">
            What We Do
          </span>
          <h2 className="text-4xl md:text-6xl font-clash font-bold mb-6">
            Our <span className="gradient-text">Services</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Comprehensive technology solutions tailored to transform your business
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30, rotateX: -10 }}
              animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative"
            >
              <div className="relative p-8 rounded-2xl glass border border-white/5 hover:border-[#00f0ff]/30 transition-all duration-500 h-full">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00f0ff]/5 via-transparent to-[#00d4ff]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#00f0ff]/20 to-[#00d4ff]/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <service.icon className="w-7 h-7 text-[#00f0ff]" />
                  </div>

                  <h3 className="text-xl font-clash font-semibold mb-3 group-hover:text-[#00f0ff] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs bg-white/5 text-white/60 border border-white/10"
                      >
                        {tag}
                      </span>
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
