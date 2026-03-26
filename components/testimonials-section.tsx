"use client"

import { useState, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Quote } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const testimonials = [
  {
    id: 1,
    quote:
      "Lumière transformed our home into a sanctuary of elegance. Every detail reflects their impeccable taste and understanding of our vision. The result exceeded our wildest expectations.",
    author: "Adaeze Okonkwo",
    role: "Private Residence, Lagos",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 2,
    quote:
      "Working with the Lumière team was an absolute pleasure. Their attention to detail and commitment to excellence is unmatched. Our boutique hotel now stands as a testament to luxury design.",
    author: "Emmanuel Adeyemi",
    role: "The Meridian Hotel, Abuja",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: 3,
    quote:
      "The team&apos;s ability to blend contemporary aesthetics with timeless elegance is remarkable. They created a space that truly represents our brand&apos;s identity and values.",
    author: "Chioma Nwosu",
    role: "Luxe Corporate Office, Port Harcourt",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
  },
]

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length)
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    const interval = setInterval(next, 8000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="py-24 md:py-32 bg-card overflow-hidden"
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Testimonials</p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground">
            Client Stories
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="w-full flex-shrink-0 px-4 md:px-8"
                >
                  <div className="text-center shadow-refined rounded-lg p-8 bg-background">
                    <Quote className="w-12 h-12 mx-auto mb-8 text-gold/40 drop-shadow-sm" strokeWidth={1} />
                    <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl font-light text-foreground leading-relaxed mb-10">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                    <div className="flex flex-col items-center">
                      <img
                        src={testimonial.image}
                        alt={testimonial.author}
                        className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-gold/30 shadow-elevated"
                      />
                      <p className="font-serif text-lg font-medium text-foreground">
                        {testimonial.author}
                      </p>
                      <p className="text-sm text-foreground/60 tracking-wide">
                        {testimonial.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-12">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="rounded-none border-foreground/20 hover:bg-foreground hover:text-background hover:border-foreground transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={cn(
                    "w-2 h-2 rounded-full transition-all duration-300",
                    current === index ? "bg-gold w-8" : "bg-foreground/20"
                  )}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="rounded-none border-foreground/20 hover:bg-foreground hover:text-background hover:border-foreground transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
