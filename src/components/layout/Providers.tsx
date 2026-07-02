"use client"

import type React from "react"
import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { getDir } from "@/lib/i18n"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { CartDrawer } from "./CartDrawer"
import { LiveChat } from "./LiveChat"

export function Providers({ children }: { children: React.ReactNode }) {
  const language = useStore((s) => s.language)
  const init = useStore((s) => s.init)
  const loading = useStore((s) => s.loading)
  const dir = getDir(language)

  useEffect(() => {
    init()
  }, [init])

  return (
    <div dir={dir} className={dir === "rtl" ? "rtl" : "ltr"}>
      <Navbar />
      <main className="min-h-screen">{loading ? <div className="min-h-screen" /> : children}</main>
      <Footer />
      <CartDrawer />
      <LiveChat />
    </div>
  )
}
