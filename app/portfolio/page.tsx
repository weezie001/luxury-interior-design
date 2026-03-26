"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { cn } from "@/lib/utils"

const categories = ["All", "Residential", "Commercial", "Hospitality"]

const projects = [
  {
    id: "azure-penthouse",
    title: "The Azure Penthouse",
    category: "Residential",
    location: "Ikoyi, Lagos",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
    description: "A stunning penthouse transformation featuring panoramic city views and bespoke Italian furnishings.",
  },
  {
    id: "meridian-suite",
    title: "Meridian Hotel Suite",
    category: "Hospitality",
    location: "Abuja",
    year: "2024",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
    description: "Luxury suite design for a five-star hotel, blending African heritage with contemporary elegance.",
  },
  {
    id: "luxe-office",
    title: "Luxe Executive Office",
    category: "Commercial",
    location: "Port Harcourt",
    year: "2023",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    description: "A sophisticated corporate headquarters designed to inspire productivity and reflect brand prestige.",
  },
  {
    id: "serenity-villa",
    title: "Serenity Villa",
    category: "Residential",
    location: "Banana Island, Lagos",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
    description: "A waterfront villa featuring natural materials, serene color palettes, and indoor-outdoor living.",
  },
  {
    id: "coastal-retreat",
    title: "Coastal Retreat",
    category: "Residential",
    location: "Lekki, Lagos",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    description: "Beach-inspired living space with organic textures and a calming oceanic color palette.",
  },
  {
    id: "modern-loft",
    title: "Modern Loft",
    category: "Residential",
    location: "Victoria Island, Lagos",
    year: "2022",
    image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1200&auto=format&fit=crop",
    description: "Industrial-chic loft conversion with exposed elements and curated contemporary art.",
  },
  {
    id: "heritage-boutique",
    title: "Heritage Boutique Hotel",
    category: "Hospitality",
    location: "Calabar",
    year: "2022",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
    description: "A boutique hotel celebrating local heritage through traditional crafts and modern luxury.",
  },
  {
    id: "tech-hub",
    title: "Innovation Tech Hub",
    category: "Commercial",
    location: "Yaba, Lagos",
    year: "2022",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
    description: "Dynamic co-working space designed to foster creativity and collaboration in the tech ecosystem.",
  },
]

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-6">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Work</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-6">
            Portfolio
          </h1>
          <p className="text-foreground/60 max-w-xl leading-relaxed">
            Each project tells a unique story of transformation. Explore our curated collection
            of residential, commercial, and hospitality designs.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "px-6 py-2 text-sm tracking-wider uppercase transition-all duration-300 border",
                  activeCategory === category
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground/60 border-border hover:border-foreground hover:text-foreground"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-24 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <Link
                key={project.id}
                href={`/portfolio/${project.id}`}
                className="group block"
              >
                <div className="relative aspect-[16/10] overflow-hidden mb-6 shadow-refined rounded-lg depth-card hover:shadow-elevated">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-500" />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-gold mb-2">
                      {project.category}
                    </p>
                    <h3 className="font-serif text-2xl text-foreground group-hover:text-gold transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-foreground/60 text-sm mt-2">{project.location}</p>
                  </div>
                  <span className="text-foreground/40 text-sm">{project.year}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
