import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ServicesSection } from "@/components/services-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { Footer } from "@/components/footer"
import { StickyCTA } from "@/components/sticky-cta"
import { WhatsAppButton } from "@/components/whatsapp-button"
import { ScrollRevealProvider } from "@/components/scroll-reveal-provider"

export default function Home() {
  return (
    <main className="min-h-screen">
      <ScrollRevealProvider />
      <Navigation />
      <HeroSection />
      
      {/* Portfolio section placeholder - links to /portfolio */}
      <section id="portfolio" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 scroll-reveal">
            <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Our Work</p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-6">
              Featured Projects
            </h2>
            <p className="text-foreground/60 max-w-2xl mx-auto">
              Explore our curated collection of completed projects, each telling a unique story of
              transformation and design excellence.
            </p>
          </div>

          {/* Project Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 scroll-scale">
            {[
              {
                title: "The Azure Penthouse",
                category: "Residential",
                image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Meridian Hotel Suite",
                category: "Hospitality",
                image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Luxe Executive Office",
                category: "Commercial",
                image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Serenity Villa",
                category: "Residential",
                image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Coastal Retreat",
                category: "Residential",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
              },
              {
                title: "Modern Loft",
                category: "Residential",
                image: "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?q=80&w=800&auto=format&fit=crop",
              },
            ].map((project, index) => (
              <a
                key={index}
                href="/portfolio"
                className="group relative aspect-[4/5] overflow-hidden cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-xs tracking-widest uppercase text-background/70 mb-1">
                    {project.category}
                  </p>
                  <h3 className="font-serif text-xl text-background">{project.title}</h3>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm tracking-wider uppercase text-foreground hover:text-gold transition-colors border-b border-foreground hover:border-gold pb-1"
            >
              View All Projects
            </a>
          </div>
        </div>
      </section>

      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="scroll-slide-left">
              <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">Get In Touch</p>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-8">
                Start Your
                <br />
                <span className="italic">Dream Space</span>
              </h2>
              <p className="text-foreground/60 leading-relaxed mb-10 max-w-md">
                Ready to transform your space? We&apos;d love to hear about your project. Reach out
                to schedule a consultation or simply to say hello.
              </p>

              <div className="space-y-6">
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Email
                  </p>
                  <a
                    href="mailto:hello@prodecor.com"
                    className="text-lg text-foreground hover:text-gold transition-colors"
                  >
                    hello@prodecor.com
                  </a>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Phone
                  </p>
                  <a
                    href="tel:+2341234567890"
                    className="text-lg text-foreground hover:text-gold transition-colors"
                  >
                    +234 123 456 7890
                  </a>
                </div>
                <div>
                  <p className="text-xs tracking-widest uppercase text-foreground/50 mb-1">
                    Studio
                  </p>
                  <p className="text-lg text-foreground">
                    15 Admiralty Way
                    <br />
                    Lekki Phase 1, Lagos
                  </p>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/2341234567890?text=Hello%20Pro%20Decor!%20I'm%20interested%20in%20your%20interior%20design%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mt-10 px-6 py-4 bg-[#25D366] text-white hover:bg-[#22c55e] transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
                <span className="font-medium">Chat on WhatsApp</span>
              </a>
            </div>

            {/* Contact Form */}
            <div className="bg-card p-8 md:p-12 scroll-slide-right">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs tracking-widest uppercase text-foreground/60 mb-2"
                    >
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs tracking-widest uppercase text-foreground/60 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs tracking-widest uppercase text-foreground/60 mb-2"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                    placeholder="+234 123 456 7890"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs tracking-widest uppercase text-foreground/60 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-foreground text-background py-4 text-sm tracking-wider uppercase hover:bg-foreground/90 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyCTA />
      <WhatsAppButton />
    </main>
  )
}
