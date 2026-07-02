"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { MessageCircle, X, Send, Phone } from "lucide-react"

export function LiveChat() {
  const { language } = useStore()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<{ text: string; isUser: boolean }[]>([
    { text: language === "en" ? "Welcome to RugLuxury! How can we assist you today?" : "مرحباً بك في RugLuxury! كيف يمكننا مساعدتك اليوم؟", isUser: false },
  ])
  const [input, setInput] = useState("")

  const handleSend = () => {
    if (!input.trim()) return
    setMessages([...messages, { text: input, isUser: true }])
    setInput("")
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { text: language === "en" ? "Thank you for your message. One of our luxury consultants will be with you shortly." : "شكراً لرسالتك. أحد مستشارينا الفاخرين سيتواصل معك قريباً.", isUser: false },
      ])
    }, 1000)
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 left-6 z-40 w-14 h-14 rounded-full bg-gold text-black flex items-center justify-center hover:bg-gold-light transition-all shadow-lg shadow-gold/20"
      >
        <MessageCircle className="w-6 h-6" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-24 left-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] glass rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-white/10">
                <div>
                  <h3 className="font-serif text-lg text-white">RugLuxury</h3>
                  <p className="text-xs text-green-400">Online · Live Support</p>
                </div>
                <button onClick={() => setOpen(false)} className="text-white/50 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages */}
              <div className="h-80 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                        msg.isUser
                          ? "bg-gold text-black rounded-br-sm"
                          : "bg-white/10 text-white/90 rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* WhatsApp */}
              <div className="px-4 pb-2">
                <a
                  href="https://wa.me/18007645893"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-green-400 hover:text-green-300 transition-colors"
                >
                  <Phone className="w-3 h-3" />
                  {t("whatsapp.cta", language)}
                </a>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-2 bg-white/5 rounded-full px-4 py-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    placeholder={t("chat.placeholder", language)}
                    className="flex-1 bg-transparent text-sm text-white placeholder-white/30 outline-none"
                  />
                  <button onClick={handleSend} className="text-gold hover:text-gold-light">
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
