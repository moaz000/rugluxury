"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useStore } from "@/lib/store"
import { t } from "@/lib/i18n"
import { UserPlus, Eye, EyeOff } from "lucide-react"

export default function RegisterPage() {
  const { language, register } = useStore()
  const router = useRouter()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    const result = await register(name, email, password)
    if (result.ok) {
      router.push("/")
    } else {
      setError(result.error || "")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <span className="font-serif text-xl tracking-[0.15em] text-gold">RUG</span>
            <span className="w-px h-5 bg-gold/40" />
            <span className="font-serif text-lg tracking-[0.3em] text-white/80">LUXURY</span>
          </Link>
          <h1 className="text-2xl font-serif text-white">{t("auth.register", language)}</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("auth.name", language)}</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors" />
          </div>
          <div>
            <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("auth.email", language)}</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors" />
          </div>
          <div>
            <label className="text-xs text-white/40 uppercase tracking-wider block mb-1.5">{t("auth.password", language)}</label>
            <div className="relative">
              <input type={showPw ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-2.5 text-white text-sm outline-none focus:border-gold/50 transition-colors pr-10" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/70">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button type="submit" className="w-full bg-gold text-black px-4 py-2.5 rounded-sm text-sm font-medium hover:bg-gold-light transition-all flex items-center justify-center gap-2">
            <UserPlus className="w-4 h-4" />
            {t("auth.register", language)}
          </button>
        </form>

        <p className="text-center text-sm text-white/40 mt-6">
          {t("auth.haveAccount", language)}{" "}
          <Link href="/login" className="text-gold hover:text-gold-light transition-colors">{t("auth.signinLink", language)}</Link>
        </p>
      </motion.div>
    </div>
  )
}
