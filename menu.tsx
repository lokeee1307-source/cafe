import { Instagram } from "lucide-react"

const shots = [
  { src: "/images/dish-tandoori-cigars.jpg", alt: "Tandoori cigars with mint chutney" },
  { src: "/images/ambience-outdoor.jpg", alt: "Outdoor garden seating with fairy lights" },
  { src: "/images/dish-pani-puri.jpg", alt: "Khatta meetha pani puri shots" },
  { src: "/images/gallery-friends.jpg", alt: "Friends enjoying food together" },
  { src: "/images/dish-pav-bhaji.jpg", alt: "Cheese kala pav bhaji plating" },
  { src: "/images/dish-popeye-shake.jpg", alt: "Popeye cream shake" },
  { src: "/images/ambience-interior.jpg", alt: "Warm cafe interior" },
  { src: "/images/dish-hot-chocolate.jpg", alt: "Hot chocolate fudge dessert" },
  { src: "/images/dish-chatpate-cones.jpg", alt: "Chatpate cones filled with chaat" },
  { src: "/images/dish-paneer-tikka.jpg", alt: "Paneer tikka masala in copper handi" },
  { src: "/images/gallery-chef.jpg", alt: "Chef plating a signature dish" },
  { src: "/images/hero-main.jpg", alt: "A lavish vegetarian spread" },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-accent">
              <Instagram className="h-4 w-4" aria-hidden /> @thebangalorecafe
            </p>
            <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl lg:text-6xl">
              A scrollable feast for{" "}
              <span className="italic text-accent">the eyes.</span>
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-medium text-accent"
          >
            Follow us on Instagram
            <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>

        <ul
          role="list"
          className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-4"
        >
          {shots.map((s, i) => (
            <li
              key={i}
              className={
                "group relative overflow-hidden rounded-2xl " +
                (i === 0 ? "col-span-2 row-span-2 aspect-square md:col-span-2 md:row-span-2" : "aspect-square")
              }
            >
              <img
                src={s.src || "/placeholder.svg"}
                alt={s.alt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-primary/0 transition-colors duration-500 group-hover:bg-primary/40" />
              <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-primary/90 to-transparent p-4 text-primary-foreground transition-transform duration-500 group-hover:translate-y-0">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <Instagram className="h-4 w-4 text-accent" />
                  @thebangalorecafe
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
