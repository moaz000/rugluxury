"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import { Star, Heart, Shuffle, Minus, Plus, ChevronLeft, ChevronRight, Maximize2, RotateCw } from "lucide-react"

export default function ProductDetailPage() {
  const params = useParams()
  const { language, currency, addToCart, toggleWishlist, toggleCompare, wishlist, compare, products } = useStore()
  const rug = products.find((r) => r.slug === params.slug)

  const [selectedSize, setSelectedSize] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedImage, setSelectedImage] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [show360, setShow360] = useState(false)

  if (!rug) {
    return (
      <div className="pt-28 text-center py-20">
        <p className="text-white/50 text-lg">Product not found</p>
        <Link href="/products" className="text-gold text-sm mt-4 inline-block">Back to products</Link>
      </div>
    )
  }

  const size = rug.sizes[selectedSize]

  return (
    <div className="pt-24 lg:pt-28">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center gap-2 text-xs text-white/30">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gold transition-colors">Products</Link>
          <span>/</span>
          <span className="text-white/50">{rug.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Images */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-[4/5] overflow-hidden rounded-sm bg-white/5 group cursor-crosshair"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => setZoomed(false)}
            >
              <Image
                src={rug.images[selectedImage]}
                alt={rug.name}
                fill
                className={`object-cover transition-all duration-700 ${zoomed ? "scale-150" : "scale-100"}`}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Quick actions */}
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <button
                  onClick={() => toggleWishlist(rug)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    wishlist.find((r) => r.id === rug.id) ? "bg-gold text-black" : "bg-black/30 text-white hover:bg-black/50"
                  }`}
                >
                  <Heart className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleCompare(rug)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-all ${
                    compare.find((r) => r.id === rug.id) ? "bg-gold text-black" : "bg-black/30 text-white hover:bg-black/50"
                  }`}
                >
                  <Shuffle className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {rug.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-sm overflow-hidden border-2 transition-all ${
                    i === selectedImage ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
              <button
                onClick={() => setShow360(true)}
                className="w-20 h-20 rounded-sm border border-white/10 flex flex-col items-center justify-center gap-1 text-white/50 hover:text-gold hover:border-gold/30 transition-all"
              >
                <RotateCw className="w-5 h-5" />
                <span className="text-[9px] tracking-wider uppercase">360°</span>
              </button>
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6">
            <div>
              <p className="text-xs text-gold tracking-widest uppercase mb-2">{rug.origin} · {rug.material}</p>
              <h1 className="text-3xl lg:text-4xl font-serif text-white leading-tight">{rug.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < rug.rating ? "text-gold fill-gold" : "text-white/20"}`} />
                ))}
              </div>
              <span className="text-sm text-white/40">{rug.rating} · {rug.reviews} reviews</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              {rug.salePrice ? (
                <>
                  <span className="font-serif text-3xl text-gold">{formatPrice(rug.salePrice, currency)}</span>
                  <span className="font-serif text-xl text-white/30 line-through">{formatPrice(rug.price, currency)}</span>
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-sm">Save {formatPrice(rug.price - rug.salePrice, currency)}</span>
                </>
              ) : (
                <span className="font-serif text-3xl text-gold">{formatPrice(rug.price, currency)}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-white/50 leading-relaxed">{rug.description}</p>

            {/* Size Selector */}
            <div>
              <h3 className="text-sm text-white/40 uppercase tracking-wider mb-3">Select Size</h3>
              <div className="grid grid-cols-2 gap-2">
                {rug.sizes.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => { setSelectedSize(i); setQuantity(1) }}
                    className={`px-4 py-3 rounded-sm border text-left transition-all ${
                      i === selectedSize
                        ? "border-gold bg-gold/10"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <span className={`text-sm ${i === selectedSize ? "text-gold" : "text-white/70"}`}>{s.label}</span>
                    <span className={`block text-xs mt-0.5 ${i === selectedSize ? "text-gold/60" : "text-white/30"}`}>
                      {formatPrice(s.price, currency)}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-white/40 uppercase tracking-wider">Quantity</span>
              <div className="flex items-center border border-white/10 rounded-sm">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-white/50 hover:text-white transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 py-2 text-white border-x border-white/10 min-w-[3rem] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-white/50 hover:text-white transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => addToCart(rug, size, quantity)}
                className="flex-1 bg-gold text-black px-8 py-4 rounded-sm text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
              >
                Add to Cart — {formatPrice(size.price * quantity, currency)}
              </button>
            </div>

            {/* Features */}
            <div className="border-t border-white/5 pt-6">
              <h3 className="text-sm text-white/40 uppercase tracking-wider mb-3">Features</h3>
              <ul className="space-y-2">
                {rug.features.map((f, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-white/60">
                    <span className="w-1 h-1 rounded-full bg-gold" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* SKU & Tags */}
            <div className="text-xs text-white/30 space-y-1">
              <p>SKU: {rug.sku}</p>
              <p>Colors: {rug.colors.join(", ")}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 360 Modal */}
      <AnimatePresence>
        {show360 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={() => setShow360(false)}
          >
            <div className="relative w-full max-w-2xl aspect-square mx-4" onClick={(e) => e.stopPropagation()}>
              <Image src={rug.images[0]} alt="" fill className="object-contain" />
              <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/30 text-sm">
                Drag to rotate 360° (simulated view)
              </p>
            </div>
            <button
              onClick={() => setShow360(false)}
              className="absolute top-4 right-4 text-white/50 hover:text-white"
            >
              Close
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
