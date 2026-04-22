"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

type MenuItem = {
  name: string
  description: string
  price: string
  badge?: string
}

const categories: Record<string, MenuItem[]> = {
  "Street Food Specials": [
    {
      name: "Tandoori Cigars",
      description: "Crispy spring rolls stuffed with smoky cheese & tandoori veggies",
      price: "₹289",
      badge: "Signature",
    },
    {
      name: "Chatpate Cones",
      description: "Waffle cones loaded with tangy chaat, pomegranate & sev",
      price: "₹219",
    },
    {
      name: "Khatta Meetha Pani Puri",
      description: "Classic puris with five chutneys served as shots",
      price: "₹179",
    },
    {
      name: "Cheese Kala Pav Bhaji",
      description: "Our hatke charcoal pav, molten cheese, slow-cooked bhaji",
      price: "₹329",
      badge: "Hot",
    },
    {
      name: "Masala Dahi Puri",
      description: "Crispy puris, spiced yogurt, pomegranate jewels",
      price: "₹199",
    },
  ],
  "North Indian": [
    {
      name: "Paneer Tikka Masala",
      description: "Char-grilled paneer in a silky tomato-fenugreek gravy",
      price: "₹349",
      badge: "Bestseller",
    },
    {
      name: "Dal Makhani",
      description: "Slow-cooked overnight with butter & cream",
      price: "₹299",
    },
    {
      name: "Kaju Curry",
      description: "Cashew curry in a rich onion-tomato base",
      price: "₹329",
    },
    {
      name: "Tandoori Kulcha Basket",
      description: "Assorted stuffed kulchas — paneer, onion, masala",
      price: "₹219",
    },
  ],
  Continental: [
    {
      name: "Truffle Mushroom Pizza",
      description: "Wood-fired, mozzarella, wild mushrooms, truffle oil",
      price: "₹449",
      badge: "New",
    },
    {
      name: "Alfredo Penne",
      description: "Creamy parmesan sauce, garlic, cracked pepper",
      price: "₹389",
    },
    {
      name: "Arrabbiata Spaghetti",
      description: "Spicy tomato sauce, basil, chilli flakes",
      price: "₹359",
    },
    {
      name: "Cheese Garlic Bread",
      description: "Toasted sourdough, garlic butter, stretched mozzarella",
      price: "₹229",
    },
  ],
  "Mocktails & Shakes": [
    {
      name: "Popeye Cream Shake",
      description: "Spinach, white chocolate, vanilla — greener than it tastes",
      price: "₹239",
      badge: "Signature",
    },
    {
      name: "Virgin Mojito",
      description: "Mint, lime, soda, a whisper of sugar",
      price: "₹179",
    },
    {
      name: "Blueberry Cheesecake Shake",
      description: "Blueberries, cream cheese, graham crumble",
      price: "₹259",
    },
    {
      name: "Masala Chaas",
      description: "Spiced buttermilk the way your nani makes it",
      price: "₹129",
    },
  ],
  Desserts: [
    {
      name: "Hot Chocolate Fudge",
      description: "Warm brownie, vanilla bean ice cream, molten chocolate",
      price: "₹269",
      badge: "Must-try",
    },
    {
      name: "Gulab Jamun Cheesecake",
      description: "No-bake cheesecake with a rose-cardamom twist",
      price: "₹289",
    },
    {
      name: "Tiramisu Jar",
      description: "Coffee-soaked ladyfingers, mascarpone cream",
      price: "₹249",
    },
    {
      name: "Kulfi Falooda",
      description: "Saffron kulfi, rose syrup, vermicelli, basil seeds",
      price: "₹229",
    },
  ],
}

const tabs = Object.keys(categories)

export function MenuSection() {
  const [active, setActive] = useState(tabs[0])
  const items = categories[active]

  return (
    <section id="menu" className="relative bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-10 bg-accent" aria-hidden /> Menu
            <span className="h-px w-10 bg-accent" aria-hidden />
          </p>
          <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-balance md:text-5xl lg:text-6xl">
            Taste the whole world.{" "}
            <span className="italic text-accent">Vegetarian only.</span>
          </h2>
          <p className="mt-5 text-muted-foreground md:text-lg">
            A living menu that rotates with the seasons. Here are the crowd
            favourites — ask your server for today&apos;s chef specials.
          </p>
        </div>

        {/* Tabs */}
        <div className="mt-12 overflow-x-auto">
          <div role="tablist" aria-label="Menu categories" className="mx-auto flex w-max gap-2 rounded-full bg-secondary p-1.5">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={active === t}
                onClick={() => setActive(t)}
                className={cn(
                  "whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                  active === t
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-foreground/70 hover:text-foreground",
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Menu items */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 md:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.name}
              className="group flex gap-5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-accent/50"
            >
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                  {item.badge && (
                    <span className="rounded-full bg-accent/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <span className="font-serif text-xl font-semibold text-primary">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          * All items are 100% vegetarian. Prices exclusive of taxes. Menu
          subject to seasonal change.
        </p>
      </div>
    </section>
  )
}
