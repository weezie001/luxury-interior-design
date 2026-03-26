import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: "azure-penthouse",
    title: "The Azure Penthouse",
    category: "Residential",
    location: "Ikoyi, Lagos",
    year: "2024",
    budget: "$150,000 - $200,000",
    duration: "6 months",
    heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2000&auto=format&fit=crop",
    description: "A stunning penthouse transformation featuring panoramic city views and bespoke Italian furnishings.",
    challenge: "The clients sought to transform a bare concrete shell into a sophisticated urban sanctuary that would showcase their art collection while maintaining comfortable livability for a family of four.",
    solution: "We created a seamless flow between living spaces using a neutral palette of warm creams and soft grays, punctuated by carefully positioned art niches and gallery lighting. Custom millwork in walnut provides both storage and display opportunities throughout.",
    testimonial: {
      quote: "Lumière understood our vision from day one. They created a home that feels both like a gallery and a warm family retreat.",
      author: "The Adewale Family",
    },
    gallery: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "meridian-suite",
    title: "Meridian Hotel Suite",
    category: "Hospitality",
    location: "Abuja",
    year: "2024",
    budget: "$80,000 - $120,000",
    duration: "4 months",
    heroImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2000&auto=format&fit=crop",
    description: "Luxury suite design for a five-star hotel, blending African heritage with contemporary elegance.",
    challenge: "Create a signature suite that would become the flagship room of a new luxury hotel chain, representing Nigerian hospitality while meeting international five-star standards.",
    solution: "We incorporated locally sourced materials including Aso-Oke textiles, hand-carved wooden panels, and bronze accents inspired by Benin artistry. These traditional elements were paired with contemporary furniture and smart room technology.",
    testimonial: {
      quote: "The suite has become our most requested room. Lumière captured the essence of Nigerian luxury.",
      author: "Meridian Hotels Management",
    },
    gallery: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "luxe-office",
    title: "Luxe Executive Office",
    category: "Commercial",
    location: "Port Harcourt",
    year: "2023",
    budget: "$200,000 - $300,000",
    duration: "8 months",
    heroImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
    description: "A sophisticated corporate headquarters designed to inspire productivity and reflect brand prestige.",
    challenge: "Transform a conventional office building into a world-class headquarters that would attract top talent and impress international clients while maintaining functionality for 200+ employees.",
    solution: "We designed an open-plan layout with acoustic solutions, private meeting pods, and a dramatic double-height reception featuring a living wall. The executive floor showcases premium materials including marble, brass, and custom lighting.",
    testimonial: {
      quote: "Our new headquarters has transformed how we work and how clients perceive us. It&apos;s a true competitive advantage.",
      author: "Luxe Industries CEO",
    },
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "serenity-villa",
    title: "Serenity Villa",
    category: "Residential",
    location: "Banana Island, Lagos",
    year: "2023",
    budget: "$250,000 - $350,000",
    duration: "10 months",
    heroImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2000&auto=format&fit=crop",
    description: "A waterfront villa featuring natural materials, serene color palettes, and indoor-outdoor living.",
    challenge: "Design a family home that maximizes the stunning lagoon views while providing privacy and a sanctuary from the busy city life.",
    solution: "Floor-to-ceiling windows frame the water views, while strategically placed courtyards bring nature inside. We used a palette of sea-inspired blues, natural stone, and reclaimed wood to create a tranquil atmosphere.",
    testimonial: {
      quote: "Coming home feels like arriving at a luxury resort. Lumière created our perfect escape.",
      author: "The Okonkwo Family",
    },
    gallery: [
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "coastal-retreat",
    title: "Coastal Retreat",
    category: "Residential",
    location: "Lekki, Lagos",
    year: "2023",
    budget: "$100,000 - $150,000",
    duration: "5 months",
    heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop",
    description: "Beach-inspired living space with organic textures and a calming oceanic color palette.",
    challenge: "Create a vacation home that captures the relaxed coastal lifestyle while being practical for weekend getaways and entertaining.",
    solution: "We embraced a casual luxury aesthetic with linen fabrics, rattan furniture, and whitewashed walls. The open-plan living area flows seamlessly to outdoor terraces perfect for sunset gatherings.",
    testimonial: {
      quote: "Every weekend feels like a holiday. The design perfectly captures the spirit of coastal living.",
      author: "Mr. & Mrs. Eze",
    },
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "modern-loft",
    title: "Modern Loft",
    category: "Residential",
    location: "Victoria Island, Lagos",
    year: "2022",
    budget: "$80,000 - $120,000",
    duration: "4 months",
    heroImage: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=2000&auto=format&fit=crop",
    description: "Industrial-chic loft conversion with exposed elements and curated contemporary art.",
    challenge: "Transform a raw warehouse space into a sophisticated bachelor pad that balances industrial edge with refined comfort.",
    solution: "We preserved original features like exposed brick and steel beams while introducing warmth through leather furnishings, Persian rugs, and a curated art collection. Smart home technology was seamlessly integrated throughout.",
    testimonial: {
      quote: "My home has become the ultimate bachelor pad. It&apos;s sophisticated, functional, and uniquely me.",
      author: "Mr. Babatunde",
    },
    gallery: [
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "heritage-boutique",
    title: "Heritage Boutique Hotel",
    category: "Hospitality",
    location: "Calabar",
    year: "2022",
    budget: "$300,000 - $400,000",
    duration: "12 months",
    heroImage: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2000&auto=format&fit=crop",
    description: "A boutique hotel celebrating local heritage through traditional crafts and modern luxury.",
    challenge: "Create a destination hotel that would attract cultural tourists while providing world-class amenities and showcasing the rich heritage of Cross River State.",
    solution: "Each of the 24 rooms tells a different story through locally commissioned artwork, traditional textiles, and artisanal furniture. The central courtyard features a living museum of regional craftsmanship.",
    testimonial: {
      quote: "Lumière created more than a hotel - they created a cultural experience that guests treasure.",
      author: "Heritage Hotels Group",
    },
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=1200&auto=format&fit=crop",
    ],
  },
  {
    id: "tech-hub",
    title: "Innovation Tech Hub",
    category: "Commercial",
    location: "Yaba, Lagos",
    year: "2022",
    budget: "$150,000 - $200,000",
    duration: "6 months",
    heroImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=2000&auto=format&fit=crop",
    description: "Dynamic co-working space designed to foster creativity and collaboration in the tech ecosystem.",
    challenge: "Design a flexible workspace for Nigeria&apos;s growing tech community that could accommodate startups of various sizes while fostering collaboration and innovation.",
    solution: "We created distinct zones for focused work, collaboration, and relaxation. Modular furniture allows for easy reconfiguration, while bold colors and inspirational graphics reflect the energy of the tech startup culture.",
    testimonial: {
      quote: "The space attracts the best talent and has become a hub for innovation. It&apos;s exactly what Lagos tech needed.",
      author: "Innovation Hub Founders",
    },
    gallery: [
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1200&auto=format&fit=crop",
    ],
  },
]

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const projectIndex = projects.findIndex((p) => p.id === id)
  const project = projects[projectIndex]

  if (!project) {
    notFound()
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null
  const nextProject = projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Image */}
      <section className="pt-24 md:pt-32">
        <div className="aspect-[21/9] w-full overflow-hidden">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Project Info */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-sm tracking-wider uppercase text-foreground/60 hover:text-foreground transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>

              <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">
                {project.category}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-6">
                {project.title}
              </h1>
              <p className="text-xl text-foreground/70 leading-relaxed mb-10">
                {project.description}
              </p>

              <div className="space-y-10">
                <div>
                  <h2 className="font-serif text-2xl text-foreground mb-4">The Challenge</h2>
                  <p className="text-foreground/60 leading-relaxed">{project.challenge}</p>
                </div>

                <div>
                  <h2 className="font-serif text-2xl text-foreground mb-4">Our Solution</h2>
                  <p className="text-foreground/60 leading-relaxed">{project.solution}</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:pl-8 lg:border-l border-border">
              <div className="space-y-8 sticky top-32">
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Location
                  </p>
                  <p className="text-foreground">{project.location}</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Year
                  </p>
                  <p className="text-foreground">{project.year}</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Budget Range
                  </p>
                  <p className="text-foreground">{project.budget}</p>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Duration
                  </p>
                  <p className="text-foreground">{project.duration}</p>
                </div>

                <div className="pt-8 border-t border-border">
                  <Button
                    asChild
                    className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-sm tracking-wider"
                  >
                    <Link href="/booking">Start Your Project</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-6">
          <h2 className="font-serif text-3xl text-foreground mb-10 text-center">
            Project Gallery
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {project.gallery.map((image, index) => (
              <div key={index} className="aspect-[4/3] overflow-hidden">
                <img
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <p className="text-sm tracking-[0.3em] uppercase text-gold mb-8">Client Feedback</p>
          <blockquote className="font-serif text-2xl md:text-3xl font-light text-foreground leading-relaxed mb-8">
            &ldquo;{project.testimonial.quote}&rdquo;
          </blockquote>
          <p className="text-foreground/60">&mdash; {project.testimonial.author}</p>
        </div>
      </section>

      {/* Navigation */}
      <section className="border-t border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2">
            {prevProject ? (
              <Link
                href={`/portfolio/${prevProject.id}`}
                className="group py-12 md:py-16 border-b md:border-b-0 md:border-r border-border"
              >
                <div className="flex items-center gap-4">
                  <ArrowLeft className="w-5 h-5 text-foreground/40 group-hover:text-gold transition-colors" />
                  <div>
                    <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                      Previous Project
                    </p>
                    <p className="font-serif text-xl text-foreground group-hover:text-gold transition-colors">
                      {prevProject.title}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div className="hidden md:block" />
            )}

            {nextProject ? (
              <Link
                href={`/portfolio/${nextProject.id}`}
                className="group py-12 md:py-16 md:text-right"
              >
                <div className="flex items-center justify-end gap-4">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                      Next Project
                    </p>
                    <p className="font-serif text-xl text-foreground group-hover:text-gold transition-colors">
                      {nextProject.title}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-foreground/40 group-hover:text-gold transition-colors" />
                </div>
              </Link>
            ) : (
              <div className="hidden md:block" />
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
