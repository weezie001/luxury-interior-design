"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Check, ChevronLeft, ChevronRight, Clock, Video, MapPin } from "lucide-react"

const consultationTypes = [
  {
    id: "virtual",
    label: "Virtual Consultation",
    duration: "45 minutes",
    price: "Free",
    description: "Initial discovery call via video to discuss your project vision and goals.",
    icon: Video,
  },
  {
    id: "in-person",
    label: "In-Person Consultation",
    duration: "90 minutes",
    price: "$150",
    description: "On-site visit to assess your space and provide preliminary design direction.",
    icon: MapPin,
  },
]

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
]

// Generate available dates (next 30 days, excluding weekends)
const generateAvailableDates = () => {
  const dates: Date[] = []
  const today = new Date()
  let current = new Date(today)
  current.setDate(current.getDate() + 1) // Start from tomorrow

  while (dates.length < 20) {
    const day = current.getDay()
    if (day !== 0 && day !== 6) {
      // Exclude Sunday (0) and Saturday (6)
      dates.push(new Date(current))
    }
    current.setDate(current.getDate() + 1)
  }

  return dates
}

const formatDate = (date: Date) => {
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  })
}

const formatMonthYear = (date: Date) => {
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  })
}

export default function BookingPage() {
  const [step, setStep] = useState(1)
  const [consultationType, setConsultationType] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState("")
  const [calendarMonth, setCalendarMonth] = useState(new Date())
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    details: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const availableDates = useMemo(() => generateAvailableDates(), [])

  // Generate calendar days for the current month view
  const calendarDays = useMemo(() => {
    const year = calendarMonth.getFullYear()
    const month = calendarMonth.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const startingDay = firstDay.getDay()
    const totalDays = lastDay.getDate()

    const days: (Date | null)[] = []

    // Add empty slots for days before the first of the month
    for (let i = 0; i < startingDay; i++) {
      days.push(null)
    }

    // Add all days of the month
    for (let i = 1; i <= totalDays; i++) {
      days.push(new Date(year, month, i))
    }

    return days
  }, [calendarMonth])

  const isDateAvailable = (date: Date | null) => {
    if (!date) return false
    return availableDates.some(
      (d) =>
        d.getFullYear() === date.getFullYear() &&
        d.getMonth() === date.getMonth() &&
        d.getDate() === date.getDate()
    )
  }

  const isDateSelected = (date: Date | null) => {
    if (!date || !selectedDate) return false
    return (
      date.getFullYear() === selectedDate.getFullYear() &&
      date.getMonth() === selectedDate.getMonth() &&
      date.getDate() === selectedDate.getDate()
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setIsSubmitted(true)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return consultationType !== ""
      case 2:
        return selectedDate !== null && selectedTime !== ""
      case 3:
        return formData.name && formData.email && formData.phone
      default:
        return false
    }
  }

  const nextMonth = () => {
    setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1))
  }

  const prevMonth = () => {
    setCalendarMonth(new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1))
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
              Booking Confirmed!
            </h1>
            <p className="text-foreground/60 mb-8">
              Thank you for booking a consultation with Lumière Interiors. We&apos;ve sent a
              confirmation email with all the details.
            </p>

            <div className="bg-card p-8 mb-8 text-left">
              <h3 className="font-serif text-xl text-foreground mb-6">Booking Details</h3>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-foreground/60">Consultation Type</span>
                  <span className="text-foreground">
                    {consultationTypes.find((c) => c.id === consultationType)?.label}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-foreground/60">Date</span>
                  <span className="text-foreground">
                    {selectedDate && formatDate(selectedDate)}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-foreground/60">Time</span>
                  <span className="text-foreground">{selectedTime}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-foreground/60">Name</span>
                  <span className="text-foreground">{formData.name}</span>
                </div>
              </div>
            </div>

            <p className="text-sm text-foreground/50 mb-8">
              A calendar invite has been sent to {formData.email}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-8 py-6"
              >
                <Link href="/portfolio">View Our Work</Link>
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
                Schedule a Consultation
              </p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-4">
                Book Your Session
              </h1>
              <p className="text-foreground/60 max-w-xl mx-auto">
                Take the first step towards your dream space. Choose your preferred consultation
                type and find a time that works for you.
              </p>
            </div>

            {/* Progress */}
            <div className="flex items-center justify-center gap-8 mb-12">
              {[
                { num: 1, label: "Type" },
                { num: 2, label: "Schedule" },
                { num: 3, label: "Details" },
              ].map((s, index) => (
                <div key={s.num} className="flex items-center gap-2">
                  <div
                    className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all",
                      step >= s.num
                        ? "bg-foreground text-background"
                        : "border border-border text-foreground/40"
                    )}
                  >
                    {s.num}
                  </div>
                  <span
                    className={cn(
                      "text-sm hidden sm:block",
                      step >= s.num ? "text-foreground" : "text-foreground/40"
                    )}
                  >
                    {s.label}
                  </span>
                  {index < 2 && (
                    <div
                      className={cn(
                        "w-8 md:w-16 h-px ml-2",
                        step > s.num ? "bg-foreground" : "bg-border"
                      )}
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Form Steps */}
            <div className="bg-card p-8 md:p-12">
              {/* Step 1: Consultation Type */}
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="font-serif text-2xl text-foreground mb-2">
                    Choose your consultation type
                  </h2>
                  <p className="text-foreground/60 mb-8">
                    Select the type of consultation that best suits your needs.
                  </p>
                  <div className="grid md:grid-cols-2 gap-6">
                    {consultationTypes.map((type) => {
                      const Icon = type.icon
                      return (
                        <button
                          key={type.id}
                          onClick={() => setConsultationType(type.id)}
                          className={cn(
                            "p-8 border text-left transition-all duration-300",
                            consultationType === type.id
                              ? "border-gold bg-gold/5"
                              : "border-border hover:border-foreground/30"
                          )}
                        >
                          <Icon className="w-8 h-8 text-gold mb-4" strokeWidth={1} />
                          <h3 className="font-serif text-xl text-foreground mb-2">
                            {type.label}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-foreground/60 mb-4">
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {type.duration}
                            </span>
                            <span className="font-medium text-gold">{type.price}</span>
                          </div>
                          <p className="text-foreground/60 text-sm">{type.description}</p>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Step 2: Date & Time */}
              {step === 2 && (
                <div className="space-y-8">
                  <div>
                    <h2 className="font-serif text-2xl text-foreground mb-2">
                      Select a date and time
                    </h2>
                    <p className="text-foreground/60">
                      Choose an available slot for your{" "}
                      {consultationTypes.find((c) => c.id === consultationType)?.label?.toLowerCase()}
                      .
                    </p>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-8">
                    {/* Calendar */}
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-serif text-lg text-foreground">
                          {formatMonthYear(calendarMonth)}
                        </h3>
                        <div className="flex gap-2">
                          <button
                            onClick={prevMonth}
                            className="p-2 hover:bg-background transition-colors"
                          >
                            <ChevronLeft className="w-5 h-5" />
                          </button>
                          <button
                            onClick={nextMonth}
                            className="p-2 hover:bg-background transition-colors"
                          >
                            <ChevronRight className="w-5 h-5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                          <div
                            key={day}
                            className="text-center text-xs text-foreground/50 py-2"
                          >
                            {day}
                          </div>
                        ))}
                        {calendarDays.map((date, index) => (
                          <button
                            key={index}
                            onClick={() => date && isDateAvailable(date) && setSelectedDate(date)}
                            disabled={!date || !isDateAvailable(date)}
                            className={cn(
                              "aspect-square flex items-center justify-center text-sm transition-all",
                              !date && "invisible",
                              date && !isDateAvailable(date) && "text-foreground/20 cursor-not-allowed",
                              date && isDateAvailable(date) && "hover:bg-background cursor-pointer",
                              isDateSelected(date) && "bg-foreground text-background hover:bg-foreground"
                            )}
                          >
                            {date?.getDate()}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <h3 className="font-serif text-lg text-foreground mb-6">
                        {selectedDate ? formatDate(selectedDate) : "Select a date first"}
                      </h3>
                      {selectedDate && (
                        <div className="grid grid-cols-2 gap-3">
                          {timeSlots.map((time) => (
                            <button
                              key={time}
                              onClick={() => setSelectedTime(time)}
                              className={cn(
                                "py-3 px-4 border text-sm transition-all duration-300",
                                selectedTime === time
                                  ? "border-gold bg-gold/5 text-foreground"
                                  : "border-border text-foreground/60 hover:border-foreground/30"
                              )}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Contact Details */}
              {step === 3 && (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div>
                    <h2 className="font-serif text-2xl text-foreground mb-2">
                      Complete your booking
                    </h2>
                    <p className="text-foreground/60">
                      Enter your details to confirm your consultation.
                    </p>
                  </div>

                  {/* Booking Summary */}
                  <div className="bg-background p-6">
                    <h3 className="font-serif text-lg text-foreground mb-4">Booking Summary</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-foreground/60">Type</span>
                        <span className="text-foreground">
                          {consultationTypes.find((c) => c.id === consultationType)?.label}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-foreground/60">Date</span>
                        <span className="text-foreground">
                          {selectedDate && formatDate(selectedDate)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-foreground/60">Time</span>
                        <span className="text-foreground">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-border mt-2">
                        <span className="text-foreground/60">Price</span>
                        <span className="text-foreground font-medium">
                          {consultationTypes.find((c) => c.id === consultationType)?.price}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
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

                    <div className="grid md:grid-cols-2 gap-6">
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
                          Project Type
                        </label>
                        <select
                          value={formData.projectType}
                          onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                          className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors"
                        >
                          <option value="">Select project type</option>
                          <option value="residential">Residential</option>
                          <option value="commercial">Commercial</option>
                          <option value="hospitality">Hospitality</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs tracking-widest uppercase text-foreground/60 mb-2">
                        Project Details
                      </label>
                      <textarea
                        value={formData.details}
                        onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                        rows={3}
                        className="w-full bg-transparent border-b border-border focus:border-gold outline-none py-3 text-foreground transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-foreground text-background hover:bg-foreground/90 rounded-none py-6 text-sm tracking-wider"
                  >
                    Confirm Booking
                  </Button>
                </form>
              )}

              {/* Navigation */}
              {step < 3 && (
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
