import { Quote, Star } from "lucide-react"

const reviews = [
  {
    name: "Ananya R.",
    tag: "Food Blogger",
    body: "Hands down the most creative vegetarian food in Bengaluru. The tandoori cigars alone are worth the trip!",
    rating: 5,
  },
  {
    name: "Rohit & family",
    tag: "Regulars",
    body: "Our Sunday brunch tradition for two years. Outdoor seating + all-you-can-eat is unbeatable.",
    rating: 5,
  },
  {
    name: "Priya M.",
    tag: "First-time guest",
    body: "Stunning ambience, attentive service, and every dish looks like a magazine cover. Coming back soon.",
    rating: 4,
  },
  {
    name: "Karan & Neha",
    tag: "Anniversary dinner",
    body: "Booked private dining for our anniversary. Felt premium without feeling fussy. Perfect vibe.",
    rating: 5,
  },
]

export function Reviews() {
  return (
    <section id="reviews" className="relative bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
              Loved by Bengaluru
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl">
              11,700+ reasons to book your table.
            </h2>

            <div className="mt-8 rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-1 text-accent" aria-label="4.3 out of 5 stars">
                {[0, 1, 2, 3].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-accent" />
                ))}
                <Star className="h-5 w-5 fill-accent/40" />
              </div>
              <p className="mt-4 font-serif text-5xl font-semibold text-primary">4.3</p>
              <p className="text-sm text-muted-foreground">
                Based on <span className="font-medium text-foreground">11,700+</span> verified reviews
              </p>
              <div className="mt-5 space-y-2">
                {[
                  { label: "Food", value: "4.4" },
                  { label: "Ambience", value: "4.5" },
                  { label: "Service", value: "4.2" },
                  { label: "Value", value: "4.1" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center gap-3">
                    <span className="w-20 text-xs text-muted-foreground">{s.label}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: `${(Number.parseFloat(s.value) / 5) * 100}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-xs font-medium">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {reviews.map((r) => (
              <figure
                key={r.name}
                className="relative flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <Quote
                  className="absolute right-5 top-5 h-8 w-8 text-accent/25"
                  aria-hidden
                />
                <div>
                  <div className="flex items-center gap-1 text-accent" aria-label={`${r.rating} star rating`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-base leading-relaxed text-foreground/90">
                    &ldquo;{r.body}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-4">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-serif text-sm font-semibold text-primary-foreground"
                    aria-hidden
                  >
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{r.name}</p>
                    <p className="text-xs text-muted-foreground">{r.tag}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
