"use client"

import { useEffect, useState } from "react"
import { MessageCircle, ShoppingBag } from "lucide-react"

export function FloatingButtons() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={`fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <a
        href="#menu"
        aria-label="Order Now"
        className="group inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-xl transition-all hover:-translate-y-0.5 hover:bg-primary/90"
      >
        <ShoppingBag className="h-4 w-4 text-accent" />
        <span>Order Now</span>
      </a>
      <a
        href="https://wa.me/919535964043?text=Hi%20The%20Bangalore%20Cafe%2C%20I%27d%20like%20to%20book%20a%20table."
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="group relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-xl transition-all hover:-translate-y-0.5 hover:bg-accent/90"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60 opacity-75" aria-hidden />
        <MessageCircle className="relative h-6 w-6" />
      </a>
    </div>
  )
}
