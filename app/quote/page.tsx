"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check, ArrowRight } from "lucide-react"

const propertyTypes = [
  { id: "apartment", label: "Apartment", basePrice: 15000 },
  { id: "house", label: "House", basePrice: 25000 },
  { id: "penthouse", label: "Penthouse", basePrice: 40000 },
  { id: "villa", label: "Villa", basePrice: 60000 },
  { id: "office", label: "Office", basePrice: 35000 },
  { id: "hotel", label: "Hotel/Hospitality", basePrice: 80000 },
]

const budgetRanges = [
  { id: "starter", label: "$20,000 - $50,000", multiplier: 0.8, min: 20000, max: 50000 },
  { id: "mid", label: "$50,000 - $100,000", multiplier: 1.0, min: 50000, max: 100000 },
  { id: "premium", label: "$100,000 - $200,000", multiplier: 1.3, min: 100000, max: 200000 },
  { id: "luxury", label: "$200,000+", multiplier: 1.8, min: 200000, max: 500000 },
]

const locations = [
  { id: "lagos", label: "Lagos", multiplier: 1.2 },
  { id: "abuja", label: "Abuja", multiplier: 1.1 },
  { id: "port-harcourt", label: "Port Harcourt", multiplier: 1.0 },
  { id: "other", label: "Other Location", multiplier: 0.95 },
]

const styles = [
  { id: "minimalist", label: "Minimalist Modern", multiplier: 0.9 },
  { id: "contemporary", label: "Contemporary", multiplier: 1.0 },
  { id: "classic", label: "Classic Elegance", multiplier: 1.1 },
  { id: "eclectic", label: "Eclectic Mix", multiplier: 1.05 },
  { id: "african", label: "African Contemporary", multiplier: 1.15 },
]

const additionalServices = [
  { id: "furniture", label: "Furniture Procurement", price: 5000 },
  { id: "art", label: "Art Curation", price: 3000 },
  { id: "lighting", label: "Lighting Design", price: 4000 },
  { id: "smart-home", label: "Smart Home Integration", price: 8000 },
  { id: "landscaping", label: "Outdoor/Landscaping", price: 10000 },
]

