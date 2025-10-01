"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    organization: "",
    role: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-4xl">
        {/* Contact Header */}
        <div className="mb-16">
          <p className="text-sm uppercase tracking-wider mb-8 transition-colors duration-300 hover:text-primary">
            Contact
          </p>
          <h2 className="font-serif text-4xl md:text-5xl mb-8 text-balance">Ask us anything.</h2>
          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            <div className="flex-1">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Are you a company or brand looking to creating services, or agencies looking to collaborate? Need a
                strategist, a coach or a facilitator? Let's connect.
              </p>
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg">
                Get in touch
              </Button>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="mb-16">
          <h3 className="font-serif text-3xl mb-4">Ready to experience our services?</h3>
          <p className="text-muted-foreground mb-8">Let's start planning</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2 transition-colors duration-300">
                  First Name
                </label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 focus:scale-105"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2 transition-colors duration-300">
                  Last Name
                </label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 focus:scale-105"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2 transition-colors duration-300">
                  Message
                </label>
                <input
                  type="text"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 focus:scale-105"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider mb-2 transition-colors duration-300">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 focus:scale-105"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2 transition-colors duration-300">
                  Organization
                </label>
                <input
                  type="text"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 focus:scale-105"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider mb-2 transition-colors duration-300">
                  Role
                </label>
                <input
                  type="text"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 focus:scale-105"
                />
              </div>
            </div>

            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Submit
              </Button>
            </div>
          </form>
        </div>

        {/* Newsletter */}
        <div className="border-t border-border pt-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div>
              <h3 className="font-serif text-2xl mb-2">Newsletter</h3>
              <div className="flex gap-4 mt-4">
                <input
                  type="email"
                  placeholder="Enter email"
                  className="bg-transparent border-b border-border py-2 focus:outline-none focus:border-primary transition-all duration-300 min-w-[250px] focus:scale-105"
                />
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all duration-300 hover:scale-105 hover:shadow-lg">
                  Submit
                </Button>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-2">
                Calendar
              </a>
              <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-2">
                FAQs
              </a>
              <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-2">
                Privacy
              </a>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-2">
                Instagram
              </a>
              <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-2">
                LinkedIn
              </a>
              <a href="#" className="hover:text-primary transition-all duration-300 hover:translate-x-2">
                Pinterest
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
