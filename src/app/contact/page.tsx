"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { Send, Mail, Phone, MapPin } from "lucide-react"

export default function ContactPage() {
  const { language } = useStore()
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" })
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    })
    setSent(true)
    setForm({ name: "", email: "", phone: "", subject: "", message: "" })
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3 font-medium">Get in Touch</p>
          <h1 className="text-4xl lg:text-5xl font-serif text-white">Contact Us</h1>
          <div className="w-16 h-px bg-gold/50 mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <h2 className="font-serif text-2xl text-white mb-6">Send us a Message</h2>
            {sent ? (
              <div className="bg-gold/10 border border-gold/20 rounded-sm p-6 text-center">
                <p className="text-gold font-serif text-lg mb-2">Message Sent!</p>
                <p className="text-white/50 text-sm">We'll get back to you within 24 hours.</p>
                <button onClick={() => setSent(false)} className="mt-4 text-gold text-sm hover:text-gold-light transition-colors">Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                  <input type="email" placeholder="Your Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input type="tel" placeholder="Phone (optional)" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                  <input type="text" placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50" />
                </div>
                <textarea placeholder="Your Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 h-32 resize-none" />
                <button type="submit" className="flex items-center gap-2 bg-gold text-black px-6 py-3 rounded-sm text-sm font-medium hover:bg-gold-light transition-all">
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <h2 className="font-serif text-2xl text-white mb-6">Get in Touch</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0"><Mail className="w-5 h-5 text-gold" /></div>
                <div><p className="text-white/80 text-sm font-medium">Email</p><p className="text-white/40 text-sm">support@rugluxury.com</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0"><Phone className="w-5 h-5 text-gold" /></div>
                <div><p className="text-white/80 text-sm font-medium">Phone</p><p className="text-white/40 text-sm">+1 (800) 555-0199</p></div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0"><MapPin className="w-5 h-5 text-gold" /></div>
                <div><p className="text-white/80 text-sm font-medium">Showroom</p><p className="text-white/40 text-sm">Dubai Design District, Building 4<br />Dubai, UAE</p></div>
              </div>
            </div>

            <div className="mt-10 p-6 glass rounded-sm border border-white/5">
              <h3 className="font-serif text-white mb-2">Visit Our Showroom</h3>
              <p className="text-white/40 text-sm leading-relaxed">Experience our collections in person. Our design consultants are available by appointment to help you find the perfect piece.</p>
              <Link href="/custom-rug" className="inline-block mt-4 text-gold text-sm hover:text-gold-light transition-colors tracking-wider">Schedule an Appointment →</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
