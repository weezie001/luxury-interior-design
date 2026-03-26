"use client"

import { useEffect, useRef } from "react"

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "200+", label: "Projects Completed" },
  { value: "50+", label: "Design Awards" },
  { value: "98%", label: "Client Satisfaction" },
]

export function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in")
          }
        })
      },
      { threshold: 0.1 }
    )

    const elements = sectionRef.current?.querySelectorAll(".fade-item")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 md:py-32 bg-card">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Column */}
          <div className="fade-item opacity-0 transition-opacity duration-1000">
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2832&auto=format&fit=crop"
                  alt="Elegant interior design showcase"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-gold/30 hidden md:block" />
            </div>
          </div>

          {/* Content Column */}
          <div className="fade-item opacity-0 transition-opacity duration-1000 delay-300">
            <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Story</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light mb-8 text-foreground leading-tight">
              Crafting Timeless
              <br />
              <span className="italic">Elegance Since 2009</span>
            </h2>
            <div className="space-y-6 text-foreground/70 leading-relaxed">
              <p>
                At Lumière Interiors, we believe that exceptional design transcends mere
                aesthetics. It&apos;s about creating environments that nurture the soul,
                inspire creativity, and reflect the unique essence of those who inhabit them.
              </p>
              <p>
                Our team of award-winning designers combines classical elegance with
                contemporary innovation, delivering bespoke interior solutions that stand the
                test of time. From intimate residential spaces to grand commercial projects,
                we approach each endeavor with the same dedication to excellence.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-border">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left shadow-subtle p-4 rounded-lg bg-background/30">
                  <p className="font-serif text-3xl md:text-4xl font-light text-foreground mb-1">
                    {stat.value}
                  </p>
                  <p className="text-xs tracking-wider uppercase text-foreground/60">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
