import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"

const quickLinks = [
  { href: "#about", label: "About" },
  { href: "#signature", label: "Signature" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#reserve", label: "Reserve" },
]

const hours = [
  { day: "Mon – Thu", time: "12:00 PM – 11:00 PM" },
  { day: "Fri – Sun", time: "12:00 PM – 12:00 AM" },
]

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-primary pt-20 pb-10 text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden
              className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-serif text-lg"
            >
              B
            </span>
            <span className="font-serif text-xl font-semibold">The Bangalore Cafe</span>
          </div>
          <p className="mt-6 max-w-md font-serif text-2xl italic leading-snug text-primary-foreground/90 md:text-3xl">
            &ldquo;Flavours of the world with a hatke twist.&rdquo;
          </p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-primary-foreground/70">
            A pure-vegetarian fine-dining café in Shanti Nagar, Bengaluru. Come
            for the food, stay for the vibe.
          </p>

          <div className="mt-8 flex items-center gap-3">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Twitter, label: "Twitter" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground transition-all hover:border-accent hover:bg-accent hover:text-accent-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-primary-foreground/80 hover:text-accent"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-4">
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Hours
          </h3>
          <ul className="mt-5 space-y-2.5 text-sm">
            {hours.map((h) => (
              <li key={h.day} className="flex items-center justify-between gap-4 border-b border-primary-foreground/10 pb-2">
                <span className="text-primary-foreground/70">{h.day}</span>
                <span className="font-medium">{h.time}</span>
              </li>
            ))}
          </ul>

          <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Visit
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/80">
            4, Kengal Hanumanthaiah Rd, Bheemanna Garden, Shanti Nagar,
            Bengaluru 560027
          </p>
        </div>
      </div>

      <div className="mx-auto mt-16 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-primary-foreground/15 px-4 pt-6 text-xs text-primary-foreground/60 md:flex-row md:px-8">
        <p>© {new Date().getFullYear()} The Bangalore Cafe. All rights reserved.</p>
        <p>
          Crafted with care in Bengaluru · Pure Vegetarian · FSSAI Licensed
        </p>
      </div>

      {/* Giant watermark */}
      <p
        aria-hidden
        className="pointer-events-none absolute -bottom-8 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap font-serif text-[18vw] font-semibold leading-none text-primary-foreground/5 md:block"
      >
        Bangalore Cafe
      </p>
    </footer>
  )
}
