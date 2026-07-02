import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Providers } from "@/components/layout/Providers"

export const metadata: Metadata = {
  title: "RugLuxury | Handcrafted Premium Rugs",
  description: "Discover the world's finest handcrafted luxury rugs. Hand-knotted silk, wool, and artisanal pieces for the most beautiful spaces.",
  keywords: "luxury rugs, handcrafted carpets, silk rugs, persian rugs, wool rugs, premium home decor",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@200;300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
