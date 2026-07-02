"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import { ArrowRight, Ruler, Palette, Grid3X3, MapPin } from "lucide-react"

const steps = [
  { icon: Ruler, title: "Choose Dimensions", desc: "Select your exact size requirements" },
  { icon: Palette, title: "Pick Colors", desc: "Choose from our palette of 100+ colors" },
  { icon: Grid3X3, title: "Select Pattern", desc: "Traditional, geometric, or custom design" },
  { icon: MapPin, title: "Choose Material", desc: "Silk, wool, or custom blends" },
]

export default function CustomRugPage() {
  const { language, currency } = useStore()
  const [step, setStep] = useState(0)
  const [width, setWidth] = useState(6)
  const [height, setHeight] = useState(9)
  const [material, setMaterial] = useState("Silk")
  const [style, setStyle] = useState("Traditional")
  const [color, setColor] = useState("Ivory")

  const basePrice = material === "Silk" ? 800 : material === "Wool & Silk" ? 600 : 400
  const estimatedPrice = basePrice * width * height

  return (
    <div className="pt-24 lg:pt-28">
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600166898405-da9535204843?w=1920"
          alt="Custom rugs"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center px-4"
        >
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">Bespoke</p>
          <h1 className="text-4xl lg:text-6xl font-serif text-white">Custom Rug Builder</h1>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Steps */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`text-center p-6 rounded-sm border transition-all ${
                step === i ? "border-gold bg-gold/5" : "border-white/5"
              }`}
            >
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                step === i ? "bg-gold text-black" : "bg-white/5 text-white/30"
              }`}>
                <s.icon className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg text-white mb-1">{s.title}</h3>
              <p className="text-xs text-white/40">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Builder Form */}
          <div className="space-y-8">
            {/* Dimensions */}
            <div>
              <h3 className="font-serif text-xl text-gold mb-4">Dimensions</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Width (ft)</label>
                  <input
                    type="range"
                    min={2}
                    max={20}
                    value={width}
                    onChange={(e) => setWidth(Number(e.target.value))}
                    className="w-full accent-gold"
                  />
                  <span className="text-sm text-white">{width} ft</span>
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Length (ft)</label>
                  <input
                    type="range"
                    min={3}
                    max={30}
                    value={height}
                    onChange={(e) => setHeight(Number(e.target.value))}
                    className="w-full accent-gold"
                  />
                  <span className="text-sm text-white">{height} ft</span>
                </div>
              </div>
              <p className="text-sm text-white/30 mt-2">{width}' x {height}' = {width * height} sq ft</p>
            </div>

            {/* Material */}
            <div>
              <h3 className="font-serif text-xl text-gold mb-4">Material</h3>
              <div className="grid grid-cols-3 gap-2">
                {["Silk", "Wool & Silk", "Wool"].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMaterial(m)}
                    className={`px-4 py-3 rounded-sm border text-sm transition-all ${
                      material === m ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-white/50 hover:border-white/30"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div>
              <h3 className="font-serif text-xl text-gold mb-4">Style</h3>
              <div className="grid grid-cols-2 gap-2">
                {["Traditional", "Contemporary", "Geometric", "Minimalist", "Tribal", "Abstract"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStyle(s)}
                    className={`px-4 py-3 rounded-sm border text-sm transition-all ${
                      style === s ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-white/50 hover:border-white/30"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Primary Color */}
            <div>
              <h3 className="font-serif text-xl text-gold mb-4">Primary Color</h3>
              <div className="flex flex-wrap gap-3">
                {["Ivory", "Gold", "Navy", "Burgundy", "Charcoal", "Beige", "Cream", "Terracotta", "Sage", "Dusty Rose"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={`px-4 py-2 rounded-sm border text-xs transition-all ${
                      color === c ? "border-gold bg-gold/10 text-gold" : "border-white/10 text-white/50 hover:border-white/30"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Submit */}
            <button className="w-full bg-gold text-black py-4 rounded-sm text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all">
              Request Quote — Est. {formatPrice(estimatedPrice, currency)}
            </button>
            <p className="text-xs text-white/30 text-center">
              Final price will be confirmed by our design consultant within 24 hours.
            </p>
          </div>

          {/* Preview */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden bg-white/5">
              <Image
                src="https://images.unsplash.com/photo-1600166898405-da9535204843?w=800"
                alt="Custom rug preview"
                fill
                className="object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-serif text-gold">{width}' x {height}'</p>
                  <p className="text-sm text-white/50 mt-2">{material} · {style}</p>
                  <p className="text-xs text-white/30 mt-1">{color}</p>
                  <p className="font-serif text-3xl text-gold mt-4">{formatPrice(estimatedPrice, currency)}</p>
                  <p className="text-[10px] text-white/30 tracking-wider mt-1">Estimated Price</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
