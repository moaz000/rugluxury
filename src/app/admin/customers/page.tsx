"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { formatPrice } from "@/lib/utils"
import { Search, Mail } from "lucide-react"

export default function AdminCustomers() {
  const { language, currency, customersList, fetchCustomers } = useStore()
  const [search, setSearch] = useState("")
  useEffect(() => { fetchCustomers() }, [fetchCustomers])

  const filtered = customersList.filter(
    (c: any) =>
      c.name?.toLowerCase().includes(search.toLowerCase()) ||
      c.email?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif text-white">{t("admin.customers", language)}</h1>
      </div>

      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("admin.search", language)}
          className="w-full bg-white/5 border border-white/10 rounded-sm pl-10 pr-4 py-2.5 text-white text-sm outline-none focus:border-gold/50"
        />
      </div>

      <div className="glass rounded-lg border border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.customerName", language)}</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.email", language)}</th>
                <th className="hidden lg:table-cell text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Phone</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">Orders</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.totalSpent", language)}</th>
                <th className="text-left px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.registered", language)}</th>
                <th className="text-right px-4 lg:px-6 py-3 text-xs text-white/40 uppercase tracking-wider font-medium">{t("admin.actions", language)}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} className="text-center py-8 text-white/40">No customers found</td></tr>
              ) : (filtered.map((customer: any) => (
                <tr key={customer.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="px-4 lg:px-6 py-3">
                    <p className="text-white/80 font-medium">{customer.name}</p>
                  </td>
                  <td className="px-4 lg:px-6 py-3 text-white/60">{customer.email}</td>
                  <td className="hidden lg:table-cell px-4 lg:px-6 py-3 text-white/50">{customer.phone || "-"}</td>
                  <td className="px-4 lg:px-6 py-3 text-white/70">{customer._count?.orders || 0}</td>
                  <td className="px-4 lg:px-6 py-3 text-gold font-serif">{formatPrice(customer.totalSpent || 0, currency)}</td>
                  <td className="px-4 lg:px-6 py-3 text-white/50">{customer.createdAt ? new Date(customer.createdAt).toLocaleDateString() : "-"}</td>
                  <td className="px-4 lg:px-6 py-3 text-right">
                    <button className="p-1.5 rounded-sm text-white/40 hover:text-gold hover:bg-gold/10 transition-all">
                      <Mail className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  )
}
