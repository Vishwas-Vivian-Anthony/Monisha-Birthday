"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, Heart } from "lucide-react"

interface GalleryPhoto {
  id: number
  src: string
  caption: string
}

const galleryPhotos: GalleryPhoto[] = [
  { id: 1, src: "/images/gallery/1000000667.JPG", caption: "A lovely gallery memory" },
  { id: 2, src: "/images/gallery/1000013547.JPG", caption: "A beautiful moment together" },
  { id: 3, src: "/images/gallery/1000033770.JPG", caption: "A memory worth keeping" },
  { id: 4, src: "/images/gallery/1000042307.JPG", caption: "A joyful snapshot" },
  { id: 5, src: "/images/gallery/1000042679.JPG", caption: "A sweet captured moment" },
  { id: 6, src: "/images/gallery/1000046273.JPG", caption: "A picture full of warmth" },
  { id: 7, src: "/images/gallery/1000063277.JPG", caption: "A happy memory" },
  { id: 8, src: "/images/gallery/1000063501.JPG", caption: "A perfect moment to remember" },
]

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null)
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set())
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"))
          if (entry.isIntersecting) {
            setVisibleItems((prev) => new Set([...prev, index]))
          }
        })
      },
      { threshold: 0.2, rootMargin: "50px" }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const handlePrev = () => {
    if (!selectedPhoto) return
    const currentIndex = galleryPhotos.findIndex((p) => p.id === selectedPhoto.id)
    const prevIndex = currentIndex === 0 ? galleryPhotos.length - 1 : currentIndex - 1
    setSelectedPhoto(galleryPhotos[prevIndex])
  }

  const handleNext = () => {
    if (!selectedPhoto) return
    const currentIndex = galleryPhotos.findIndex((p) => p.id === selectedPhoto.id)
    const nextIndex = currentIndex === galleryPhotos.length - 1 ? 0 : currentIndex + 1
    setSelectedPhoto(galleryPhotos[nextIndex])
  }

  return (
    <section className="relative py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 
            className="text-4xl md:text-6xl font-bold text-foreground mb-4"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Our Memories
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Every picture tells a story of our beautiful friendship
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryPhotos.map((photo, index) => (
            <div
              key={photo.id}
              ref={(el) => { itemRefs.current[index] = el }}
              data-index={index}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer transition-all duration-700 ${
                index % 5 === 0 ? "row-span-2" : ""
              } ${
                visibleItems.has(index)
                  ? "opacity-100 translate-y-0 scale-100"
                  : "opacity-0 translate-y-8 scale-95"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedPhoto(photo)}
            >
              {/* Placeholder with gradient */}
              <div className={`relative w-full ${index % 5 === 0 ? "h-80 md:h-[500px]" : "h-48 md:h-64"} bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20`}>
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    setFailedImages((prev) => new Set(prev).add(photo.src))
                  }}
                />
                {failedImages.has(photo.src) && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-4">
                      <Heart className="w-8 h-8 mx-auto mb-2 text-primary/50" />
                      <span className="text-sm text-muted-foreground">Photo unavailable</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-foreground font-medium">{photo.caption}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Heart className="w-4 h-4 text-primary fill-primary" />
                    <span className="text-sm text-muted-foreground">Click to view</span>
                  </div>
                </div>
              </div>

              {/* Decorative border on hover */}
              <div className="absolute inset-0 border-2 border-primary/0 group-hover:border-primary/50 rounded-2xl transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-md">
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-6 right-6 p-2 rounded-full bg-card hover:bg-muted transition-colors"
          >
            <X className="w-6 h-6 text-foreground" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-4 md:left-8 p-3 rounded-full bg-card hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 md:right-8 p-3 rounded-full bg-card hover:bg-muted transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>

          <div className="max-w-4xl w-full mx-4 text-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                fill
                className="object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  setFailedImages((prev) => new Set(prev).add(selectedPhoto.src))
                }}
              />
              {failedImages.has(selectedPhoto.src) && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <Heart className="w-16 h-16 mx-auto mb-4 text-primary/50" />
                    <span className="text-xl text-muted-foreground">Photo unavailable</span>
                    <p className="text-sm text-muted-foreground mt-2">This photo could not be loaded.</p>
                  </div>
                </div>
              )}
            </div>
            <p className="mt-6 text-xl text-foreground font-medium">{selectedPhoto.caption}</p>
          </div>
        </div>
      )}
    </section>
  )
}
