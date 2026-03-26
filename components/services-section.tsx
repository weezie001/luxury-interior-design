"use client"

import { useEffect, useRef } from "react"
import { Compass, Home, Palette, Sparkles } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "Interior Design",
    description:
      "Complete transformation of residential and commercial spaces with bespoke design solutions tailored to your lifestyle and preferences.",
  },
  {
    icon: Compass,
    title: "Space Planning",
    description:
      "Strategic layout optimization to maximize functionality and flow, ensuring every square meter serves a purpose.",
  },
  {
    icon: Palette,
    title: "Luxury Styling",
    description:
      "Curated selection of premium furnishings, art, and accessories that bring personality and sophistication to your space.",
  },
  {
    icon: Sparkles,
    title: "Consultation Packages",
    description:
      "Expert guidance and design direction for those who prefer a hands-on approach with professional oversight.",
  },
]

export function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".service-item")
            items.forEach((item, index) => {
              setTimeout(() => {
                item.classList.add("animate-fade-in-up")
              }, index * 150)
            })
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">What We Offer</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground">
            Our Services
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="service-item opacity-0 group p-8 bg-card hover:bg-card/80 transition-all duration-500 border border-border/50 hover:border-gold/30 depth-card shadow-refined hover:shadow-elevated rounded-lg"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-6 text-gold">
                  <Icon className="w-8 h-8" strokeWidth={1} />
                </div>
                <h3 className="font-serif text-xl font-medium mb-4 text-foreground">
                  {service.title}
                </h3>
                <p className="text-foreground/60 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
