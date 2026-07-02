"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { Globe, Camera, Palette, MessageCircle, ChevronUp } from "lucide-react"

export function Footer() {
  const { language } = useStore()
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-black border-t border-white/5">
      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold flex items-center justify-center hover:bg-gold-light transition-colors"
      >
        <ChevronUp className="w-5 h-5 text-black" />
      </button>

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-20 pb-10">
        {/* Newsletter */}
        <div className="text-center mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-2xl lg:text-3xl text-white mb-3"
          >
            Join the World of RugLuxury
          </motion.h3>
          <p className="text-white/40 text-sm mb-6 tracking-wider">
            Be the first to discover new collections, artisan stories, and exclusive offers.
          </p>
          <div className="flex items-center justify-center max-w-md mx-auto border-b border-white/20 pb-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-transparent text-white placeholder-white/30 text-sm outline-none px-2"
            />
            <button className="text-gold text-sm uppercase tracking-widest hover:text-gold-light transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>

        <div className="luxury-divider mb-12" />

        {/* Links Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h4 className="font-serif text-lg text-gold mb-4">RugLuxury</h4>
            <p className="text-white/40 text-sm leading-relaxed">
              {t("footer.tagline", language)}
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg text-white mb-4">Collections</h4>
            <ul className="space-y-2">
              {["Imperial", "Nomadic Heritage", "Modern Minimalis", "Artisan Edition"].map((c) => (
                <li key={c}>
                  <Link
                    href={`/collections/${c.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-white/40 hover:text-gold transition-colors"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg text-white mb-4">Customer Service</h4>
            <ul className="space-y-2 text-sm text-white/40">
              <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">Shipping & Returns</span></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">FAQ</span></li>
              <li><span className="hover:text-gold transition-colors cursor-pointer">Size Guide</span></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg text-white mb-4">{t("footer.follow", language)}</h4>
            <div className="flex gap-4">
              {[Globe, Camera, Palette, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-gold hover:border-gold/30 transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <h5 className="text-xs text-white/30 uppercase tracking-widest mb-2">Contact</h5>
              <p className="text-sm text-white/50">hello@rugluxury.com</p>
              <p className="text-sm text-white/50">+1 (800) RUG-LUXE</p>
            </div>
          </div>
        </div>

        <div className="luxury-divider-light mb-8" />

        {/* Bottom */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-xs text-white/30 tracking-wider">
          <p>© {currentYear} RugLuxury. {t("footer.rights", language)}</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Cookie Policy</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
