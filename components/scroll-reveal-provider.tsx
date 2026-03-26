"use client"

import { useEffect } from "react"

export function ScrollRevealProvider() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible")
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    // Initial observation
    const observeElements = () => {
      const elements = document.querySelectorAll(
        ".scroll-reveal, .scroll-scale, .scroll-slide-left, .scroll-slide-right"
      )
      elements.forEach((el) => observer.observe(el))
    }

    // Observe on mount and after any dynamic content loads
    observeElements()
    
    // MutationObserver to catch dynamically added elements
    const mutationObserver = new MutationObserver(() => {
      observeElements()
    })
    
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    })

    return () => {
      observer.disconnect()
      mutationObserver.disconnect()
    }
  }, [])

  return null
}
