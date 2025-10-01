"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"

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
  },
  {
    id: 5,
    src: "/anniversary-celebration.jpg",
    alt: "Anniversary celebration",
    title: "Golden Anniversary",
    description: "A romantic anniversary celebration with classic elegance and personal touches.",
    category: "Celebrations"
  }
]

const categories = ["All", "Weddings", "Corporate", "Celebrations"]

export function WorkGallery() {
  const [selectedImage, setSelectedImage] = useState<typeof workImages[0] | null>(null)
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredImages = selectedCategory === "All"
    ? workImages
    : workImages.filter(img => img.category === selectedCategory)

  const openModal = (image: typeof workImages[0]) => {
    setSelectedImage(image)
  }

  const closeModal = () => {
    setSelectedImage(null)
  }

  const navigateImage = (direction: 'prev' | 'next') => {
    if (!selectedImage) return

    const currentIndex = filteredImages.findIndex(img => img.id === selectedImage.id)
    let newIndex

    if (direction === 'prev') {
      newIndex = currentIndex > 0 ? currentIndex - 1 : filteredImages.length - 1
    } else {
      newIndex = currentIndex < filteredImages.length - 1 ? currentIndex + 1 : 0
    }

    setSelectedImage(filteredImages[newIndex])
  }

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl text-center leading-tight text-balance mb-8">
              Our Work
            </h1>
            <p className="text-center text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover the magic we've created for our clients through our portfolio of unforgettable events.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full border transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-foreground text-background"
                    : "border-foreground hover:bg-foreground hover:text-background"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredImages.map((image) => (
              <div
                key={image.id}
                className="group cursor-pointer"
                onClick={() => openModal(image)}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-4">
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
                <div className="text-center">
                  <h3 className="text-lg font-medium mb-2">{image.title}</h3>
                  <p className="text-sm text-muted-foreground">{image.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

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
            {filteredImages.length > 1 && (
              <>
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
              </>
            )}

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
    </>
  )
}
