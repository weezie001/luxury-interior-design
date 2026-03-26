"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY
        const heroHeight = heroRef.current.offsetHeight
        const progress = Math.min(scrollY / heroHeight, 1)
        setScrollProgress(progress)
        
        const parallaxElement = heroRef.current.querySelector(".parallax-bg") as HTMLElement
        if (parallaxElement) {
          parallaxElement.style.transform = `translateY(${scrollY * 0.3}px) scale(${1 + progress * 0.1})`
        }
        
        const contentElement = heroRef.current.querySelector(".hero-content") as HTMLElement
        if (contentElement) {
          contentElement.style.transform = `translateY(${scrollY * 0.15}px)`
          contentElement.style.opacity = `${1 - progress * 0.8}`
        }
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay and 15% Blur */}
      <div className="parallax-bg absolute inset-0 w-full h-[120%] -top-[10%] transition-transform duration-100 ease-out">
        <div
          className="absolute inset-0 bg-cover bg-center blur-[1.5px]"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2874&auto=format&fit=crop')`,
            filter: `blur(${1.5 + scrollProgress * 3}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/30 to-background" />
      </div>

      {/* Content with Dynamic Scroll */}
      <div className="hero-content relative z-10 container mx-auto px-6 text-center transition-all duration-100 ease-out">
        <div className="animate-fade-in-up">
          <p className="text-sm md:text-base tracking-[0.3em] uppercase text-foreground/70 mb-6">
            Luxury Interior Design
          </p>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-white text-balance cursor-pointer transition-all duration-300 hover:scale-105 hover:drop-shadow-lg group">
            Designing Spaces
            <br />
            <span className="italic font-extrabold bg-gradient-to-r from-white via-white to-white bg-clip-text text-transparent group-hover:from-[#D6C3A3] group-hover:to-white transition-all duration-300">That Define You</span>
          </h1>
          <p className="text-base md:text-lg text-foreground/70 max-w-xl mx-auto mb-10 leading-relaxed">
            Transform your living spaces into extraordinary environments that reflect your
            unique style and elevate your everyday life.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-8 py-6 text-sm tracking-wider min-w-[200px]"
            >
              <Link href="#booking">Book Consultation</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-foreground text-foreground hover:bg-foreground hover:text-background rounded-none px-8 py-6 text-sm tracking-wider min-w-[200px] transition-all duration-300"
            >
              <Link href="#portfolio">View Portfolio</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10">
        <Link
          href="#portfolio"
          className="flex flex-col items-center gap-2 text-foreground/60 hover:text-foreground transition-colors group"
        >
          <span className="text-xs tracking-widest uppercase">Explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </Link>
      </div>
    </section>
  )
}
