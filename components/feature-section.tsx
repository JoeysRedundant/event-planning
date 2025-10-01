"use client"

import { ArrowRight } from "lucide-react"

export function FeatureSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="portfolio" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Left CTA */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <p className="text-sm uppercase tracking-wider mb-4 transition-all duration-300 hover:text-primary">
              Discover Our
            </p>
            <p className="text-sm uppercase tracking-wider mb-6 transition-all duration-300 hover:text-primary">
              Signature Approach
            </p>
            <button
              onClick={() => scrollToSection("services")}
              className="w-12 h-12 rounded-full border-2 border-foreground flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110 group"
            >
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Center Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="/elegant-event-setup-with-beautiful-table-decoratio.jpg"
                alt="Elegant event setup"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="/wedding-ceremony-setup.jpg"
                alt="Wedding ceremony setup"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="/corporate-event.jpg"
                alt="Corporate event"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
              <img
                src="/birthday-party.jpg"
                alt="Birthday party"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
            </div>
          </div>

          {/* Right CTA */}
          <div className="flex flex-col items-center text-center lg:items-end lg:text-right">
            <p className="text-sm uppercase tracking-wider mb-4 transition-all duration-300 hover:text-primary">
              Explore Our
            </p>
            <p className="text-sm uppercase tracking-wider mb-6 transition-all duration-300 hover:text-primary">
              Curated Services
            </p>
            <button
              onClick={() => scrollToSection("services")}
              className="w-12 h-12 rounded-full border-2 border-foreground flex items-center justify-center hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-110 group"
            >
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
