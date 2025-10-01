"use client"

import { useState } from "react"
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react"

const workImages = [
  {
    id: 1,
    src: "/elegant-event-setup-with-beautiful-table-decoratio.jpg",
    alt: "Elegant event setup with beautiful table decoration",
    title: "Elegant Wedding Reception",
    description: "A sophisticated wedding reception featuring custom table settings and floral arrangements.",
    category: "Weddings"
  },
  {
    id: 2,
    src: "/wedding-ceremony-setup.jpg",
    alt: "Wedding ceremony setup",
    title: "Garden Wedding Ceremony",
    description: "An intimate outdoor wedding ceremony with natural floral decorations and rustic charm.",
    category: "Weddings"
  },
  {
    id: 3,
    src: "/corporate-event.jpg",
    alt: "Corporate event setup",
    title: "Corporate Gala",
    description: "A professional corporate event with modern lighting and elegant presentation setup.",
    category: "Corporate"
  },
  {
    id: 4,
    src: "/birthday-party.jpg",
    alt: "Birthday party celebration",
    title: "Milestone Birthday Celebration",
    description: "A vibrant birthday party with custom decorations and themed entertainment.",
    category: "Celebrations"
  }
]

export function FeatureSection() {
  const [selectedImage, setSelectedImage] = useState<typeof workImages[0] | null>(null)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const openModal = (image: typeof workImages[0]) => {
    setSelectedImage(image)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction: 'prev' | 'next') => {
    if (!selectedImage) return
    
    const currentIndex = workImages.findIndex(img => img.id === selectedImage.id)
    let newIndex
    
    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : workImages.length - 1
    } else {
      newIndex = currentIndex < workImages.length - 1 ? currentIndex + 1 : 0
    }
    
    setSelectedImage(workImages[newIndex])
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
            {workImages.map((image) => (
              <div
                key={image.id}
                className="group cursor-pointer"
                onClick={() => openModal(image)}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="bg-white/90 backdrop-blur-sm rounded-full p-3">
                        <ChevronRight className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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

      {/* Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors duration-300"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Navigation Buttons */}
            <button
              onClick={() => navigateImage('prev')}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors duration-300"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => navigateImage('next')}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white/20 backdrop-blur-sm rounded-full p-2 hover:bg-white/30 transition-colors duration-300"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </button>

            {/* Image */}
            <div className="relative">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
              />
              
              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                <h3 className="text-2xl font-medium text-white mb-2">{selectedImage.title}</h3>
                <p className="text-white/80 mb-2">{selectedImage.category}</p>
                <p className="text-white/70">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
