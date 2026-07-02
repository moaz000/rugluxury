"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { ArrowRight } from "lucide-react"

export default function AboutPage() {
  const { language } = useStore()

  return (
    <div className="pt-24 lg:pt-28">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1920"
          alt="Our Story"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-4"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">Since 1965</p>
          <h1 className="text-5xl lg:text-7xl font-serif text-white">Our Story</h1>
        </motion.div>
      </section>

      {/* Content */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8 text-lg text-white/60 leading-relaxed"
          >
            <p>
              RugLuxury was born from a passion for exceptional craftsmanship and an appreciation for the art of rug-making that spans centuries. Our journey began in 1965 when our founder, a master weaver from a long line of Persian artisans, set out to bring the world&apos;s finest rugs to discerning clients around the globe.
            </p>
            <p>
              Today, we work directly with master weavers and artisan cooperatives across Persia, Turkey, Morocco, India, and beyond. Each rug in our collection represents hundreds — sometimes thousands — of hours of meticulous handwork, using techniques that have been passed down through generations.
            </p>
            <p>
              We believe a rug is more than a floor covering. It is a piece of art, a cultural artifact, and an heirloom that will be treasured for generations. Every rug we sell comes with a certificate of authenticity and our unconditional guarantee of quality.
            </p>
          </motion.div>

          {/* Values */}
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {[
              { title: "Authenticity", desc: "Every rug is rigorously vetted and certified" },
              { title: "Craftsmanship", desc: "Working with the world's master weavers" },
              { title: "Sustainability", desc: "Ethical sourcing and eco-friendly practices" },
            ].map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 glass-card rounded-sm"
              >
                <h3 className="font-serif text-xl text-gold mb-3">{v.title}</h3>
                <p className="text-white/50 text-sm">{v.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 bg-gold text-black px-8 py-3.5 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
            >
              Explore Our Collection <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
