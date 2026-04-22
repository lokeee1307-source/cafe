import type { Metadata } from "next"
import { DM_Sans, Playfair_Display } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans-custom",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif-custom",
  display: "swap",
})

export const metadata: Metadata = {
  title: "The Bangalore Cafe — Flavours of the World with a Hatke Twist",
  description:
    "Trendy pure-vegetarian fine-dining café in Bengaluru. Signature street-food fusion, all-you-can-eat feasts, outdoor seating & private dining. 4.3★ on 11,700+ reviews.",
  keywords: [
    "The Bangalore Cafe",
    "Bangalore Cafe",
    "vegetarian restaurant Bengaluru",
    "Shanti Nagar cafe",
    "fine dining Bangalore",
    "all you can eat Bangalore",
  ],
  openGraph: {
    title: "The Bangalore Cafe — Flavours of the World with a Hatke Twist",
    description:
      "Pure-veg fine dining in Bengaluru. Signature street-food fusion, cozy ambience and Instagram-worthy plating.",
    type: "website",
  },
  generator: "v0.app",
}

export const viewport = {
  themeColor: "#f6ecd9",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
