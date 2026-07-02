"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react"

export default function WishlistPage() {
  const { language, currency, wishlist, toggleWishlist, addToCart } = useStore()

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-3 mb-8">
            <Heart className="w-6 h-6 text-gold" />
            <h1 className="text-3xl lg:text-4xl font-serif text-white">{t("wishlist.title", language)}</h1>
            <span className="text-sm text-white/30">({wishlist.length})</span>
          </div>

          {wishlist.length === 0 ? (
            <div className="text-center py-20">
              <Heart className="w-16 h-16 text-white/10 mx-auto mb-4" />
              <p className="text-white/40 text-lg mb-6">{t("wishlist.empty", language)}</p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-gold text-black px-8 py-3 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
              >
                Browse Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
              {wishlist.map((rug, i) => (
                <motion.div
                  key={rug.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group"
                >
                  <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-3 bg-white/5">
                    <Link href={`/products/${rug.slug}`}>
                      <Image src={rug.images[0]} alt={rug.name} fill className="object-cover transition-all duration-700 group-hover:scale-110" />
                    </Link>
                    <div className="absolute top-2 right-2 flex flex-col gap-1.5">
                      <button
                        onClick={() => toggleWishlist(rug)}
                        className="w-8 h-8 rounded-full bg-gold text-black flex items-center justify-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <button
                        onClick={() => addToCart(rug, rug.sizes[0])}
                        className="w-full text-xs tracking-widest uppercase bg-gold text-black py-2 rounded-sm font-medium hover:bg-gold-light transition-all flex items-center justify-center gap-1"
                      >
                        <ShoppingBag className="w-3 h-3" /> Add to Cart
                      </button>
                    </div>
                  </div>
                  <Link href={`/products/${rug.slug}`}>
                    <p className="text-[10px] text-white/30 tracking-widest uppercase">{rug.origin}</p>
                    <h3 className="font-serif text-sm text-white group-hover:text-gold transition-colors">{rug.name}</h3>
                    <span className="font-serif text-sm text-gold">{formatPrice(rug.price, currency)}</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
