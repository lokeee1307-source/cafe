"use client"

import { useEffect, useState } from "react"
import { Menu, Phone, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const links = [
  { href: "#about", label: "About" },
  { href: "#signature", label: "Signature" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#reserve", label: "Reserve" },
  { href: "#contact", label: "Contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-md border-b border-border/70 shadow-sm"
          : "bg-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8"
      >
        <a href="#top" className="flex items-center gap-2">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-serif text-lg"
          >
            B
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base font-semibold text-primary md:text-lg">
              The Bangalore Cafe
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              Pure Veg · Since Forever
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="tel:+919535964043"
            className="hidden items-center gap-2 text-sm font-medium text-foreground/80 hover:text-accent lg:flex"
          >
            <Phone className="h-4 w-4" aria-hidden />
            +91 95359 64043
          </a>
          <Button
            asChild
            className="rounded-full bg-accent px-5 text-accent-foreground hover:bg-accent/90"
          >
            <a href="#reserve">Reserve Table</a>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background/80 text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden">
          <div className="mx-4 mb-4 rounded-2xl border border-border bg-card p-4 shadow-lg">
            <ul className="flex flex-col gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-sm font-medium text-foreground/90 hover:bg-secondary"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-2">
              <Button asChild variant="outline" className="flex-1 rounded-full">
                <a href="tel:+919535964043">
                  <Phone className="mr-2 h-4 w-4" /> Call
                </a>
              </Button>
              <Button
                asChild
                className="flex-1 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
              >
                <a href="#reserve" onClick={() => setOpen(false)}>
                  Reserve
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
