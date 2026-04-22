import { Flame } from "lucide-react"

const dishes = [
  {
    name: "Tandoori Cigars",
    note: "Crispy · Smoky · Cheesy",
    price: "₹289",
    image: "/images/dish-tandoori-cigars.jpg",
    tag: "Chef's Pick",
  },
  {
    name: "Chatpate Cones",
    note: "Tangy · Crunchy · Loaded",
    price: "₹219",
    image: "/images/dish-chatpate-cones.jpg",
    tag: "New",
  },
  {
    name: "Khatta Meetha Pani Puri",
    note: "Shots of pure nostalgia",
    price: "₹179",
    image: "/images/dish-pani-puri.jpg",
  },
  {
    name: "Cheese Kala Pav Bhaji",
    note: "Our hatke take on a classic",
    price: "₹329",
    image: "/images/dish-pav-bhaji.jpg",
    tag: "Signature",
  },
  {
    name: "Paneer Tikka Masala",
    note: "Creamy, smoky, soulful",
    price: "₹349",
    image: "/images/dish-paneer-tikka.jpg",
  },
  {
    name: "Popeye Cream Shake",
    note: "Spinach · White chocolate",
    price: "₹239",
    image: "/images/dish-popeye-shake.jpg",
  },
  {
    name: "Hot Chocolate Fudge",
    note: "Warm · Gooey · Decadent",
    price: "₹269",
    image: "/images/dish-hot-chocolate.jpg",
    tag: "Dessert",
  },
]

export function SignatureDishes() {
  return (
    <section id="signature" className="relative bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-accent">
              <Flame className="h-4 w-4" aria-hidden /> Signature Dishes
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl lg:text-6xl">
              The ones our regulars order{" "}
              <span className="italic text-accent">on repeat.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-muted-foreground md:text-base">
            Hand-picked favourites that put The Bangalore Cafe on the map —
            plated like art, priced like your neighbourhood café.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.slice(0, 6).map((d, i) => (
            <article
              key={d.name}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={d.image || "/placeholder.svg"}
                  alt={`${d.name} — ${d.note}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent opacity-90" />
                {d.tag && (
                  <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
                    {d.tag}
                  </span>
                )}
                <span className="absolute right-4 top-4 rounded-full bg-background/90 px-3 py-1 font-serif text-sm font-semibold text-primary backdrop-blur-md">
                  {d.price}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 text-primary-foreground">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-primary-foreground/75">
                    {String(i + 1).padStart(2, "0")} / Signature
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold">{d.name}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/85">{d.note}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Wide feature card for dessert */}
        <article className="mt-6 grid overflow-hidden rounded-3xl border border-border bg-card shadow-sm md:grid-cols-2">
          <div className="relative h-72 overflow-hidden md:h-auto">
            <img
              src={dishes[6].image || "/placeholder.svg"}
              alt={`${dishes[6].name} — ${dishes[6].note}`}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent-foreground">
              Dessert
            </span>
          </div>
          <div className="flex flex-col justify-center gap-4 p-8 md:p-12">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
              Save the best for last
            </p>
            <h3 className="font-serif text-3xl font-semibold md:text-4xl">
              {dishes[6].name}
            </h3>
            <p className="text-muted-foreground">
              Warm fudge brownie, vanilla ice cream, molten chocolate, toasted
              nuts — the finale every table orders &ldquo;just one of&rdquo; and
              somehow finishes three.
            </p>
            <div className="mt-2 flex items-center gap-4">
              <span className="font-serif text-2xl font-semibold text-primary">
                {dishes[6].price}
              </span>
              <a
                href="#menu"
                className="text-sm font-medium text-accent underline-offset-4 hover:underline"
              >
                See full menu →
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
