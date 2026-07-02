"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { testimonials, inspirationImages } from "@/lib/data"
import { formatPrice } from "@/lib/utils"
import { ArrowRight, Star, Heart, Shuffle, Shield, Truck, Award, RefreshCw, Camera } from "lucide-react"

export default function HomePage() {
  const { language, currency, products: rugs, collections } = useStore()

  return (
    <div className="overflow-hidden">
      <HeroSection lang={language} currency={currency} />
      <BrandStory lang={language} />
      <FeaturedCollections lang={language} collections={collections} />
      <BestSellers lang={language} currency={currency} rugs={rugs} />
      <NewArrivals lang={language} currency={currency} rugs={rugs} />
      <CustomMadeSection lang={language} />
      <InteriorInspiration />
      <DesignerPicks lang={language} currency={currency} rugs={rugs} />
      <AIRecommendation lang={language} currency={currency} rugs={rugs} />
      <TestimonialsSection lang={language} />
      <CraftsmanshipSection lang={language} />
      <RoomVisualizer lang={language} />
      <FeaturesSection lang={language} />
      <GlobalShippingSection lang={language} />
      <InstagramGallery lang={language} />
    </div>
  )
}

/* ══════════════════════════════════════════════════════════════
   HERO SECTION
   ══════════════════════════════════════════════════════════════ */
