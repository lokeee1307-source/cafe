"use client"

import type React from "react"
import { useState } from "react"
import { CalendarDays, Clock, Phone, UserRound, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function Reservation() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="relative overflow-hidden bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 md:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left side image */}
        <div className="relative lg:col-span-5">
          <div className="relative h-80 overflow-hidden rounded-3xl md:h-full md:min-h-[560px]">
            <img
              src="/images/ambience-outdoor.jpg"
              alt="Outdoor seating lit by fairy lights"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-primary-foreground">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
                Reserve Your Table
              </p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">
                Save your spot for the feast.
              </h2>
              <p className="mt-3 max-w-md text-primary-foreground/85">
                Weekends fill up fast — lock in your table for an all-you-can-eat
                lunch or a fairy-lit dinner under the stars.
              </p>
              <a
                href="tel:+919535964043"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary-foreground/15 px-4 py-2 text-sm font-medium backdrop-blur-md hover:bg-primary-foreground/25"
              >
                <Phone className="h-4 w-4" /> +91 95359 64043
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-10">
            {submitted ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <CalendarDays className="h-7 w-7" />
                </div>
                <h3 className="mt-6 font-serif text-3xl font-semibold">
                  Your table is almost booked!
                </h3>
                <p className="mt-3 max-w-md text-muted-foreground">
                  Our team will call you in the next few minutes to confirm
                  your reservation. Can&apos;t wait to host you at The Bangalore
                  Cafe.
                </p>
                <Button
                  onClick={() => setSubmitted(false)}
                  variant="outline"
                  className="mt-6 rounded-full"
                >
                  Make another reservation
                </Button>
              </div>
            ) : (
              <>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">
                  Book a Table
                </p>
                <h3 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">
                  Tell us when to keep it ready.
                </h3>
                <p className="mt-3 text-muted-foreground">
                  No card required. We&apos;ll confirm over a quick call.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" icon={<UserRound className="h-4 w-4" />} htmlFor="r-name">
                    <Input
                      id="r-name"
                      required
                      placeholder="e.g. Rhea Shetty"
                      className="h-11 bg-background"
                    />
                  </Field>

                  <Field label="Phone number" icon={<Phone className="h-4 w-4" />} htmlFor="r-phone">
                    <Input
                      id="r-phone"
                      required
                      type="tel"
                      placeholder="+91 98xxxxxxxx"
                      className="h-11 bg-background"
                    />
                  </Field>

                  <Field label="Guests" icon={<Users className="h-4 w-4" />} htmlFor="r-guests">
                    <Select defaultValue="2">
                      <SelectTrigger id="r-guests" className="h-11 bg-background">
                        <SelectValue placeholder="Select guests" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <SelectItem key={n} value={String(n)}>
                            {n} {n === 1 ? "guest" : "guests"}
                          </SelectItem>
                        ))}
                        <SelectItem value="9+">9+ guests</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field label="Date" icon={<CalendarDays className="h-4 w-4" />} htmlFor="r-date">
                    <Input id="r-date" required type="date" className="h-11 bg-background" />
                  </Field>

                  <Field label="Time" icon={<Clock className="h-4 w-4" />} htmlFor="r-time">
                    <Select defaultValue="19:30">
                      <SelectTrigger id="r-time" className="h-11 bg-background">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent>
                        {[
                          "12:30",
                          "13:30",
                          "14:30",
                          "18:30",
                          "19:30",
                          "20:30",
                          "21:30",
                        ].map((t) => (
                          <SelectItem key={t} value={t}>
                            {t}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field label="Seating" icon={<Users className="h-4 w-4" />} htmlFor="r-seat">
                    <Select defaultValue="any">
                      <SelectTrigger id="r-seat" className="h-11 bg-background">
                        <SelectValue placeholder="Preferred seating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">No preference</SelectItem>
                        <SelectItem value="indoor">Indoor</SelectItem>
                        <SelectItem value="outdoor">Outdoor (fairy lights)</SelectItem>
                        <SelectItem value="private">Private dining</SelectItem>
                      </SelectContent>
                    </Select>
                  </Field>

                  <Button
                    type="submit"
                    size="lg"
                    className="sm:col-span-2 mt-2 h-12 rounded-full bg-accent text-accent-foreground hover:bg-accent/90"
                  >
                    Book a Table
                  </Button>

                  <p className="sm:col-span-2 text-center text-xs text-muted-foreground">
                    By booking, you agree to a gentle confirmation call from our team.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  icon,
  htmlFor,
  children,
}: {
  label: string
  icon: React.ReactNode
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label
        htmlFor={htmlFor}
        className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.15em] text-muted-foreground"
      >
        <span className="text-accent">{icon}</span>
        {label}
      </Label>
      {children}
    </div>
  )
}
