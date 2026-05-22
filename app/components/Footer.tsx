"use client"

import { motion } from "framer-motion"
import { Github, Twitter, Linkedin, Instagram, ArrowUpRight } from "lucide-react"

const footerLinks = {
  Company: ["About", "Team", "Careers", "Blog"],
  Services: ["Web Development", "Mobile Apps", "AI Solutions", "Cloud Services"],
  Resources: ["Documentation", "Case Studies", "Support", "Status"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
}

const socialLinks = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
]

export default function Footer() {
  return (
    <footer className="relative py-20 px-6 border-t border-white/5">
      <div className="absolute inset-0 bg-[#02040a]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          <div className="lg:col-span-2">
            <a href="#hero" className="text-3xl font-clash font-bold gradient-text mb-4 block">
              A-ONE
            </a>
            <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-xs">
              Building the next generation of digital experiences through innovation, design, and technology.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-white/50 hover:text-[#00f0ff] hover:border-[#00f0ff]/30 transition-all"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-white/50 hover:text-[#00f0ff] transition-colors flex items-center gap-1 group"
                    >
                      {link}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/30">
            © 2024 A-ONE Systems & Technologies. All rights reserved.
          </p>
          <p className="text-sm text-white/30 font-mono">
            Designed & Built with <span className="text-[#00f0ff]">♥</span> in San Francisco
          </p>
        </div>
      </div>
    </footer>
  )
}
