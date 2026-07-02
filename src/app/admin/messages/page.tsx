"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { Search, Mail, MailOpen, Send, Trash2 } from "lucide-react"

export default function AdminMessages() {
  const { language, messagesList, fetchMessages, markMessageRead, deleteMessage: deleteMsg, fetchNotifications } = useStore()
  const [search, setSearch] = useState("")
  const [selectedMessage, setSelectedMessage] = useState<any>(null)
  useEffect(() => { fetchMessages(); fetchNotifications() }, [fetchMessages, fetchNotifications])

  const filtered = messagesList.filter(
    (m: any) =>
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      (m.subject || "").toLowerCase().includes(search.toLowerCase())
  )

  const unreadCount = messagesList.filter((m: any) => !m.read).length

  const markAsRead = async (id: string) => {
    await markMessageRead(id)
  }

  const handleDelete = async (id: string) => {
    await deleteMsg(id)
    if (selectedMessage?.id === id) setSelectedMessage(null)
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-serif text-white">{t("admin.messages", language)}</h1>
          {unreadCount > 0 && (
            <p className="text-xs text-gold mt-1">{unreadCount} unread messages</p>
          )}
        </div>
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

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Message List */}
        <div className="lg:col-span-2 glass rounded-lg border border-white/5 overflow-hidden">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-white/40">No messages found.</div>
          ) : (
            <div className="divide-y divide-white/5">
              {filtered.map((msg: any) => (
                <button
                  key={msg.id}
                  onClick={() => { setSelectedMessage(msg); if (!msg.read) markAsRead(msg.id) }}
                  className={`w-full text-left p-4 hover:bg-white/5 transition-colors flex items-start gap-3 ${
                    !msg.read ? "bg-gold/5" : ""
                  }`}
                >
                  <div className={`shrink-0 mt-0.5 ${msg.read ? "text-white/20" : "text-gold"}`}>
                    {msg.read ? <MailOpen className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className={`text-sm ${msg.read ? "text-white/60" : "text-white font-medium"}`}>{msg.name}</span>
                      <span className="text-xs text-white/30">{new Date(msg.createdAt).toLocaleDateString()}</span>
                    </div>
                    <p className={`text-sm truncate ${msg.read ? "text-white/40" : "text-white/70"}`}>{msg.subject || "No Subject"}</p>
                    <p className="text-xs text-white/30 truncate mt-0.5">{msg.message}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Message Detail */}
        <div className="glass rounded-lg border border-white/5 p-4 lg:p-6">
          {selectedMessage ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-serif text-white">{selectedMessage.subject || "No Subject"}</h3>
                <button onClick={() => handleDelete(selectedMessage.id)} className="text-white/30 hover:text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-2 text-sm mb-4 pb-4 border-b border-white/5">
                <p><span className="text-white/40">From:</span> <span className="text-white/80">{selectedMessage.name}</span></p>
                <p><span className="text-white/40">Email:</span> <span className="text-white/80">{selectedMessage.email}</span></p>
                {selectedMessage.phone && <p><span className="text-white/40">Phone:</span> <span className="text-white/80">{selectedMessage.phone}</span></p>}
                <p><span className="text-white/40">Date:</span> <span className="text-white/80">{new Date(selectedMessage.createdAt).toLocaleString()}</span></p>
              </div>
              <p className="text-sm text-white/70 leading-relaxed mb-4">{selectedMessage.message}</p>
              <div className="flex gap-2">
                <button className="flex items-center gap-2 bg-gold text-black px-4 py-2 rounded-sm text-sm font-medium hover:bg-gold-light transition-all">
                  <Send className="w-3 h-3" />
                  {t("admin.reply", language)}
                </button>
                <button
                  onClick={() => markAsRead(selectedMessage.id)}
                  className="px-3 py-2 rounded-sm text-sm text-white/40 hover:text-white border border-white/10 transition-all"
                >
                  {t("admin.markRead", language)}
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-white/40 text-sm">Select a message to view</div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
