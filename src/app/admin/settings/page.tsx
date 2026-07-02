"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { Save, CheckCircle } from "lucide-react"

export default function AdminSettings() {
  const { language, settings, updateSettings, fetchSettings } = useStore()
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({ ...settings })
  useEffect(() => { fetchSettings() }, [fetchSettings])
  useEffect(() => { setForm({ ...settings }) }, [settings])

  const handleSave = async () => {
    await updateSettings({
      site_name: form.siteName,
      site_description: form.siteDescription,
      shipping_rate: String(form.shippingRate),
      free_shipping_threshold: String(form.freeShippingThreshold),
      tax_rate: String(form.taxRate),
      support_email: form.supportEmail,
      support_phone: form.supportPhone,
      whatsapp_number: form.whatsappNumber,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-serif text-white">{t("admin.settings", language)}</h1>
        {saved && (
          <motion.span initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-1 text-green-400 text-sm">
            <CheckCircle className="w-4 h-4" />
            {t("admin.settingsSaved", language)}
          </motion.span>
        )}
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="bg-white/5 rounded-lg border border-white/10 p-4 lg:p-6">
          <h2 className="font-serif text-white text-sm uppercase tracking-wider mb-4">Site Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.siteName", language)}</label>
              <input type="text" value={form.siteName} onChange={(e) => setForm({ ...form, siteName: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.siteDescription", language)}</label>
              <textarea value={form.siteDescription} onChange={(e) => setForm({ ...form, siteDescription: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 h-20 resize-none" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-lg border border-white/10 p-4 lg:p-6">
          <h2 className="font-serif text-white text-sm uppercase tracking-wider mb-4">Shipping & Tax</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.shippingRate", language)} ($)</label>
              <input type="number" value={form.shippingRate} onChange={(e) => setForm({ ...form, shippingRate: Number(e.target.value) })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.freeShippingThreshold", language)} ($)</label>
              <input type="number" value={form.freeShippingThreshold} onChange={(e) => setForm({ ...form, freeShippingThreshold: Number(e.target.value) })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("admin.taxRate", language)}</label>
              <input type="number" step="0.1" value={form.taxRate} onChange={(e) => setForm({ ...form, taxRate: Number(e.target.value) })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
            </div>
          </div>
        </div>

        <div className="bg-white/5 rounded-lg border border-white/10 p-4 lg:p-6">
          <h2 className="font-serif text-white text-sm uppercase tracking-wider mb-4">Contact Information</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Support Email</label>
                <input type="email" value={form.supportEmail} onChange={(e) => setForm({ ...form, supportEmail: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
              </div>
              <div>
                <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">Support Phone</label>
                <input type="text" value={form.supportPhone} onChange={(e) => setForm({ ...form, supportPhone: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
              </div>
            </div>
            <div>
              <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">WhatsApp Number</label>
              <input type="text" value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
            </div>
          </div>
        </div>

        <button onClick={handleSave} className="flex items-center gap-2 bg-gold text-black px-6 py-3 rounded-sm text-sm font-medium hover:bg-gold-light transition-all">
          <Save className="w-4 h-4" />
          {t("admin.saveSettings", language)}
        </button>
      </div>
    </motion.div>
  )
}
