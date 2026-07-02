"use client"

import { motion } from "framer-motion"
import { useEffect } from "react"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { DollarSign, ShoppingCart, Package, Users, TrendingUp, TrendingDown, MessageSquare } from "lucide-react"

export default function AdminDashboard() {
  const { language, currency, dashboard, fetchDashboard } = useStore()
  useEffect(() => { fetchDashboard() }, [fetchDashboard])

  const stats = dashboard?.stats
  const recentOrders = dashboard?.recentOrders || []
  const lowStock = dashboard?.lowStock || []

  const statsCards = [
    { key: "admin.totalSales", value: stats?.sales || 0, icon: DollarSign, currency: true, change: null },
    { key: "admin.totalOrders", value: stats?.orders || 0, icon: ShoppingCart, currency: false, change: null },
    { key: "admin.totalProducts", value: stats?.products || 0, icon: Package, currency: false, change: null },
    { key: "admin.totalCustomers", value: stats?.customers || 0, icon: Users, currency: false, change: null },
  ]

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "delivered": return "bg-green-500/10 text-green-400"
      case "shipped": return "bg-blue-500/10 text-blue-400"
      case "processing": return "bg-yellow-500/10 text-yellow-400"
      case "cancelled": return "bg-red-500/10 text-red-400"
      default: return "bg-white/10 text-white/60"
    }
  }
  const getStatusLabel = (status: string) => status ? status.charAt(0).toUpperCase() + status.slice(1) : "Pending"
  const pendingCount = recentOrders.filter((o: any) => o.status === "pending" || o.status === "Pending").length

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-serif text-white">{t("admin.title", language)}</h1>
        <p className="text-white/40 text-sm mt-1">{t("admin.quickActions", language)}</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statsCards.map((stat) => {
          const Icon = stat.icon
          return (
            <motion.div key={stat.key} whileHover={{ y: -2 }} className="glass rounded-lg p-4 lg:p-6 border border-white/5">
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
              </div>
              <p className="font-serif text-xl lg:text-2xl text-white mb-1">
                {stat.currency ? formatPrice(stat.value, currency) : stat.value.toLocaleString()}
              </p>
              <p className="text-xs text-white/40 uppercase tracking-wider">{t(stat.key, language)}</p>
            </motion.div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass rounded-lg border border-white/5 overflow-hidden">
          <div className="flex items-center justify-between px-4 lg:px-6 py-4 border-b border-white/5">
            <h2 className="text-sm font-serif text-white uppercase tracking-wider">{t("admin.recentOrders", language)}</h2>
            <Link href="/admin/orders" className="text-xs text-gold hover:text-gold-light transition-colors">{t("admin.viewAll", language)}</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Order</th>
                  <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.customerName", language)}</th>
                  <th className="hidden lg:table-cell text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Items</th>
                  <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.total", language)}</th>
                  <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.status", language)}</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-8 text-white/40">No orders yet</td></tr>
                ) : (recentOrders.map((order: any) => (
                  <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-4 lg:px-6 py-3 text-white/70 font-medium">{order.orderNumber || order.id.slice(0, 8)}</td>
                    <td className="px-4 lg:px-6 py-3 text-white/80">{order.customerName}</td>
                    <td className="hidden lg:table-cell px-4 lg:px-6 py-3 text-white/60">{order.items?.map((i: any) => i.name).join(", ") || "-"}</td>
                    <td className="px-4 lg:px-6 py-3 text-gold font-serif">{formatPrice(order.total, currency)}</td>
                    <td className="px-4 lg:px-6 py-3">
                      <span className={`text-xs px-2 py-1 rounded-sm ${getStatusColor(order.status)}`}>{getStatusLabel(order.status)}</span>
                    </td>
                  </tr>
                )))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <div className="glass rounded-lg border border-white/5 p-4 lg:p-6">
            <h2 className="text-sm font-serif text-white uppercase tracking-wider mb-4">{t("admin.quickActions", language)}</h2>
            <div className="space-y-2">
              <Link href="/admin/products" className="block w-full text-left px-4 py-2.5 rounded-sm bg-gold/10 text-gold text-sm hover:bg-gold/20 transition-all">
                + {t("admin.addProduct", language)}
              </Link>
              <Link href="/admin/orders" className="block w-full text-left px-4 py-2.5 rounded-sm bg-white/5 text-white/70 text-sm hover:bg-white/10 transition-all">
                {t("admin.pendingOrders", language)} ({pendingCount})
              </Link>
            </div>
          </div>

          <div className="glass rounded-lg border border-white/5 p-4 lg:p-6">
            <h2 className="text-sm font-serif text-white uppercase tracking-wider mb-4">{t("admin.lowStock", language)}</h2>
            {lowStock.length === 0 ? (
              <p className="text-white/40 text-sm">All products in stock</p>
            ) : (lowStock.map((rug: any) => (
              <div key={rug.id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                <div className="w-8 h-8 rounded-sm bg-white/5 overflow-hidden shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white/80 truncate">{rug.name}</p>
                  <p className="text-xs text-red-400">SKU: {rug.sku}</p>
                </div>
              </div>
            )))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
