"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import { X, ShoppingBag, Star } from "lucide-react"

export default function ComparePage() {
  const { currency, compare, toggleCompare, addToCart } = useStore()

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl lg:text-4xl font-serif text-white mb-8">Compare Products</h1>

          {compare.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/40 text-lg mb-6">No products to compare.</p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-gold text-black px-8 py-3 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr>
                    <th className="text-left text-xs text-white/30 uppercase tracking-wider pb-4 pr-4 w-32">Specification</th>
                    {compare.map((rug) => (
                      <th key={rug.id} className="text-center pb-4 px-3">
                        <div className="relative">
                          <button
                            onClick={() => toggleCompare(rug)}
                            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors z-10"
                          >
                            <X className="w-3 h-3 text-white" />
                          </button>
                          <Link href={`/products/${rug.slug}`}>
                            <div className="relative aspect-[3/4] rounded-sm overflow-hidden bg-white/5 mb-2">
                              <Image src={rug.images[0]} alt={rug.name} fill className="object-cover" />
                            </div>
                            <h3 className="font-serif text-sm text-white group-hover:text-gold">{rug.name}</h3>
                          </Link>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Price", render: (rug: any) => (
                      <span className="font-serif text-lg text-gold">{formatPrice(rug.price, currency)}</span>
                    )},
                    { label: "Origin", render: (rug: any) => <span className="text-sm text-white/60">{rug.origin}</span> },
                    { label: "Material", render: (rug: any) => <span className="text-sm text-white/60">{rug.material}</span> },
                    { label: "Style", render: (rug: any) => <span className="text-sm text-white/60">{rug.style}</span> },
                    { label: "Rating", render: (rug: any) => (
                      <div className="flex items-center justify-center gap-1">
                        <Star className="w-4 h-4 fill-gold text-gold" />
                        <span className="text-sm text-white/60">{rug.rating}</span>
                      </div>
                    )},
                    { label: "Colors", render: (rug: any) => (
                      <div className="flex flex-wrap justify-center gap-1">
                        {rug.colors.map((c: string) => (
                          <span key={c} className="text-[10px] bg-white/5 text-white/50 px-2 py-0.5 rounded-sm">{c}</span>
                        ))}
                      </div>
                    )},
                    { label: "Sizes", render: (rug: any) => (
                      <div className="space-y-1">
                        {rug.sizes.slice(0, 2).map((s: any) => (
                          <p key={s.label} className="text-xs text-white/40">{s.label}</p>
                        ))}
                      </div>
                    )},
                    { label: "", render: (rug: any) => (
                      <button
                        onClick={() => addToCart(rug, rug.sizes[0])}
                        className="flex items-center justify-center gap-1 text-xs tracking-widest uppercase bg-gold text-black px-3 py-2 rounded-sm font-medium hover:bg-gold-light transition-all w-full"
                      >
                        <ShoppingBag className="w-3 h-3" /> Add to Cart
                      </button>
                    )},
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-white/5">
                      <td className="py-3 pr-4 text-xs text-white/30 uppercase tracking-wider">{row.label}</td>
                      {compare.map((rug) => (
                        <td key={rug.id} className="py-3 px-3 text-center">{row.render(rug)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
