"use client"

import { useState } from "react"
import LoadingScreen from "./components/LoadingScreen"
import CustomCursor from "./components/CustomCursor"
import ScrollProgress from "./components/ScrollProgress"
import NoiseOverlay from "./components/NoiseOverlay"
import Navbar from "./components/Navbar"
import Hero from "./sections/Hero"
import About from "./sections/About"
import Services from "./sections/Services"
import Projects from "./sections/Projects"
import Showcase3D from "./sections/Showcase3D"
import Stats from "./sections/Stats"
import TechStack from "./sections/TechStack"
import Team from "./sections/Team"
import Testimonials from "./sections/Testimonials"
import CTABanner from "./sections/CTABanner"
import FAQ from "./sections/FAQ"
import Newsletter from "./sections/Newsletter"
import Contact from "./sections/Contact"
import Footer from "./components/Footer"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)

  return (
    <>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      <CustomCursor />
      <ScrollProgress />
      <NoiseOverlay />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Showcase3D />
        <Stats />
        <TechStack />
        <Team />
        <Testimonials />
        <CTABanner />
        <FAQ />
        <Newsletter />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
