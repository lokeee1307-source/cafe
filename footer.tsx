import { Leaf, Sparkles } from "lucide-react"

export function About() {
  return (
    <section id="about" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Copy */}
          <div className="lg:col-span-6 lg:pr-6">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-accent">
              <span className="h-px w-10 bg-accent" aria-hidden /> Our Story
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl lg:text-6xl">
              A pure-veg playground for{" "}
              <span className="italic text-accent">bold flavours</span> and
              bolder ideas.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Nestled in Shanti Nagar, The Bangalore Cafe is where Bengaluru&apos;s
              food-lovers come to eat with their eyes first. Our chefs remix
              nostalgic Indian street food with continental plating, turning
              pani puri into shots, pav bhaji into art, and dessert into
              theatre.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Whether it&apos;s a date under fairy lights outdoors, a family
              feast at the all-you-can-eat counter, or a private celebration in
              our dining room — the vibe is warm, unhurried, and a little bit
              cinematic.
            </p>

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              <Pillar
                icon={<Leaf className="h-5 w-5" />}
                title="100% Vegetarian"
                body="No compromises. Just cleaner, brighter, more creative cooking."
              />
              <Pillar
                icon={<Sparkles className="h-5 w-5" />}
                title="Instagram-worthy"
                body="Every dish is plated to travel — from kitchen to camera to craving."
              />
            </div>
          </div>

          {/* Image composition */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-6 grid-rows-6 gap-3 md:gap-4">
              <div className="col-span-4 row-span-4 overflow-hidden rounded-2xl">
                <img
                  src="/images/ambience-interior.jpg"
                  alt="Warm, cozy interior of The Bangalore Cafe"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="col-span-2 row-span-3 overflow-hidden rounded-2xl">
                <img
                  src="/images/gallery-chef.jpg"
                  alt="Chef plating a signature dish"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="col-span-2 row-span-3 overflow-hidden rounded-2xl">
                <img
                  src="/images/ambience-outdoor.jpg"
                  alt="Outdoor seating with fairy lights"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              <div className="col-span-6 row-span-2 overflow-hidden rounded-2xl">
                <img
                  src="/images/gallery-friends.jpg"
                  alt="Friends enjoying food at the cafe"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card px-6 py-5 shadow-xl md:block">
              <p className="font-serif text-3xl font-semibold text-primary">11,700+</p>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Happy Guests &amp; Counting
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Pillar({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode
  title: string
  body: string
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
        {icon}
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  )
}
