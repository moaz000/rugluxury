"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import { useEffect, useState } from "react"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Layers,
  Users,
  MessageSquare,
  Settings,
  LogOut,
  ChevronLeft,
  X,
  ShieldAlert,
} from "lucide-react"

const sidebarLinks = [
  { href: "/admin", key: "admin.overview", icon: LayoutDashboard },
  { href: "/admin/products", key: "admin.products", icon: Package },
  { href: "/admin/orders", key: "admin.orders", icon: ShoppingCart },
  { href: "/admin/collections", key: "admin.collections", icon: Layers },
  { href: "/admin/customers", key: "admin.customers", icon: Users },
  { href: "/admin/messages", key: "admin.messages", icon: MessageSquare },
  { href: "/admin/settings", key: "admin.settings", icon: Settings },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { language, user, logout, loading } = useStore()
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("rl_token") : null
    if (!token) { router.push("/login"); return }
    if (loading || !user) return // still waiting for init()
    if (user.role !== "admin") return // will show access denied below
  }, [user, loading, router])

  if (loading || !user) return <div className="min-h-screen bg-black flex items-center justify-center"><div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" /></div>
  if (user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <ShieldAlert className="w-16 h-16 text-red-400 mx-auto mb-4" />
          <h1 className="text-2xl font-serif text-white mb-2">Access Denied</h1>
          <p className="text-white/40 mb-6">{t("auth.adminOnly", language)}</p>
          <Link href="/" className="text-gold hover:text-gold-light transition-colors">Back to Home</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black">
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className={cn(
          "fixed top-0 left-0 z-50 h-full w-64 bg-zinc-950 border-r border-white/5 flex flex-col transition-transform lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between px-6 h-16 lg:h-20 border-b border-white/5">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="font-serif text-lg tracking-[0.15em] text-gold">ADMIN</span>
            <span className="w-px h-5 bg-gold/40" />
            <span className="font-serif text-base tracking-[0.3em] text-white/80">PANEL</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-white/50 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link) => {
            const Icon = link.icon
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 rounded-sm text-sm transition-all",
                  isActive
                    ? "bg-gold/10 text-gold border-l-2 border-gold"
                    : "text-white/40 hover:text-white/70 hover:bg-white/5"
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {t(link.key, language)}
              </Link>
            )
          })}
        </nav>

        <div className="border-t border-white/5 p-3">
          <Link href="/" className="flex items-center gap-3 px-4 py-2.5 rounded-sm text-sm text-white/40 hover:text-white/70 hover:bg-white/5 transition-all">
            <ChevronLeft className="w-4 h-4" />
            Back to Site
          </Link>
          <button
            onClick={() => { logout(); router.push("/") }}
            className="flex items-center gap-3 px-4 py-2.5 rounded-sm text-sm text-white/40 hover:text-red-400 hover:bg-red-500/5 transition-all w-full"
          >
            <LogOut className="w-4 h-4" />
            {t("auth.logout", language)}
          </button>
        </div>
      </motion.aside>

      <div className={cn("transition-all", sidebarOpen ? "lg:ml-64" : "")}>
        <header className="sticky top-0 z-30 h-16 lg:h-20 bg-black/80 backdrop-blur-2xl border-b border-white/5 flex items-center justify-between px-4 lg:px-8">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white/50 hover:text-white transition-colors">
            <LayoutDashboard className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
              <span className="text-xs font-serif text-black font-semibold">{user.name.charAt(0)}</span>
            </div>
            <span className="text-sm text-white/70 hidden sm:block">{user.name}</span>
          </div>
        </header>
        <div className="p-4 lg:p-8">{children}</div>
      </div>
    </div>
  )
}
