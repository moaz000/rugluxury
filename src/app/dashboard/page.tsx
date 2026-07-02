"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { User, Package, Heart, Settings, LogOut } from "lucide-react"

const tabs = [
  { id: "orders", label: "dashboard.orders", icon: Package },
  { id: "wishlist", label: "dashboard.wishlist", icon: Heart },
  { id: "settings", label: "dashboard.settings", icon: Settings },
]

export default function DashboardPage() {
  const { language, currency, wishlist, user, logout } = useStore()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("orders")

  useEffect(() => {
    if (!user) router.push("/login")
  }, [user, router])

  if (!user) return null

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-dark flex items-center justify-center">
                <span className="font-serif text-2xl text-black">{user.name.charAt(0)}</span>
              </div>
              <div>
                <h1 className="text-2xl lg:text-3xl font-serif text-white">{t("dashboard.title", language)}</h1>
                <p className="text-white/40 text-sm">{user.email}</p>
              </div>
            </div>
            <button
              onClick={() => { logout(); router.push("/") }}
              className="flex items-center gap-2 text-sm text-white/40 hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              {t("auth.logout", language)}
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1 border-b border-white/5 mb-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-5 py-3 text-sm transition-all border-b-2 ${
                    activeTab === tab.id
                      ? "border-gold text-gold"
                      : "border-transparent text-white/40 hover:text-white/70"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {t(tab.label, language)}
                </button>
              )
            })}
          </div>

          {/* Tab Content */}
          {activeTab === "orders" && (
            <div className="text-center py-16">
              <Package className="w-16 h-16 text-white/10 mx-auto mb-4" />
              <p className="text-white/40">No orders yet.</p>
              <Link href="/products" className="text-gold text-sm mt-2 inline-block hover:text-gold-light">
                Start shopping
              </Link>
            </div>
          )}

          {activeTab === "wishlist" && (
            <div>
              {wishlist.length === 0 ? (
                <div className="text-center py-16">
                  <Heart className="w-16 h-16 text-white/10 mx-auto mb-4" />
                  <p className="text-white/40">Your wishlist is empty.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {wishlist.map((rug) => (
                    <Link key={rug.id} href={`/products/${rug.slug}`} className="group">
                      <div className="relative aspect-[3/4] rounded-sm overflow-hidden bg-white/5 mb-2">
                        <Image src={rug.images[0]} alt={rug.name} fill className="object-cover group-hover:scale-105 transition-transform" />
                      </div>
                      <h3 className="font-serif text-sm text-white group-hover:text-gold transition-colors">{rug.name}</h3>
                      <span className="font-serif text-sm text-gold">{formatPrice(rug.price, currency)}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "settings" && (
            <div className="max-w-md space-y-6">
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue={user.name}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-2">Email</label>
                <input
                  type="email"
                  defaultValue={user.email}
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-2">Shipping Address</label>
                <textarea
                  defaultValue="123 Luxury Lane, Beverly Hills, CA 90210"
                  className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors h-24 resize-none"
                />
              </div>
              <button className="bg-gold text-black px-6 py-2.5 rounded-sm text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all">
                Save Changes
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
