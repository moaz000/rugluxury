"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import { Heart, Star, Shuffle, ArrowRight } from "lucide-react"

export default function CollectionPage() {
  const params = useParams()
  const { language, currency, toggleWishlist, toggleCompare, wishlist, compare, collections, products } = useStore()
  const collection = collections.find((c) => c.slug === params.slug)
  const collectionRugs = products.filter((r) => r.collection.toLowerCase().replace(/\s+/g, "-") === params.slug)

  if (!collection) {
    return (
      <div className="pt-28 text-center py-20">
        <p className="text-white/50 text-lg">Collection not found</p>
        <Link href="/products" className="text-gold text-sm mt-4 inline-block">Back to products</Link>
      </div>
    )
  }

  return (
    <div className="pt-24 lg:pt-28">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image src={collection.image} alt={collection.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-4"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">Collection</p>
          <h1 className="text-5xl lg:text-7xl font-serif text-white">{collection.name}</h1>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">{collection.description}</p>
        </motion.div>
      </section>

      {/* Products */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          {collectionRugs.map((rug, i) => (
            <motion.div
              key={rug.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/products/${rug.slug}`}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-3 bg-white/5">
                  <Image src={rug.images[0]} alt={rug.name} fill className="object-cover transition-all duration-700 group-hover:scale-110" />
                  {rug.isNew && <span className="absolute top-2 left-2 bg-gold text-black text-[10px] px-2 py-0.5 rounded-sm">New</span>}
                  <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all">
                    <button onClick={(e) => { e.preventDefault(); toggleWishlist(rug) }} className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20">
                      <Heart className="w-3.5 h-3.5 text-white" />
                    </button>
                    <button onClick={(e) => { e.preventDefault(); toggleCompare(rug) }} className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20">
                      <Shuffle className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                </div>
              </Link>
              <p className="text-[10px] text-white/30 tracking-widest uppercase">{rug.origin}</p>
              <h3 className="font-serif text-base text-white group-hover:text-gold transition-colors">
                <Link href={`/products/${rug.slug}`}>{rug.name}</Link>
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`w-3 h-3 ${j < rug.rating ? "text-gold fill-gold" : "text-white/10"}`} />
                ))}
                <span className="text-[10px] text-white/30 ml-1">({rug.reviews})</span>
              </div>
              <span className="font-serif text-base text-gold mt-1 block">{formatPrice(rug.price, currency)}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}
