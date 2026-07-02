"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import type { Collection } from "@/lib/types"
import { Plus, Edit3, Trash2, X, Check } from "lucide-react"

export default function AdminCollections() {
  const { language, collections, fetchCollections, addCollection, updateCollection, deleteCollection } = useStore()
  const [showModal, setShowModal] = useState(false)
  useEffect(() => { fetchCollections() }, [fetchCollections])
  const [editing, setEditing] = useState<Collection | null>(null)

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this collection?")) {
      deleteCollection(id)
    }
  }

  const readForm = () => ({
    name: (document.getElementById("c-name") as HTMLInputElement)?.value || "New Collection",
    nameAr: (document.getElementById("c-name-ar") as HTMLInputElement)?.value || "",
    description: (document.getElementById("c-desc") as HTMLTextAreaElement)?.value || "",
    image: (document.getElementById("c-image") as HTMLInputElement)?.value || "",
  })

  const handleSave = () => {
    const form = readForm()
    if (editing) {
      updateCollection(editing.id, {
        name: form.name,
        nameAr: form.nameAr,
        slug: form.name.toLowerCase().replace(/\s+/g, "-"),
        description: form.description,
        image: form.image,
      })
    } else {
      const newCollection: Collection = {
        id: `col-${Date.now()}`,
        name: form.name,
        nameAr: form.nameAr,
        slug: form.name.toLowerCase().replace(/\s+/g, "-"),
        description: form.description,
        descriptionAr: "",
        image: form.image,
        count: 0,
      }
      addCollection(newCollection)
    }
    setShowModal(false)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif text-white">{t("admin.collections", language)}</h1>
        <button
          onClick={() => { setEditing(null); setShowModal(true) }}
          className="flex items-center gap-2 bg-gold text-black px-4 py-2 rounded-sm text-sm font-medium hover:bg-gold-light transition-all"
        >
          <Plus className="w-4 h-4" />
          {t("admin.addCollection", language)}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {collections.map((collection) => (
          <motion.div key={collection.id} layout className="bg-white/5 rounded-lg border border-white/10 overflow-hidden group">
            <div className="relative h-40">
              <Image src={collection.image || "/placeholder.svg"} alt={collection.name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-3 left-4">
                <h3 className="font-serif text-lg text-white">{collection.name}</h3>
                <p className="text-xs text-white/50">{collection.count} products</p>
              </div>
            </div>
            <div className="p-4 flex items-center justify-between">
              <p className="text-sm text-white/60 line-clamp-1">{collection.description}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => { setEditing(collection); setShowModal(true) }}
                  className="p-1.5 rounded-sm text-white/40 hover:text-gold hover:bg-gold/10 transition-all"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(collection.id)}
                  className="p-1.5 rounded-sm text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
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
              className="bg-zinc-950 rounded-lg border border-white/10 w-full max-w-md p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-lg text-white">
                  {editing ? t("admin.editCollection", language) : t("admin.addCollection", language)}
                </h2>
                <button onClick={() => setShowModal(false)} className="text-white/40 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Name</label>
                  <input id="c-name" type="text" defaultValue={editing?.name || ""} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Name (Arabic)</label>
                  <input id="c-name-ar" type="text" defaultValue={editing?.nameAr || ""} dir="rtl" className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Description</label>
                  <textarea id="c-desc" defaultValue={editing?.description || ""} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 h-20 resize-none" />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Image URL</label>
                  <input id="c-image" type="text" defaultValue={editing?.image || ""} placeholder="https://images.unsplash.com/..." className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <button onClick={handleSave} className="w-full bg-gold text-black px-4 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-light transition-all">
                  <Check className="w-4 h-4 inline mr-1.5" />
                  {editing ? t("admin.editCollection", language) : t("admin.addCollection", language)}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
