"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import type { Rug } from "@/lib/types"
import { Plus, Search, Edit3, Trash2, X, Check, Star } from "lucide-react"

export default function AdminProducts() {
  const { language, currency, products, fetchProducts, addProduct, updateProduct, deleteProduct } = useStore()
  const [search, setSearch] = useState("")
  useEffect(() => { fetchProducts() }, [fetchProducts])
  const [showModal, setShowModal] = useState(false)
  const [editing, setEditing] = useState<Rug | null>(null)

  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.sku.toLowerCase().includes(search.toLowerCase())
  )

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      deleteProduct(id)
    }
  }

  const readForm = () => ({
    name: (document.getElementById("p-name") as HTMLInputElement)?.value || "New Rug",
    nameAr: (document.getElementById("p-name-ar") as HTMLInputElement)?.value || "",
    price: Number((document.getElementById("p-price") as HTMLInputElement)?.value) || 0,
    category: (document.getElementById("p-category") as HTMLInputElement)?.value || "",
    image: (document.getElementById("p-image") as HTMLInputElement)?.value || "",
    collection: (document.getElementById("p-collection") as HTMLInputElement)?.value || "",
    inStock: (document.getElementById("p-stock") as HTMLInputElement)?.checked || true,
  })

  const handleSave = () => {
    const form = readForm()
    if (editing) {
      updateProduct(editing.id, {
        name: form.name,
        nameAr: form.nameAr,
        slug: form.name.toLowerCase().replace(/\s+/g, "-"),
        price: form.price,
        images: form.image ? [form.image] : editing.images,
        category: form.category,
        collection: form.collection,
        inStock: form.inStock,
      })
    } else {
      const newProduct: Rug = {
        id: `rug-${Date.now()}`,
        name: form.name,
        nameAr: form.nameAr,
        slug: form.name.toLowerCase().replace(/\s+/g, "-"),
        price: form.price,
        images: form.image ? [form.image] : [],
        category: form.category,
        collection: form.collection,
        style: "",
        material: "",
        origin: "",
        colors: [],
        sizes: [{ label: "4' x 6'", width: 4, height: 6, price: form.price }],
        description: "",
        descriptionAr: "",
        features: [],
        isNew: true,
        isBestSeller: false,
        isCustomizable: false,
        rating: 0,
        reviews: 0,
        inStock: form.inStock,
        sku: `RUG-${String(products.length + 1).padStart(3, "0")}`,
      }
      addProduct(newProduct)
    }
    setShowModal(false)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif text-white">{t("admin.products", language)}</h1>
        <button
          onClick={() => { setEditing(null); setShowModal(true) }}
          className="flex items-center gap-2 bg-gold text-black px-4 py-2 rounded-sm text-sm font-medium hover:bg-gold-light transition-all"
        >
          <Plus className="w-4 h-4" />
          {t("admin.addProduct", language)}
        </button>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("admin.search", language)}
          className="w-full bg-white/5 border border-white/10 rounded-sm pl-10 pr-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors"
        />
      </div>

      <div className="bg-white/5 rounded-lg border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Product</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.category", language)}</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.price", language)}</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.stock", language)}</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Rating</th>
                <th className="text-right px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.actions", language)}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 lg:px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-sm bg-white/5 overflow-hidden shrink-0">
                        {product.images[0] && (
                          <Image src={product.images[0]} alt={product.name} width={40} height={40} className="object-cover w-full h-full" />
                        )}
                      </div>
                      <div>
                        <p className="text-white/80 font-medium">{product.name}</p>
                        <p className="text-xs text-white/40">SKU: {product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 lg:px-6 py-3 text-white/60">{product.category}</td>
                  <td className="px-4 lg:px-6 py-3">
                    <span className="text-gold font-serif">{formatPrice(product.salePrice || product.price, currency)}</span>
                    {product.salePrice && (
                      <span className="text-xs text-white/30 line-through ml-2">{formatPrice(product.price, currency)}</span>
                    )}
                  </td>
                  <td className="px-4 lg:px-6 py-3">
                    <span className={`text-xs px-2 py-1 rounded-sm ${product.inStock ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"}`}>
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                  <td className="px-4 lg:px-6 py-3">
                    <div className="flex items-center gap-1 text-yellow-400">
                      <Star className="w-3 h-3 fill-current" />
                      <span className="text-white/60 text-xs">{product.rating}</span>
                    </div>
                  </td>
                  <td className="px-4 lg:px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => { setEditing(product); setShowModal(true) }}
                        className="p-1.5 rounded-sm text-white/40 hover:text-gold hover:bg-gold/10 transition-all"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-1.5 rounded-sm text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-white/40">No products found.</div>}
      </div>

      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-950 rounded-lg border border-white/10 w-full max-w-lg max-h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <h2 className="font-serif text-lg text-white">
                  {editing ? t("admin.editProduct", language) : t("admin.addProduct", language)}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.productName", language)}</label>
                  <input id="p-name" type="text" defaultValue={editing?.name || ""} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Name (Arabic)</label>
                  <input id="p-name-ar" type="text" defaultValue={editing?.nameAr || ""} dir="rtl" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.price", language)} ($)</label>
                    <input id="p-price" type="number" defaultValue={editing?.price || ""} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.category", language)}</label>
                    <input id="p-category" type="text" defaultValue={editing?.category || ""} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Image URL</label>
                  <input id="p-image" type="text" defaultValue={editing?.images[0] || ""} placeholder="https://images.unsplash.com/..." className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Collection</label>
                  <input id="p-collection" type="text" defaultValue={editing?.collection || ""} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div className="flex items-center gap-2">
                  <input id="p-stock" type="checkbox" defaultChecked={editing?.inStock ?? true} className="accent-gold" />
                  <label htmlFor="p-stock" className="text-sm text-white/70">{t("admin.stock", language)}</label>
                </div>
                <button
                  onClick={handleSave}
                  className="w-full bg-gold text-black px-4 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-light transition-all"
                >
                  <Check className="w-4 h-4 inline mr-1.5" />
                  {editing ? t("admin.editProduct", language) : t("admin.addProduct", language)}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
