"use client"

import { useState } from "react"
import { Menu, X, ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  const scrollToSection = (id: string) => {
    // If we're not on the home page, navigate to home first
    if (pathname !== '/') {
      router.push(`/#${id}`)
      return
    }
    
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
      setIsMenuOpen(false)
    }
  }

  const goToHome = () => {
    router.push('/')
    setIsMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={goToHome}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity duration-300"
          >
            <div className="w-6 h-6 bg-foreground transition-transform duration-300 hover:scale-110" />
            <span className="font-sans text-sm font-medium tracking-wide uppercase">Elegant Events</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm hover:text-primary transition-colors duration-300"
            >
              Our Services
            </button>
            <Link
              href="/work"
              className="text-sm hover:text-primary transition-colors duration-300"
            >
              Our Work
            </Link>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-sm hover:text-primary transition-colors duration-300"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm hover:text-primary transition-colors duration-300"
            >
              Contact
            </button>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-6">
            <button className="relative hidden md:block transition-transform duration-300 hover:scale-110">
              <ShoppingCart className="w-5 h-5" />
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-foreground text-background text-xs rounded-full flex items-center justify-center transition-all duration-300">
                0
              </span>
            </button>
            <Button
              variant="ghost"
              className="hidden md:inline-flex text-sm transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
              onClick={() => scrollToSection("contact")}
            >
              Book a consultation
            </Button>
            <button
              className="md:hidden transition-transform duration-300 hover:scale-110"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="pt-4 pb-2 flex flex-col gap-4">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm hover:text-primary transition-colors duration-300 text-left"
            >
              Our Services
            </button>
            <Link
              href="/work"
              className="text-sm hover:text-primary transition-colors duration-300 text-left"
              onClick={() => setIsMenuOpen(false)}
            >
              Our Work
            </Link>
            <button
              onClick={() => scrollToSection("portfolio")}
              className="text-sm hover:text-primary transition-colors duration-300 text-left"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm hover:text-primary transition-colors duration-300 text-left"
            >
              Contact
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-sm font-medium text-left">
              Book a consultation
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}
