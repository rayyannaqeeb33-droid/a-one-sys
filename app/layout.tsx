import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "A-ONE SYSTEMS & TECHNOLOGIES | Future-Ready Software",
  description: "Building Smart Digital Systems & Modern Software Experiences. Full-stack development, AI solutions, automation systems, and cloud platforms.",
  keywords: "software development, AI, automation, full-stack, SaaS, cloud, dashboard, mobile apps",
  openGraph: {
    title: "A-ONE SYSTEMS & TECHNOLOGIES",
    description: "Building Smart Digital Systems & Modern Software Experiences",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