function HeroSection({ lang, currency }: { lang: any; currency: any }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <motion.div style={{ scale }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600166898405-da9535204843?w=1920&q=90"
          alt="Luxury rug"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-gold text-sm tracking-[0.3em] uppercase mb-6 font-medium"
        >
          Since 1965
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-[1.1] mb-6"
        >
          {lang === "en" ? (
            <>
              Where Art Meets <span className="text-gold">the Floor</span>
            </>
          ) : (
            t("hero.title", lang)
          )}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-white/60 text-lg max-w-2xl mx-auto mb-10 font-light leading-relaxed"
        >
          {t("hero.subtitle", lang)}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 bg-gold text-black px-8 py-3.5 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
          >
            {t("hero.cta", lang)}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="/custom-rug"
            className="inline-flex items-center gap-2 border border-white/20 text-white px-8 py-3.5 rounded-full text-sm tracking-widest uppercase hover:border-gold hover:text-gold transition-all"
          >
            {t("hero.custom", lang)}
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   BRAND STORY
   ══════════════════════════════════════════════════════════════ */
function BrandStory({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative">
              <div className="aspect-[4/5] relative overflow-hidden rounded-sm">
                <Image
                  src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800"
                  alt="Craftsmanship"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-1000"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-gold/10 rounded-sm flex items-center justify-center border border-gold/20 backdrop-blur-sm">
                <div className="text-center">
                  <p className="font-serif text-4xl text-gold">60+</p>
                  <p className="text-xs text-white/50 tracking-wider uppercase mt-1">Years of Excellence</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">
              {t("brand.subtitle", lang)}
            </p>
            <h2 className="text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
              {t("brand.title", lang)}
            </h2>
            <p className="text-white/50 leading-relaxed mb-8 text-lg font-light">
              {t("brand.desc", lang)}
            </p>
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-gold text-sm tracking-widest uppercase hover:text-gold-light transition-colors"
            >
              Discover Our Story
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   FEATURED COLLECTIONS
   ══════════════════════════════════════════════════════════════ */
function FeaturedCollections({ lang, collections }: { lang: any; collections: any[] }) {
  return (
    <section className="relative py-24 lg:py-32 px-4 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Curated</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">
            {t("collections.title", lang)}
          </h2>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {collections.map((collection, i) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <Link href={`/collections/${collection.slug}`} className="group block relative overflow-hidden rounded-sm aspect-[16/10]">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <h3 className="font-serif text-2xl lg:text-3xl text-white mb-1 group-hover:text-gold transition-colors">
                    {collection.name}
                  </h3>
                  <p className="text-white/50 text-sm">{collection.count} Pieces</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   BEST SELLERS
   ══════════════════════════════════════════════════════════════ */
function BestSellers({ lang, currency, rugs }: { lang: any; currency: any; rugs: any[] }) {
  const bestSellers = rugs.filter((r) => r.isBestSeller)

  return (
    <section className="relative py-24 lg:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Best Selling</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-white">
              {t("bestsellers.title", lang)}
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden lg:flex items-center gap-2 text-sm text-white/50 hover:text-gold transition-colors tracking-wider"
          >
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {bestSellers.map((rug, i) => (
            <RugCard key={rug.id} rug={rug} index={i} lang={lang} currency={currency} />
          ))}
        </div>

        <div className="mt-8 text-center lg:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-sm text-gold hover:text-gold-light transition-colors tracking-wider"
          >
            View All Best Sellers <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   NEW ARRIVALS
   ══════════════════════════════════════════════════════════════ */
function NewArrivals({ lang, currency, rugs }: { lang: any; currency: any; rugs: any[] }) {
  const newRugs = rugs.filter((r) => r.isNew)

  return (
    <section className="relative py-24 lg:py-32 px-4 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Fresh</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">
            {t("newarrivals.title", lang)}
          </h2>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {newRugs.map((rug, i) => (
            <RugCard key={rug.id} rug={rug} index={i} lang={lang} currency={currency} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   PRODUCT CARD (Reusable)
   ══════════════════════════════════════════════════════════════ */
function RugCard({ rug, index, lang, currency }: { rug: any; index: number; lang: any; currency: any }) {
  const { toggleWishlist, toggleCompare, wishlist, compare } = useStore()
  const isWishlisted = wishlist.find((r) => r.id === rug.id)
  const isCompared = compare.find((r) => r.id === rug.id)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group relative"
    >
      <Link href={`/products/${rug.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-4 bg-white/5">
          <Image
            src={rug.images[0]}
            alt={rug.name}
            fill
            className="object-cover transition-all duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {rug.isNew && (
              <span className="bg-gold text-black text-[10px] tracking-widest uppercase px-2 py-1 rounded-sm font-medium">
                New
              </span>
            )}
            {rug.salePrice && (
              <span className="bg-red-500/90 text-white text-[10px] tracking-widest uppercase px-2 py-1 rounded-sm">
                Sale
              </span>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <button
              onClick={(e) => { e.preventDefault(); toggleWishlist(rug) }}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                isWishlisted ? "bg-gold text-black" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Heart className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => { e.preventDefault(); toggleCompare(rug) }}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${
                isCompared ? "bg-gold text-black" : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Shuffle className="w-4 h-4" />
            </button>
          </div>

          {/* Quick view */}
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <span className="block w-full text-center text-xs tracking-widest uppercase bg-gold text-black py-2.5 rounded-sm font-medium">
              Quick View
            </span>
          </div>
        </div>
      </Link>

      <div className="space-y-1">
        <p className="text-[11px] text-white/30 tracking-widest uppercase">{rug.origin}</p>
        <h3 className="font-serif text-lg text-white group-hover:text-gold transition-colors">
          <Link href={`/products/${rug.slug}`}>{rug.name}</Link>
        </h3>
        <div className="flex items-center gap-2 text-xs text-white/40">
          <div className="flex items-center">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`w-3 h-3 ${i < rug.rating ? "text-gold fill-gold" : "text-white/20"}`} />
            ))}
          </div>
          <span>({rug.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          {rug.salePrice ? (
            <>
              <span className="font-serif text-xl text-gold">{formatPrice(rug.salePrice, currency)}</span>
              <span className="text-sm text-white/30 line-through">{formatPrice(rug.price, currency)}</span>
            </>
          ) : (
            <span className="font-serif text-xl text-gold">{formatPrice(rug.price, currency)}</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* ══════════════════════════════════════════════════════════════
   CUSTOM MADE RUGS
   ══════════════════════════════════════════════════════════════ */
function CustomMadeSection({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1600166898405-da9535204843?w=1920"
          alt="Custom rug making"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">Bespoke</p>
          <h2 className="text-4xl lg:text-6xl font-serif text-white leading-tight mb-6">
            {t("custom.title", lang)}
          </h2>
          <p className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            {t("custom.desc", lang)}
          </p>
          <Link
            href="/custom-rug"
            className="group inline-flex items-center gap-2 bg-gold text-black px-10 py-4 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
          >
            {t("custom.cta", lang)}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   INTERIOR INSPIRATION
   ══════════════════════════════════════════════════════════════ */
function InteriorInspiration() {
  return (
    <section className="relative py-24 lg:py-32 px-4 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Inspiration</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">Interior Inspiration</h2>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>
      </div>

      <div className="overflow-hidden">
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="flex gap-4 w-max"
        >
          {[...inspirationImages, ...inspirationImages].map((img, i) => (
            <div key={i} className="relative w-[300px] lg:w-[400px] aspect-[4/5] flex-shrink-0 overflow-hidden rounded-sm">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   DESIGNER PICKS
   ══════════════════════════════════════════════════════════════ */
function DesignerPicks({ lang, currency, rugs }: { lang: any; currency: any; rugs: any[] }) {
  const picks = rugs.slice(0, 3)

  return (
    <section className="relative py-24 lg:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Curated By Experts</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">{t("designer.title", lang)}</h2>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {picks.map((rug, i) => (
            <motion.div
              key={rug.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group relative"
            >
              <Link href={`/products/${rug.slug}`}>
                <div className="relative aspect-[16/12] overflow-hidden rounded-sm mb-4">
                  <Image
                    src={rug.images[0]}
                    alt={rug.name}
                    fill
                    className="object-cover transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <p className="text-[11px] text-gold tracking-widest uppercase mb-1">{rug.origin}</p>
                <h3 className="font-serif text-xl text-white group-hover:text-gold transition-colors">{rug.name}</h3>
                <p className="font-serif text-lg text-gold mt-1">{formatPrice(rug.price, currency)}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   AI RECOMMENDATION
   ══════════════════════════════════════════════════════════════ */
function AIRecommendation({ lang, currency, rugs }: { lang: any; currency: any; rugs: any[] }) {
  const recommended = rugs.slice(0, 4)

  return (
    <section className="relative py-24 lg:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-gold/[0.02] to-black pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">AI Powered</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">Curated for You</h2>
          <p className="text-white/40 mt-3 max-w-xl mx-auto">
            Our AI analyzes your style preferences to recommend the perfect rugs for your space
          </p>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {recommended.map((rug, i) => (
            <motion.div
              key={rug.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <Link href={`/products/${rug.slug}`}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-3 bg-white/5">
                  <Image src={rug.images[0]} alt={rug.name} fill className="object-cover transition-all duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
              <p className="text-[10px] text-gold tracking-widest uppercase">{rug.origin}</p>
              <h3 className="font-serif text-sm lg:text-base text-white group-hover:text-gold transition-colors">
                <Link href={`/products/${rug.slug}`}>{rug.name}</Link>
              </h3>
              <div className="flex items-center gap-1 mt-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className={`w-3 h-3 ${j < rug.rating ? "text-gold fill-gold" : "text-white/10"}`} />
                ))}
              </div>
              <span className="font-serif text-sm text-gold mt-1 block">{formatPrice(rug.price, currency)}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 border border-gold/30 text-gold px-6 py-2.5 rounded-full text-sm tracking-widest uppercase hover:bg-gold/10 transition-all"
          >
            Get Personalized Recommendations <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   TESTIMONIALS
   ══════════════════════════════════════════════════════════════ */
function TestimonialsSection({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 px-4 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Testimonials</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">{t("testimonials.title", lang)}</h2>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass-card rounded-sm p-6 lg:p-8"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-white/60 text-sm leading-relaxed mb-6 italic">
                &ldquo;{t.content}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden relative">
                  <Image src={t.image} alt={t.name} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-white/40 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   CRAFTSMANSHIP
   ══════════════════════════════════════════════════════════════ */
function CraftsmanshipSection({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 px-4 bg-white/[0.02]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">Heritage</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
              {t("craftsmanship.title", lang)}
            </h2>
            <p className="text-white/50 leading-relaxed mb-8 text-lg font-light">
              {t("craftsmanship.desc", lang)}
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "200+", label: "Master Artisans" },
                { value: "15", label: "Countries Sourced" },
                { value: "10K+", label: "Happy Clients" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="font-serif text-3xl text-gold">{stat.value}</p>
                  <p className="text-xs text-white/40 tracking-wider uppercase mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <div className="aspect-square relative overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800"
                alt="Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   ROOM VISUALIZER
   ══════════════════════════════════════════════════════════════ */
function RoomVisualizer({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1920"
          alt="Room visualization"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/85" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-4 font-medium">Augmented Reality</p>
            <h2 className="text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
              Visualize Rugs in Your Space
            </h2>
            <p className="text-white/50 text-lg leading-relaxed mb-8">
              Upload a photo of your room and see how our rugs look in your space before you buy. Our AI-powered room visualizer gives you photorealistic previews instantly.
            </p>

            <div className="glass-card rounded-sm p-6 inline-block">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0">
                  <Camera className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Upload Room Photo</p>
                  <p className="text-white/40 text-xs mt-0.5">Drag & drop or click to browse</p>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3 text-xs text-white/30">
              <span>Works with any room</span>
              <span className="w-px h-3 bg-white/10" />
              <span>Instant preview</span>
              <span className="w-px h-3 bg-white/10" />
              <span>Photorealistic quality</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-sm overflow-hidden relative">
              <Image
                src="https://images.unsplash.com/photo-1600166898405-da9535204843?w=800"
                alt="Room preview"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass rounded-full px-6 py-3 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-sm text-white">AI Analyzing Room...</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   FEATURES
   ══════════════════════════════════════════════════════════════ */
function FeaturesSection({ lang }: { lang: any }) {
  const features = [
    { icon: Shield, title: "Premium Quality", desc: "Rigorous quality control on every piece" },
    { icon: Truck, title: "White Glove Delivery", desc: "Complimentary worldwide shipping & installation" },
    { icon: Award, title: "Certificate of Authenticity", desc: "Every rug is certified and documented" },
    { icon: RefreshCw, title: "30-Day Return", desc: "Hassle-free returns within 30 days" },
  ]

  return (
    <section className="relative py-16 lg:py-20 px-4 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <feature.icon className="w-8 h-8 text-gold mx-auto mb-3" />
              <h4 className="font-serif text-lg text-white mb-1">{feature.title}</h4>
              <p className="text-white/40 text-xs tracking-wider">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   GLOBAL SHIPPING
   ══════════════════════════════════════════════════════════════ */
function GlobalShippingSection({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 px-4 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1920"
          alt="Global shipping"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto mb-6">
            <Truck className="w-8 h-8 text-gold" />
          </div>
          <h2 className="text-3xl lg:text-5xl font-serif text-white leading-tight mb-6">
            {t("shipping.title", lang)}
          </h2>
          <p className="text-white/50 text-lg leading-relaxed max-w-2xl mx-auto">
            {t("shipping.desc", lang)}
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════════
   INSTAGRAM GALLERY
   ══════════════════════════════════════════════════════════════ */
function InstagramGallery({ lang }: { lang: any }) {
  return (
    <section className="relative py-24 lg:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">@rugluxury</p>
          <h2 className="text-4xl lg:text-5xl font-serif text-white">{t("instagram.title", lang)}</h2>
          <p className="text-white/40 mt-2 text-sm">{t("instagram.desc", lang)}</p>
        </motion.div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2 lg:gap-3">
          {inspirationImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative aspect-square overflow-hidden rounded-sm group cursor-pointer"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-all duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center">
                <InstagramIcon className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
    </svg>
  )
}
