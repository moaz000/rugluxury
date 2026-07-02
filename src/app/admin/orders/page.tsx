"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { Search, Eye, CheckCircle, Truck, PackageCheck, XCircle } from "lucide-react"

type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled"

interface Order {
  id: string
  customer: string
  email: string
  product: string
  total: number
  status: OrderStatus
  date: string
  quantity: number
  address: string
}

const statusFlow: Record<string, string[]> = {
  pending: ["processing", "cancelled"],
  processing: ["shipped", "cancelled"],
  shipped: ["delivered"],
  delivered: [],
  cancelled: [],
}

export default function AdminOrders() {
  const { language, currency, ordersList, fetchOrders, updateOrderStatus } = useStore()
  const [search, setSearch] = useState("")
  const [selectedOrder, setSelectedOrder] = useState<any>(null)
  const [filterStatus, setFilterStatus] = useState<string>("All")
  useEffect(() => { fetchOrders() }, [fetchOrders])

  const filtered = ordersList.filter((o: any) => {
    const matchesSearch =
      (o.orderNumber || o.id).toLowerCase().includes(search.toLowerCase()) ||
      (o.customerName || "").toLowerCase().includes(search.toLowerCase())
    const matchesStatus = filterStatus === "All" || o.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const handleStatusChange = async (id: string, newStatus: string) => {
    await updateOrderStatus(id, newStatus)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "delivered": return "bg-green-500/10 text-green-400"
      case "shipped": return "bg-blue-500/10 text-blue-400"
      case "processing": return "bg-yellow-500/10 text-yellow-400"
      case "cancelled": return "bg-red-500/10 text-red-400"
      default: return "bg-white/10 text-white/60"
    }
  }
  const getStatusLabel = (status: string) => status.charAt(0).toUpperCase() + status.slice(1)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif text-white">{t("admin.orders", language)}</h1>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("admin.search", language)}
            className="w-full bg-white/5 border border-white/10 rounded-sm pl-10 pr-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors"
          />
        </div>
        {["All", "pending", "processing", "shipped", "delivered", "cancelled"].map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3 py-1.5 rounded-sm text-xs transition-all ${
              filterStatus === s ? "bg-gold/10 text-gold border border-gold/30" : "bg-white/5 text-white/40 border border-white/10 hover:text-white/70"
            }`}
          >
            {s === "All" ? "All" : getStatusLabel(s)}
          </button>
        ))}
      </div>

      {/* Orders Table */}
      <div className="glass rounded-lg border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Order</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.customerName", language)}</th>
                <th className="hidden lg:table-cell text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Product</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.total", language)}</th>
                <th className="hidden lg:table-cell text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.date", language)}</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.status", language)}</th>
                <th className="text-right px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.actions", language)}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order: any) => (
                <tr key={order.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 lg:px-6 py-3">
                    <span className="text-white/80 font-medium">{order.orderNumber || order.id}</span>
                  </td>
                  <td className="px-4 lg:px-6 py-3">
                    <p className="text-white/80">{order.customerName}</p>
                    <p className="text-xs text-white/40">{order.customerEmail}</p>
                  </td>
                  <td className="hidden lg:table-cell px-4 lg:px-6 py-3 text-white/60">{order.items?.map((i: any) => i.name).join(", ") || "-"}</td>
                  <td className="px-4 lg:px-6 py-3 text-gold font-serif">{formatPrice(order.total, currency)}</td>
                  <td className="hidden lg:table-cell px-4 lg:px-6 py-3 text-white/50">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-4 lg:px-6 py-3">
                    <span className={`text-xs px-2 py-1 rounded-sm ${getStatusColor(order.status)}`}>{getStatusLabel(order.status)}</span>
                  </td>
                  <td className="px-4 lg:px-6 py-3 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="p-1.5 rounded-sm text-white/40 hover:text-gold hover:bg-gold/10 transition-all"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {(statusFlow[order.status] || []).map((nextStatus: string) => (
                        <button
                          key={nextStatus}
                          onClick={() => handleStatusChange(order.id, nextStatus)}
                          className={`p-1.5 rounded-sm transition-all ${
                            nextStatus === "cancelled"
                              ? "text-red-400 hover:bg-red-500/10"
                              : "text-white/40 hover:text-gold hover:bg-gold/10"
                          }`}
                          title={`Mark as ${getStatusLabel(nextStatus)}`}
                        >
                          {nextStatus === "processing" && <PackageCheck className="w-4 h-4" />}
                          {nextStatus === "shipped" && <Truck className="w-4 h-4" />}
                          {nextStatus === "delivered" && <CheckCircle className="w-4 h-4" />}
                          {nextStatus === "cancelled" && <XCircle className="w-4 h-4" />}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <div className="text-center py-12 text-white/40">No orders found.</div>}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="glass rounded-lg border border-white/10 w-full max-w-md p-6"
          >
            <h2 className="font-serif text-lg text-white mb-4">{t("admin.orderDetails", language)}</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-white/40">Order</span><span className="text-white/80">{selectedOrder.orderNumber || selectedOrder.id}</span></div>
              <div className="flex justify-between"><span className="text-white/40">{t("admin.customerName", language)}</span><span className="text-white/80">{selectedOrder.customerName}</span></div>
              <div className="flex justify-between"><span className="text-white/40">{t("admin.email", language)}</span><span className="text-white/80">{selectedOrder.customerEmail}</span></div>
              <div className="flex justify-between"><span className="text-white/40">Items</span><span className="text-white/80">{selectedOrder.items?.map((i: any) => `${i.name} x${i.quantity}`).join(", ") || "-"}</span></div>
              <div className="flex justify-between"><span className="text-white/40">{t("admin.total", language)}</span><span className="text-gold font-serif">{formatPrice(selectedOrder.total, currency)}</span></div>
              <div className="flex justify-between"><span className="text-white/40">{t("admin.status", language)}</span><span className={`text-xs px-2 py-1 rounded-sm ${getStatusColor(selectedOrder.status)}`}>{getStatusLabel(selectedOrder.status)}</span></div>
              <div className="flex justify-between"><span className="text-white/40">{t("admin.date", language)}</span><span className="text-white/80">{new Date(selectedOrder.createdAt).toLocaleDateString()}</span></div>
              {selectedOrder.shippingAddress && (
                <div className="pt-2 border-t border-white/5">
                  <span className="text-white/40 text-xs uppercase tracking-wider">Shipping Address</span>
                  <p className="text-white/70 mt-1">{selectedOrder.shippingAddress}</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}
