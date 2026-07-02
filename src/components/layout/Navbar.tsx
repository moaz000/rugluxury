"use client"

import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { ShoppingBag, Heart, Search, User, Menu, X, ChevronDown, Shield, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", key: "nav.home" },
  { href: "/collections/imperial", key: "nav.collections" },
  { href: "/products", key: "nav.products" },
  { href: "/about", key: "nav.about" },
  { href: "/custom-rug", key: "nav.custom" },
]

export function Navbar() {
  const { language, setLanguage, currency, setCurrency, cart, wishlist, user, logout } = useStore()
  const router = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [currencyOpen, setCurrencyOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700",
          scrolled
            ? "bg-black/80 backdrop-blur-2xl border-b border-white/5"
            : "bg-transparent"
        )}
      >
        {/* Top Bar */}
        <div className="hidden lg:flex items-center justify-between px-8 py-2 border-b border-white/5">
          <div className="flex items-center gap-4 text-xs text-white/50">
            <span>Free Shipping Worldwide</span>
            <span className="w-px h-3 bg-white/10" />
            <span>White Glove Delivery</span>
            <span className="w-px h-3 bg-white/10" />
            <span>30-Day Returns</span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <button
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
              className="text-white/70 hover:text-gold transition-colors tracking-widest uppercase"
            >
              {t("lang.switch", language)}
            </button>
            <span className="w-px h-3 bg-white/10" />
            <div className="relative">
              <button
                onClick={() => setCurrencyOpen(!currencyOpen)}
                className="flex items-center gap-1 text-white/70 hover:text-gold transition-colors tracking-wider"
              >
                {currency} <ChevronDown className="w-3 h-3" />
              </button>
              <AnimatePresence>
                {currencyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute top-full right-0 mt-2 glass rounded-lg p-1 min-w-[100px]"
                  >
                    {["USD", "EUR", "GBP", "EGP", "SAR", "AED"].map((c) => (
                      <button
                        key={c}
                        onClick={() => { setCurrency(c as any); setCurrencyOpen(false) }}
                        className={cn(
                          "block w-full text-left px-3 py-1.5 text-xs rounded transition-colors",
                          currency === c ? "text-gold bg-gold/10" : "text-white/70 hover:text-white"
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Main Nav */}
        <nav className="flex items-center justify-between px-4 lg:px-8 h-16 lg:h-20">
          {/* Mobile Menu */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden text-white/80 hover:text-gold transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-serif text-xl lg:text-2xl tracking-[0.15em] text-gold">RUG</span>
            <span className="w-px h-6 bg-gold/40" />
            <span className="font-serif text-lg lg:text-xl tracking-[0.3em] text-white/90">LUXURY</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-white/70 hover:text-gold transition-colors tracking-wider uppercase relative group"
              >
                {t(link.key, language)}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 lg:gap-5">
            <button
              onClick={() => setSearchOpen(true)}
              className="text-white/70 hover:text-gold transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link href="/wishlist" className="relative text-white/70 hover:text-gold transition-colors">
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold rounded-full flex items-center justify-center text-[10px] text-black font-semibold">
                  {wishlist.length}
                </span>
              )}
            </Link>
            {user?.role === "admin" && (
              <Link href="/admin" className="hidden lg:block text-white/70 hover:text-gold transition-colors">
                <Shield className="w-5 h-5" />
              </Link>
            )}
            <div className="relative hidden lg:block">
              {user ? (
                <>
                  <button
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="w-8 h-8 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center text-xs font-serif text-black font-semibold hover:opacity-80 transition-opacity"
                  >
                    {user.name.charAt(0)}
                  </button>
                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="absolute top-full right-0 mt-2 glass rounded-lg p-1 min-w-[160px] z-50"
                      >
                        <Link
                          href="/dashboard"
                          onClick={() => setUserMenuOpen(false)}
                          className="block w-full text-left px-3 py-2 text-xs text-white/70 hover:text-gold hover:bg-gold/10 rounded transition-colors"
                        >
                          My Account
                        </Link>
                        <button
                          onClick={() => { logout(); setUserMenuOpen(false); router.push("/") }}
                          className="flex items-center gap-2 w-full text-left px-3 py-2 text-xs text-white/40 hover:text-red-400 hover:bg-red-500/5 rounded transition-colors"
                        >
                          <LogOut className="w-3 h-3" />
                          {t("auth.logout", language)}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link href="/login" className="text-white/70 hover:text-gold transition-colors">
                  <User className="w-5 h-5" />
                </Link>
              )}
            </div>
            <CartIcon count={cart.reduce((a, i) => a + i.quantity, 0)} />
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-xl"
          >
            <div className="flex justify-end p-4">
              <button onClick={() => setMobileOpen(false)} className="text-white/80 hover:text-gold">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-8 mt-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-2xl font-serif text-white/80 hover:text-gold transition-colors"
                  >
                    {t(link.key, language)}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-4 mt-4 pt-4 border-t border-white/10"
              >
                <button
                  onClick={() => setLanguage(language === "en" ? "ar" : "en")}
                  className="text-sm text-white/70 hover:text-gold uppercase tracking-widest"
                >
                  {t("lang.switch", language)}
                </button>
                {user?.role === "admin" && (
                  <Link href="/admin" onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-gold">
                    <Shield className="w-5 h-5" />
                  </Link>
                )}
                {user ? (
                  <>
                    <Link href="/dashboard" onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-gold">
                      <User className="w-5 h-5" />
                    </Link>
                    <button onClick={() => { logout(); setMobileOpen(false); router.push("/") }} className="text-white/40 hover:text-red-400 text-sm">
                      {t("auth.logout", language)}
                    </button>
                  </>
                ) : (
                  <Link href="/login" onClick={() => setMobileOpen(false)} className="text-white/70 hover:text-gold">
                    <User className="w-5 h-5" />
                  </Link>
                )}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/95 backdrop-blur-xl flex items-start justify-center pt-24 lg:pt-32"
          >
            <button
              onClick={() => setSearchOpen(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-full max-w-2xl px-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                <input
                  type="text"
                  placeholder={t("search.placeholder", language)}
                  autoFocus
                  className="w-full bg-transparent border-b-2 border-gold/30 text-3xl lg:text-4xl font-serif text-white placeholder-white/20 pb-4 outline-none focus:border-gold transition-colors"
                />
                <p className="text-white/30 text-sm mt-4 tracking-wider uppercase">
                  Press ESC to close
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function CartIcon({ count }: { count: number }) {
  return (
    <Link
      href="/checkout"
      className="relative text-white/70 hover:text-gold transition-colors"
    >
      <ShoppingBag className="w-5 h-5" />
      {count > 0 && (
        <span className="absolute -top-2 -right-2 w-4 h-4 bg-gold rounded-full flex items-center justify-center text-[10px] text-black font-semibold">
          {count}
        </span>
      )}
    </Link>
  )
}
