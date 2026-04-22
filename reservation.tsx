import { Clock, Mail, MapPin, Phone } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Location() {
  return (
    <section id="contact" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
              Visit Us
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl">
              Come hungry.{" "}
              <span className="italic text-accent">Leave inspired.</span>
            </h2>
            <p className="mt-5 text-muted-foreground md:text-lg">
              We&apos;re right in the heart of Shanti Nagar — a short walk from
              Double Road and easy parking on weekdays.
            </p>

            <ul className="mt-10 space-y-6">
              <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address">
                4, Kengal Hanumanthaiah Rd, Bheemanna Garden,
                <br />
                Shanti Nagar, Bengaluru, Karnataka 560027
              </InfoRow>
              <InfoRow icon={<Phone className="h-5 w-5" />} label="Call us">
                <a href="tel:+919535964043" className="hover:text-accent">
                  +91 95359 64043
                </a>
              </InfoRow>
              <InfoRow icon={<Clock className="h-5 w-5" />} label="Hours">
                Daily · <span className="font-medium text-foreground">Opens at 12:00 PM</span>
                <br />
                Last order at 11:00 PM
              </InfoRow>
              <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
                <a href="mailto:hello@thebangalorecafe.in" className="hover:text-accent">
                  hello@thebangalorecafe.in
                </a>
              </InfoRow>
            </ul>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                asChild
                className="rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/90"
              >
                <a href="tel:+919535964043">
                  <Phone className="mr-2 h-4 w-4" /> Click to Call
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full px-6"
              >
                <a
                  href="https://www.google.com/maps/search/?api=1&query=The+Bangalore+Cafe+Shanti+Nagar"
                  target="_blank"
                  rel="noreferrer"
                >
                  <MapPin className="mr-2 h-4 w-4" /> Get Directions
                </a>
              </Button>
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-border shadow-sm">
              <iframe
                title="The Bangalore Cafe on Google Maps"
                src="https://www.google.com/maps?q=4%2C%20Kengal%20Hanumanthaiah%20Rd%2C%20Bheemanna%20Garden%2C%20Shanti%20Nagar%2C%20Bengaluru%2C%20Karnataka%20560027&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[480px] w-full border-0 md:h-[560px]"
                allowFullScreen
              />
            </div>

            <div className="absolute -top-6 right-6 hidden rounded-2xl border border-border bg-card px-5 py-4 shadow-xl md:block">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Currently
              </p>
              <p className="mt-1 flex items-center gap-2 font-serif text-lg font-semibold text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                Open &amp; Serving
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <li className="flex gap-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/12 text-accent">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
          {label}
        </p>
        <p className="mt-1 leading-relaxed text-foreground/90">{children}</p>
      </div>
    </li>
  )
}
