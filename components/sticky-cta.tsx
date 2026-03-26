"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 transition-all duration-500",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
      )}
    >
      <Button
        asChild
        size="lg"
        className="bg-foreground text-background hover:bg-foreground/90 rounded-none px-6 py-6 shadow-2xl shadow-foreground/20 text-sm tracking-wider"
      >
        <Link href="/booking">Book Consultation</Link>
      </Button>
    </div>
  )
}
