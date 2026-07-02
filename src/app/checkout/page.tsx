"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { formatPrice } from "@/lib/utils"
import { ShoppingBag, Trash2, Shield, Truck, ArrowLeft } from "lucide-react"

export default function CheckoutPage() {
  const { language, currency, cart, removeFromCart, clearCart } = useStore()

  const subtotal = cart.reduce((sum, item) => sum + item.size.price * item.quantity, 0)
  const shipping = subtotal > 10000 ? 0 : 500
  const total = subtotal + shipping

  if (cart.length === 0) {
    return (
      <div className="pt-28 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 text-center py-20">
          <ShoppingBag className="w-16 h-16 text-white/10 mx-auto mb-4" />
          <p className="text-white/40 text-lg mb-6">Your cart is empty.</p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gold text-black px-8 py-3 rounded-full text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all"
          >
            Browse Products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 lg:pt-28 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl lg:text-4xl font-serif text-white mb-8">Checkout</h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="text-sm text-white/40 uppercase tracking-wider mb-4">
                {cart.length} {cart.length === 1 ? "Item" : "Items"}
              </h2>
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="flex gap-4 glass-card rounded-sm p-4"
                >
                  <div className="relative w-20 h-20 lg:w-24 lg:h-24 rounded-sm overflow-hidden flex-shrink-0">
                    <Image src={item.rug.images[0]} alt={item.rug.name} fill className="object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.rug.slug}`}>
                      <h3 className="font-serif text-lg text-white hover:text-gold transition-colors truncate">
                        {item.rug.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-white/30 mt-0.5">{item.size.label} · {item.rug.material}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-serif text-lg text-gold">
                        {formatPrice(item.size.price * item.quantity, currency)}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-white/40">Qty: {item.quantity}</span>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/30 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              <button
                onClick={clearCart}
                className="text-xs text-white/30 hover:text-red-400 transition-colors uppercase tracking-wider"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <div className="glass-card rounded-sm p-6 h-fit lg:sticky lg:top-28">
              <h3 className="font-serif text-xl text-white mb-4">Order Summary</h3>

              <div className="space-y-3 text-sm border-b border-white/5 pb-4 mb-4">
                <div className="flex justify-between text-white/60">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal, currency)}</span>
                </div>
                <div className="flex justify-between text-white/60">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? "Free" : formatPrice(shipping, currency)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="text-white font-medium">Total</span>
                <span className="font-serif text-2xl text-gold">{formatPrice(total, currency)}</span>
              </div>

              <button className="w-full bg-gold text-black py-3.5 rounded-sm text-sm tracking-widest uppercase font-medium hover:bg-gold-light transition-all mb-3">
                Place Order
              </button>

              <div className="space-y-2 text-xs text-white/30">
                <div className="flex items-center gap-2">
                  <Shield className="w-3 h-3" />
                  Secure checkout
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-3 h-3" />
                  Free shipping on orders over $10,000
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
