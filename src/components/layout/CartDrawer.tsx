"use client"

import { motion, AnimatePresence } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { X, Minus, Plus, ShoppingBag } from "lucide-react"

export function CartDrawer() {
  const { language, cart, removeFromCart, currency } = useStore()

  const total = cart.reduce((sum, item) => sum + item.size.price * item.quantity, 0)

  if (cart.length === 0) return null

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Link
        href="/checkout"
        className="flex items-center gap-3 bg-gold text-black px-6 py-3 rounded-full hover:bg-gold-light transition-all shadow-lg shadow-gold/20"
      >
        <ShoppingBag className="w-5 h-5" />
        <span className="font-medium text-sm">
          {formatPrice(total, currency)} · {cart.length} items
        </span>
      </Link>
    </div>
  )
}
