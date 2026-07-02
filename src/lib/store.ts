"use client"

import { create } from "zustand"
import type { Language, Currency, Rug, CartItem, RugSize, Collection, User } from "./types"
import { rugs as defaultRugs, collections as defaultCollections } from "./data"
import { api } from "./api"

interface SiteSettings {
  siteName: string
  siteDescription: string
  shippingRate: number
  freeShippingThreshold: number
  taxRate: number
  supportEmail: string
  supportPhone: string
  whatsappNumber: string
}

interface AppState {
  language: Language
  currency: Currency
  cart: CartItem[]
  wishlist: Rug[]
  compare: Rug[]
  products: Rug[]
  collections: Collection[]
  settings: SiteSettings
  user: User | null
  users: User[]
  loading: boolean
  ordersList: any[]
  customersList: any[]
  messagesList: any[]
  dashboard: any | null
  notifications: any[]
  unreadNotifications: number

  setLanguage: (lang: Language) => void
  setCurrency: (cur: Currency) => void
  addToCart: (rug: Rug, size: RugSize, quantity?: number) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  toggleWishlist: (rug: Rug) => void
  toggleCompare: (rug: Rug) => void

  // API actions
  init: () => Promise<void>
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>
  logout: () => Promise<void>

  fetchProducts: () => Promise<void>
  addProduct: (product: any) => Promise<void>
  updateProduct: (id: string, product: any) => Promise<void>
  deleteProduct: (id: string) => Promise<void>

  fetchCollections: () => Promise<void>
  addCollection: (collection: any) => Promise<void>
  updateCollection: (id: string, collection: any) => Promise<void>
  deleteCollection: (id: string) => Promise<void>

  updateSettings: (settings: Record<string, string>) => Promise<void>
  fetchSettings: () => Promise<void>

  fetchOrders: (params?: Record<string, string>) => Promise<void>
  updateOrderStatus: (id: string, status: string) => Promise<void>
  fetchMessages: (params?: Record<string, string>) => Promise<void>
  markMessageRead: (id: string) => Promise<void>
  deleteMessage: (id: string) => Promise<void>
  fetchCustomers: (params?: Record<string, string>) => Promise<void>
  fetchDashboard: () => Promise<void>
  fetchNotifications: () => Promise<void>
  fetchUsers: () => Promise<void>
}

function ls(key: string, fallback?: any) {
  if (typeof window === "undefined") return fallback
  try {
    const raw = localStorage.getItem(`rl_${key}`)
    return raw ? JSON.parse(raw) : fallback
  } catch { return fallback }
}
function ss(key: string, val: any) {
  if (typeof window === "undefined") return
  try { localStorage.setItem(`rl_${key}`, JSON.stringify(val)) } catch {}
}

