import { ArrowRight, Clock, MapPin, Star, Utensils } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/hero-main.jpg"
          alt="A lavish vegetarian spread at The Bangalore Cafe"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/70 via-primary/55 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-transparent" />
      </div>

      <div className="mx-auto flex min-h-[92vh] max-w-7xl flex-col justify-center px-4 pb-20 pt-28 md:px-8 md:pt-36">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            Open Now · 12:00 PM onwards
          </div>

          <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] text-white text-balance md:text-7xl lg:text-[5.5rem]">
            Flavours of the World{" "}
            <span className="italic text-accent">with a Hatke Twist.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base text-white/85 text-pretty md:text-lg">
            A pure-veg fine-dining café in the heart of Bengaluru — where street
            food meets plated art, and every bite feels Instagram-worthy.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-accent px-7 py-6 text-base font-medium text-accent-foreground hover:bg-accent/90"
            >
              <a href="#menu">
                Explore Menu
                <ArrowRight className="ml-1 h-4 w-4" aria-hidden />
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full border-white/40 bg-white/10 px-7 py-6 text-base font-medium text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
            >
              <a href="#reserve">Reserve a Table</a>
            </Button>
          </div>

          {/* Stat bar */}
          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 border-t border-white/20 pt-8 text-white md:grid-cols-4">
            <Stat icon={<Star className="h-4 w-4 fill-accent text-accent" />} value="4.3★" label="11.7K+ reviews" />
            <Stat icon={<Utensils className="h-4 w-4 text-accent" />} value="100%" label="Vegetarian" />
            <Stat icon={<Clock className="h-4 w-4 text-accent" />} value="12 PM" label="Opens daily" />
            <Stat icon={<MapPin className="h-4 w-4 text-accent" />} value="Shanti Nagar" label="Bengaluru" />
          </dl>
        </div>
      </div>

      {/* Bottom marquee */}
      <div className="relative overflow-hidden border-y border-primary/20 bg-primary py-4 text-primary-foreground">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10 px-6 font-serif text-lg italic">
              <span>Tandoori Cigars</span>
              <span className="text-accent">✦</span>
              <span>Chatpate Cones</span>
              <span className="text-accent">✦</span>
              <span>Khatta Meetha Pani Puri</span>
              <span className="text-accent">✦</span>
              <span>Cheese Kala Pav Bhaji</span>
              <span className="text-accent">✦</span>
              <span>Popeye Cream Shake</span>
              <span className="text-accent">✦</span>
              <span>Hot Chocolate Fudge</span>
              <span className="text-accent">✦</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode
  value: string
  label: string
}) {
  return (
    <div>
      <div className="flex items-center gap-2">
        {icon}
        <dt className="text-[11px] uppercase tracking-[0.2em] text-white/70">{label}</dt>
      </div>
      <dd className="mt-1 font-serif text-2xl font-semibold md:text-3xl">{value}</dd>
    </div>
  )
}
