"use client"

import { useEffect, useState } from "react"

export function Footer() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const footer = document.getElementById("footer")
    if (footer) {
      observer.observe(footer)
    }

    return () => {
      if (footer) {
        observer.unobserve(footer)
      }
    }
  }, [])

  return (
    <footer id="footer" className="py-20 px-6 bg-background">
      <div className="container mx-auto">
        <div className="flex items-center justify-center mb-8 overflow-hidden">
          <h2
            className={`font-serif text-[12rem] md:text-[20rem] lg:text-[28rem] leading-none text-primary/20 transition-all duration-1000 ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
          >
            EE
          </h2>
        </div>
        <p
          className={`text-center text-xs uppercase tracking-wider text-muted-foreground transition-all duration-1000 delay-300 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
        >
          Where all your event dreams come true.
        </p>
      </div>
    </footer>
  )
}