export const useStore = create<AppState>((set, get) => ({
  language: ls("language", "en"),
  currency: ls("currency", "USD"),
  cart: ls("cart", []),
  wishlist: ls("wishlist", []),
  compare: ls("compare", []),
  products: [],
  collections: [],
  settings: {
    siteName: "RugLuxury",
    siteDescription: "Handcrafted luxury rugs for the world's most beautiful spaces.",
    shippingRate: 50,
    freeShippingThreshold: 500,
    taxRate: 8.5,
    supportEmail: "support@rugluxury.com",
    supportPhone: "+1 (800) 555-0199",
    whatsappNumber: "+971501234567",
  },
  user: ls("user", null),
  users: [],
  loading: false,
  ordersList: [],
  customersList: [],
  messagesList: [],
  dashboard: null,
  notifications: [],
  unreadNotifications: 0,

  setLanguage: (lang) => { set({ language: lang }); ss("language", lang) },
  setCurrency: (cur) => { set({ currency: cur }); ss("currency", cur) },

  addToCart: (rug, size, quantity = 1) => {
    const existing = get().cart.find((item) => item.id === `${rug.id}-${size.label}`)
    if (existing) {
      set({ cart: get().cart.map((item) => (item.id === existing.id ? { ...item, quantity: item.quantity + quantity } : item)) })
    } else {
      set({ cart: [...get().cart, { id: `${rug.id}-${size.label}`, rug, size, quantity }] })
    }
    ss("cart", get().cart)
  },
  removeFromCart: (id) => { set({ cart: get().cart.filter((item) => item.id !== id) }); ss("cart", get().cart) },
  clearCart: () => { set({ cart: [] }); ss("cart", []) },

  toggleWishlist: (rug) => {
    const exists = get().wishlist.find((r) => r.id === rug.id)
    set(exists ? { wishlist: get().wishlist.filter((r) => r.id !== rug.id) } : { wishlist: [...get().wishlist, rug] })
    ss("wishlist", get().wishlist)
  },
  toggleCompare: (rug) => {
    const exists = get().compare.find((r) => r.id === rug.id)
    if (exists) { set({ compare: get().compare.filter((r) => r.id !== rug.id) }) }
    else { if (get().compare.length < 4) set({ compare: [...get().compare, rug] }) }
    ss("compare", get().compare)
  },

  // ─── API Actions ────────────────────────────────────
  init: async () => {
    set({ loading: true })
    try {
      const token = ls("rl_token")
      if (token) {
        const user = await api.me()
        set({ user: { ...user, password: "" } as User, loading: false })
        ss("user", { ...user, password: "" })
      }
    } catch { set({ user: null, loading: false }); ss("rl_token", null); ss("user", null) }
    // Load public data
    try {
      const [products, settings, collections] = await Promise.all([
        api.publicProducts({ limit: "100" }).catch(() => ({ items: defaultRugs })),
        api.publicSettings().catch(() => ({})),
        api.publicCategories().catch(() => defaultCollections),
      ])
      set({ products: Array.isArray(products) ? products : (products as any).items || defaultRugs, collections: Array.isArray(collections) ? collections : defaultCollections })
      const s = settings as Record<string, string>
      if (s.site_name) {
        set({
          settings: {
            siteName: s.site_name || "RugLuxury",
            siteDescription: s.site_description || "",
            shippingRate: Number(s.shipping_rate) || 50,
            freeShippingThreshold: Number(s.free_shipping_threshold) || 500,
            taxRate: Number(s.tax_rate) || 8.5,
            supportEmail: s.support_email || "",
            supportPhone: s.support_phone || "",
            whatsappNumber: s.whatsapp_number || "",
          },
        })
      }
    } catch { set({ products: defaultRugs, collections: defaultCollections }) }
    set({ loading: false })
  },

  login: async (email, password) => {
    try {
      const res = await api.login(email, password)
      set({ user: res.user })
      ss("rl_token", res.token)
      ss("user", res.user)
      return { ok: true }
    } catch (e: any) {
      return { ok: false, error: e.message || "Login failed" }
    }
  },

  register: async (name, email, password) => {
    try {
      const res = await api.register(name, email, password)
      set({ user: res.user })
      ss("rl_token", res.token)
      ss("user", res.user)
      return { ok: true }
    } catch (e: any) {
      return { ok: false, error: e.message || "Registration failed" }
    }
  },

  logout: async () => {
    try { await api.logout() } catch {}
    set({ user: null })
    ss("rl_token", null)
    ss("user", null)
  },

  fetchProducts: async () => {
    try { const res = await api.products({ limit: "100" }); set({ products: res.items || [] }) } catch {}
  },
  addProduct: async (product) => { await api.createProduct(product); await get().fetchProducts() },
  updateProduct: async (id, product) => { await api.updateProduct(id, product); await get().fetchProducts() },
  deleteProduct: async (id) => { await api.deleteProduct(id); await get().fetchProducts() },

  fetchCollections: async () => {
    try { set({ collections: await api.categories() }) } catch {}
  },
  addCollection: async (collection) => { await api.createCategory(collection); await get().fetchCollections() },
  updateCollection: async (id, collection) => { await api.updateCategory(id, collection); await get().fetchCollections() },
  deleteCollection: async (id) => { await api.deleteCategory(id); await get().fetchCollections() },

  updateSettings: async (data) => { await api.updateSettings(data); await get().fetchSettings() },
  fetchSettings: async () => {
    try {
      const s = await api.getSettings() as Record<string, string>
      if (s.site_name) {
        set({
          settings: {
            siteName: s.site_name || "RugLuxury",
            siteDescription: s.site_description || "",
            shippingRate: Number(s.shipping_rate) || 50,
            freeShippingThreshold: Number(s.free_shipping_threshold) || 500,
            taxRate: Number(s.tax_rate) || 8.5,
            supportEmail: s.support_email || "",
            supportPhone: s.support_phone || "",
            whatsappNumber: s.whatsapp_number || "",
          },
        })
      }
    } catch {}
  },

  fetchOrders: async (params) => { try { const res = await api.orders(params); set({ ordersList: res.items || [] }) } catch {} },
  updateOrderStatus: async (id, status) => { await api.updateOrderStatus(id, status); await get().fetchOrders() },

  fetchMessages: async (params) => { try { const res = await api.messages(params); set({ messagesList: res.items || [] }) } catch {} },
  markMessageRead: async (id) => { await api.markMessageRead(id); await get().fetchMessages() },
  deleteMessage: async (id) => { await api.deleteMessage(id); await get().fetchMessages() },

  fetchCustomers: async (params) => { try { const res = await api.customers(params); set({ customersList: res.items || [] }) } catch {} },
  fetchDashboard: async () => { try { set({ dashboard: await api.dashboard() }) } catch {} },
  fetchNotifications: async () => { try { const res = await api.notifications(); set({ notifications: res.items || [], unreadNotifications: res.unread || 0 }) } catch {} },
  fetchUsers: async () => { try { set({ users: await api.users() }) } catch {} },
}))
