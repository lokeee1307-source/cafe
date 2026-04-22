import { Camera, Leaf, PartyPopper, Trees, Utensils } from "lucide-react"

const features = [
  {
    icon: Leaf,
    title: "100% Vegetarian",
    body: "Purely plant-based. Zero shortcuts on flavour.",
  },
  {
    icon: Utensils,
    title: "All-you-can-eat",
    body: "Unlimited feast menus on select hours.",
  },
  {
    icon: Trees,
    title: "Outdoor Seating",
    body: "Fairy-lit garden tables under the Bengaluru sky.",
  },
  {
    icon: PartyPopper,
    title: "Private Dining",
    body: "Intimate space for birthdays & date nights.",
  },
  {
    icon: Camera,
    title: "Instagram-worthy",
    body: "Plates built to go viral before they get eaten.",
  },
]

export function Features() {
  return (
    <section className="relative bg-primary py-24 text-primary-foreground md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
              Why guests keep coming back
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl">
              A café that feels like a{" "}
              <span className="italic text-accent">mini vacation.</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm text-primary-foreground/75 md:text-base">
            Five reasons thousands of Bengaluru families, couples and foodies
            have made us their weekend ritual.
          </p>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f) => (
            <li
              key={f.title}
              className="group rounded-2xl border border-primary-foreground/12 bg-primary-foreground/5 p-6 transition-all hover:-translate-y-1 hover:border-accent/60 hover:bg-primary-foreground/10"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground transition-transform group-hover:scale-110">
                <f.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-5 font-serif text-lg font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-primary-foreground/75">
                {f.body}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
