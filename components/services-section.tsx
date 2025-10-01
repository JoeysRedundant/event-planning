"use client"

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const services = [
  {
    title: "Our Services",
    items: [
      "Wedding Planning & Design",
      "Corporate Event Management",
      "Social Celebrations",
      "Destination Events",
      "Event Styling & Decor",
    ],
  },
  {
    title: "Meet the Team",
    description:
      "Our passionate team of event specialists brings decades of combined experience in creating extraordinary celebrations.",
  },
  {
    title: "Our Process",
    description:
      "From initial consultation to final execution, we guide you through every step with meticulous attention to detail.",
  },
  {
    title: "Portfolio",
    description:
      "Explore our collection of beautifully executed events that showcase our creativity and dedication to excellence.",
  },
  {
    title: "Testimonials",
    description: "Hear from our delighted clients about their unforgettable event experiences.",
  },
]

export function ServicesSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="services" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-3xl">
        <div className="space-y-4">
          {services.map((service, index) => (
            <div key={index} className="border-b border-border">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-6 flex items-center justify-between text-left hover:text-primary transition-colors duration-300"
              >
                <span className="text-lg font-medium">{service.title}</span>
                <div className="transition-transform duration-300">
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <Plus className="w-5 h-5 flex-shrink-0" />
                  )}
                </div>
              </button>
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                }`}
              >
                <div className="pb-6 text-muted-foreground leading-relaxed">
                  {service.items ? (
                    <ul className="space-y-2">
                      {service.items.map((item, i) => (
                        <li key={i} className="transition-transform duration-300 hover:translate-x-2">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>{service.description}</p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