export default function QuotePage() {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    propertyType: "",
    budget: "",
    location: "",
    style: "",
    services: [] as string[],
    name: "",
    email: "",
    phone: "",
    details: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const estimate = useMemo(() => {
    const property = propertyTypes.find((p) => p.id === formData.propertyType)
    const budget = budgetRanges.find((b) => b.id === formData.budget)
    const location = locations.find((l) => l.id === formData.location)
    const style = styles.find((s) => s.id === formData.style)

    if (!property || !budget || !location || !style) return null

    const baseEstimate = property.basePrice * budget.multiplier * location.multiplier * style.multiplier
    const servicesTotal = formData.services.reduce((sum, serviceId) => {
      const service = additionalServices.find((s) => s.id === serviceId)
      return sum + (service?.price || 0)
    }, 0)

    const total = baseEstimate + servicesTotal
    const min = Math.round(total * 0.85)
    const max = Math.round(total * 1.15)

    return { min, max, servicesTotal }
  }, [formData])

  const toggleService = (serviceId: string) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(serviceId)
        ? prev.services.filter((s) => s !== serviceId)
        : [...prev.services, serviceId],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitted(true)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.propertyType !== ""
      case 2:
        return formData.budget !== ""
      case 3:
        return formData.location !== ""
      case 4:
        return formData.style !== ""
      case 5:
        return true // Services are optional
      case 6:
        return formData.name && formData.email && formData.phone
      default:
        return false
    }
  }

  if (isSubmitted) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <section className="pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="container mx-auto px-6 max-w-2xl text-center">
            <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center mx-auto mb-8">
              <Check className="w-10 h-10 text-gold" />
            </div>
            <h1 className="font-serif text-3xl md:text-4xl font-light text-foreground mb-4">
              Quote Request Received
            </h1>
            <p className="text-foreground/60 mb-8">
              Thank you for your interest in Lumière Interiors. Our team will review your
              requirements and send you a detailed proposal within 24-48 hours.
            </p>
            {estimate && (
              <div className="bg-card p-8 mb-8">
                <p className="text-sm tracking-widest uppercase text-foreground/50 mb-2">
                  Your Estimated Range
                </p>
                <p className="font-serif text-3xl text-foreground">
                  ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                </p>
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-8 py-6"
              >
                <Link href="/booking">Book Consultation</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-foreground text-foreground hover:bg-foreground hover:text-background rounded-none px-8 py-6"
              >
                <Link href="/">Return Home</Link>
              </Button>
            </div>
          </div>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <p className="text-sm tracking-[0.3em] uppercase text-gold mb-4">
                Get Started
              </p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-4">
                Instant Quote Estimator
              </h1>
              <p className="text-foreground/60 max-w-xl mx-auto">
                Answer a few questions about your project and receive an estimated budget range
                instantly.
              </p>
            </div>

            {/* Progress */}
            <div className="flex items-center justify-center gap-2 mb-12">
              {[1, 2, 3, 4, 5, 6].map((s) => (
                <div
                  key={s}
                  className={cn(
                    "h-1 w-8 md:w-12 transition-all duration-300",
                    s <= step ? "bg-gold" : "bg-border"
                  )}
                />
              ))}
            </div>

            {/* Form Steps */}
            <div className="bg-card p-8 md:p-12">
              {/* Step 1: Property Type */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    What type of property?
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    Select the type of space you&apos;d like us to design.
                  </p>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {propertyTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setFormData({ ...formData, propertyType: type.id })}
                        className={cn(
                          "p-6 border text-left transition-all duration-300",
                          formData.propertyType === type.id
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <p className="font-serif text-lg text-foreground">{type.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Budget */}
              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    What&apos;s your budget range?
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    This helps us tailor our recommendations to your investment level.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {budgetRanges.map((budget) => (
                      <button
                        key={budget.id}
                        onClick={() => setFormData({ ...formData, budget: budget.id })}
                        className={cn(
                          "p-6 border text-left transition-all duration-300",
                          formData.budget === budget.id
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <p className="font-serif text-lg text-foreground">{budget.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Location */}
              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    Where is your property located?
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    Location affects logistics and sourcing considerations.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {locations.map((location) => (
                      <button
                        key={location.id}
                        onClick={() => setFormData({ ...formData, location: location.id })}
                        className={cn(
                          "p-6 border text-left transition-all duration-300",
                          formData.location === location.id
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <p className="font-serif text-lg text-foreground">{location.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 4: Style */}
              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    What style resonates with you?
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    Choose the aesthetic direction that best reflects your taste.
                  </p>
                  <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {styles.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setFormData({ ...formData, style: style.id })}
                        className={cn(
                          "p-6 border text-left transition-all duration-300",
                          formData.style === style.id
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <p className="font-serif text-lg text-foreground">{style.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 5: Additional Services */}
              {step === 5 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    Additional services?
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    Select any extra services you&apos;d like included (optional).
                  </p>
                  <div className="space-y-3">
                    {additionalServices.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={cn(
                          "w-full p-6 border text-left transition-all duration-300 flex items-center justify-between",
                          formData.services.includes(service.id)
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-foreground/30"
                        )}
                      >
                        <span className="font-serif text-lg text-foreground">{service.label}</span>
                        <span className="text-foreground/60">+${service.price.toLocaleString()}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 6: Contact Info */}
              {step === 6 && (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    Almost there!
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    Enter your details to receive your personalized quote.
                  </p>

                  {/* Estimate Preview */}
                  {estimate && (
                    <div className="bg-background p-6 mb-8 text-center">
                      <p className="text-sm tracking-widest uppercase text-foreground/50 mb-2">
                        Estimated Range
                      </p>
                      <p className="font-serif text-3xl md:text-4xl text-foreground">
                        ${estimate.min.toLocaleString()} - ${estimate.max.toLocaleString()}
                      </p>
                      {estimate.servicesTotal > 0 && (
                        <p className="text-sm text-foreground/60 mt-2">
                          Includes ${estimate.servicesTotal.toLocaleString()} in additional services
                        </p>
                      )}
                    </div>
                  )}

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-foreground/60 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs tracking-widest uppercase text-foreground/60 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-foreground/60 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                      placeholder="+234 123 456 7890"
                    />
                  </div>
                  <div>
                    <label className="block text-xs tracking-widest uppercase text-foreground/60 mb-2">
                      Additional Details
                    </label>
                    <textarea
                      value={formData.details}
                      onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                      rows={3}
                      className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors resize-none"
                      placeholder="Tell us more about your project..."
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-sm tracking-wider"
                  >
                    Request Full Proposal
                  </Button>
                </form>
              )}

              {/* Navigation */}
              {step < 6 && (
                <div className="flex justify-between mt-10 pt-8 border-t border-border">
                  <Button
                    variant="ghost"
                    onClick={() => setStep(step - 1)}
                    disabled={step === 1}
                    className="text-foreground/60 hover:text-foreground"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={() => setStep(step + 1)}
                    disabled={!canProceed()}
                    className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-8"
                  >
                    Continue
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
