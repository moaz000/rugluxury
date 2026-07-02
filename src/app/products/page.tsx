"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { Search, SlidersHorizontal, X, Heart, Star, Shuffle, ChevronDown } from "lucide-react"

const colors = ["Gold", "Ivory", "Navy", "Beige", "Cream", "Burgundy", "Red", "Charcoal", "Gray", "Sand", "Amber", "Terracotta"]
const styles = ["Traditional", "Tribal", "Contemporary", "Minimalist", "Geometric"]
const materials = ["Silk", "Wool", "Wool & Silk", "Shag", "Flatweave", "Kilim", "Cotton & Wool"]
const origins = ["Persia", "Morocco", "India", "Turkey", "Egypt"]
const sizeRanges = ["2' x 3'", "3' x 5'", "4' x 6'", "6' x 9'", "8' x 10'", "10' x 14'"]

export default function ProductsPage() {
  const { language, currency, toggleWishlist, toggleCompare, wishlist, compare, products: rugs } = useStore()
  const [search, setSearch] = useState("")
  const [selectedColors, setSelectedColors] = useState<string[]>([])
  const [selectedStyles, setSelectedStyles] = useState<string[]>([])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [selectedOrigins, setSelectedOrigins] = useState<string[]>([])
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000])
  const [sortBy, setSortBy] = useState("featured")
  const [showFilters, setShowFilters] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filtered = useMemo(() => {
    let result = [...rugs]

    if (search) {
      const q = search.toLowerCase()
      result = result.filter((r) => r.name.toLowerCase().includes(q) || r.origin.toLowerCase().includes(q))
    }
    if (selectedColors.length) {
      result = result.filter((r) => r.colors.some((c) => selectedColors.includes(c)))
    }
    if (selectedStyles.length) {
      result = result.filter((r) => selectedStyles.includes(r.style))
    }
    if (selectedMaterials.length) {
      result = result.filter((r) => selectedMaterials.includes(r.material))
    }
    if (selectedOrigins.length) {
      result = result.filter((r) => selectedOrigins.includes(r.origin))
    }
    result = result.filter((r) => r.price >= priceRange[0] && r.price <= priceRange[1])

    if (sortBy === "price-asc") result.sort((a, b) => a.price - b.price)
    else if (sortBy === "price-desc") result.sort((a, b) => b.price - a.price)
    else if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating)
    else if (sortBy === "newest") result.sort((a, b) => (a.isNew ? -1 : 1))

    return result
  }, [search, selectedColors, selectedStyles, selectedMaterials, selectedOrigins, selectedSizes, priceRange, sortBy])

  const toggleFilter = (arr: string[], val: string, setter: (v: string[]) => void) => {
    setter(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val])
  }

  const clearFilters = () => {
    setSelectedColors([])
    setSelectedStyles([])
    setSelectedMaterials([])
    setSelectedOrigins([])
    setSelectedSizes([])
    setPriceRange([0, 50000])
    setSearch("")
  }

  return (
    <div className="pt-24 lg:pt-28">
      {/* Hero Banner */}
      <div className="relative h-48 lg:h-64 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600166898405-da9535204843?w=1920"
          alt="All rugs"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/80 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-gold text-sm tracking-[0.3em] uppercase mb-2">Collection</p>
            <h1 className="text-4xl lg:text-6xl font-serif text-white">All Rugs</h1>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 text-sm text-white/60 hover:text-gold transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {[selectedColors, selectedStyles, selectedMaterials, selectedOrigins].some((a) => a.length > 0) && (
                <span className="w-5 h-5 rounded-full bg-gold text-black text-[10px] flex items-center justify-center font-medium">
                  {selectedColors.length + selectedStyles.length + selectedMaterials.length + selectedOrigins.length}
                </span>
              )}
            </button>
            <p className="text-sm text-white/30">{filtered.length} products</p>
          </div>

          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden lg:flex items-center gap-2 border-b border-white/10 pb-1">
              <Search className="w-4 h-4 text-white/30" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("search.placeholder", language)}
                className="bg-transparent text-sm text-white placeholder-white/20 outline-none w-40"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-sm text-white/60 border border-white/10 rounded-sm px-3 py-1.5 outline-none focus:border-gold/50"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest</option>
            </select>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <motion.aside
            initial={false}
            animate={{ width: showFilters ? 260 : 0, opacity: showFilters ? 1 : 0 }}
            className="flex-shrink-0 overflow-hidden hidden lg:block"
          >
            <div className="w-[260px] space-y-6 pr-4">
              {/* Active filters */}
              {[selectedColors, selectedStyles, selectedMaterials, selectedOrigins].some((a) => a.length > 0) && (
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-white/40 uppercase tracking-wider">Active Filters</span>
                    <button onClick={clearFilters} className="text-xs text-gold hover:text-gold-light">Clear all</button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[...selectedColors, ...selectedStyles, ...selectedMaterials, ...selectedOrigins].map((f) => (
                      <span
                        key={f}
                        className="flex items-center gap-1 text-[11px] bg-white/5 text-white/70 px-2 py-1 rounded-sm"
                      >
                        {f}
                        <X className="w-3 h-3 cursor-pointer" onClick={() => {
                          if (selectedColors.includes(f)) toggleFilter(selectedColors, f, setSelectedColors)
                          if (selectedStyles.includes(f)) toggleFilter(selectedStyles, f, setSelectedStyles)
                          if (selectedMaterials.includes(f)) toggleFilter(selectedMaterials, f, setSelectedMaterials)
                          if (selectedOrigins.includes(f)) toggleFilter(selectedOrigins, f, setSelectedOrigins)
                        }} />
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Color Filter */}
              <div>
                <h4 className="text-xs text-white/40 uppercase tracking-wider mb-3">{t("filter.color", language)}</h4>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => toggleFilter(selectedColors, color, setSelectedColors)}
                      className={`text-[11px] px-3 py-1.5 rounded-sm border transition-all ${
                        selectedColors.includes(color)
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-white/10 text-white/50 hover:border-white/30"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>

              {/* Style Filter */}
              <div>
                <h4 className="text-xs text-white/40 uppercase tracking-wider mb-3">{t("filter.style", language)}</h4>
                <div className="flex flex-wrap gap-2">
                  {styles.map((style) => (
                    <button
                      key={style}
                      onClick={() => toggleFilter(selectedStyles, style, setSelectedStyles)}
                      className={`text-[11px] px-3 py-1.5 rounded-sm border transition-all ${
                        selectedStyles.includes(style)
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-white/10 text-white/50 hover:border-white/30"
                      }`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Filter */}
              <div>
                <h4 className="text-xs text-white/40 uppercase tracking-wider mb-3">{t("filter.material", language)}</h4>
                <div className="flex flex-wrap gap-2">
                  {materials.map((material) => (
                    <button
                      key={material}
                      onClick={() => toggleFilter(selectedMaterials, material, setSelectedMaterials)}
                      className={`text-[11px] px-3 py-1.5 rounded-sm border transition-all ${
                        selectedMaterials.includes(material)
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-white/10 text-white/50 hover:border-white/30"
                      }`}
                    >
                      {material}
                    </button>
                  ))}
                </div>
              </div>

              {/* Origin Filter */}
              <div>
                <h4 className="text-xs text-white/40 uppercase tracking-wider mb-3">{t("filter.origin", language)}</h4>
                <div className="flex flex-wrap gap-2">
                  {origins.map((origin) => (
                    <button
                      key={origin}
                      onClick={() => toggleFilter(selectedOrigins, origin, setSelectedOrigins)}
                      className={`text-[11px] px-3 py-1.5 rounded-sm border transition-all ${
                        selectedOrigins.includes(origin)
                          ? "border-gold bg-gold/10 text-gold"
                          : "border-white/10 text-white/50 hover:border-white/30"
                      }`}
                    >
                      {origin}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Product Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-white/30 text-lg">No rugs found matching your criteria.</p>
                <button onClick={clearFilters} className="text-gold text-sm mt-4 hover:text-gold-light">Clear filters</button>
              </div>
            ) : (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {filtered.map((rug, i) => (
                  <motion.div
                    key={rug.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="group relative"
                  >
                    <Link href={`/products/${rug.slug}`}>
                      <div className="relative aspect-[3/4] overflow-hidden rounded-sm mb-3 bg-white/5">
                        <Image
                          src={rug.images[0]}
                          alt={rug.name}
                          fill
                          className="object-cover transition-all duration-700 group-hover:scale-110"
                          sizes="(max-width: 768px) 50vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                        {rug.salePrice && (
                          <span className="absolute top-2 left-2 bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-sm">
                            Sale
                          </span>
                        )}
                        <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                          <button onClick={(e) => { e.preventDefault(); toggleWishlist(rug) }} className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm ${wishlist.find((r) => r.id === rug.id) ? "bg-gold text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
                            <Heart className="w-3.5 h-3.5" />
                          </button>
                          <button onClick={(e) => { e.preventDefault(); toggleCompare(rug) }} className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm ${compare.find((r) => r.id === rug.id) ? "bg-gold text-black" : "bg-white/10 text-white hover:bg-white/20"}`}>
                            <Shuffle className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </Link>
                    <p className="text-[10px] text-white/30 tracking-widest uppercase">{rug.origin}</p>
                    <h3 className="font-serif text-base lg:text-lg text-white group-hover:text-gold transition-colors">
                      <Link href={`/products/${rug.slug}`}>{rug.name}</Link>
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`w-3 h-3 ${i < rug.rating ? "text-gold fill-gold" : "text-white/10"}`} />
                      ))}
                      <span className="text-[10px] text-white/30 ml-1">({rug.reviews})</span>
                    </div>
                    <span className="font-serif text-base text-gold mt-1 block">{formatPrice(rug.price, currency)}</span>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
