import { Navbar } from "@/components/site/navbar"
import { Hero } from "@/components/site/hero"
import { About } from "@/components/site/about"
import { SignatureDishes } from "@/components/site/signature-dishes"
import { MenuSection } from "@/components/site/menu"
import { Features } from "@/components/site/features"
import { Gallery } from "@/components/site/gallery"
import { Reviews } from "@/components/site/reviews"
import { Reservation } from "@/components/site/reservation"
import { Location } from "@/components/site/location"
import { Footer } from "@/components/site/footer"
import { FloatingButtons } from "@/components/site/floating-buttons"

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SignatureDishes />
        <MenuSection />
        <Features />
        <Gallery />
        <Reviews />
        <Reservation />
        <Location />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  )
}
