"use client"

import { useEffect, useState, useRef } from "react"

const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*"

interface TextScrambleProps {
  text: string
  className?: string
  delay?: number
}

export default function TextScramble({ text, className = "", delay = 0 }: TextScrambleProps) {
  const [displayText, setDisplayText] = useState(text)
  const [hasAnimated, setHasAnimated] = useState(false)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasAnimated) return
      setHasAnimated(true)

      let iteration = 0
      const totalIterations = text.length * 3

      intervalRef.current = setInterval(() => {
        setDisplayText(
          text
            .split("")
            .map((char, index) => {
              if (char === " ") return " "
              if (index < iteration / 3) return text[index]
              return chars[Math.floor(Math.random() * chars.length)]
            })
            .join("")
        )

        iteration += 1
        if (iteration >= totalIterations) {
          if (intervalRef.current) clearInterval(intervalRef.current)
          setDisplayText(text)
        }
      }, 30)
    }, delay)

    return () => {
      clearTimeout(timer)
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [text, delay, hasAnimated])

  return <span className={className}>{displayText}</span>
}
