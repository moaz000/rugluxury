const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"

async function request<T = any>(path: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("rl_token") : null
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  }
  if (token) headers["Authorization"] = `Bearer ${token}`

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers, credentials: "include" })
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }))
    throw new Error(err.error || `API Error: ${res.status}`)
  }
  return res.json()
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: any }>("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),

  register: (name: string, email: string, password: string) =>
    request<{ token: string; user: any }>("/api/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) }),

  logout: () => request("/api/auth/logout", { method: "POST" }),

  me: () => request<{ id: string; name: string; email: string; role: string }>("/api/auth/me"),

  // Dashboard
  dashboard: () => request<{ stats: any; recentOrders: any[]; lowStock: any[] }>("/api/dashboard"),

  // Products
  products: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request<{ items: any[]; total: number; page: number; totalPages: number }>(`/api/products${q}`)
  },
  product: (id: string) => request(`/api/products/${id}`),
  createProduct: (data: any) => request("/api/products", { method: "POST", body: JSON.stringify(data) }),
  updateProduct: (id: string, data: any) => request(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteProduct: (id: string) => request(`/api/products/${id}`, { method: "DELETE" }),

  // Categories
  categories: () => request("/api/categories"),
  createCategory: (data: any) => request("/api/categories", { method: "POST", body: JSON.stringify(data) }),
  updateCategory: (id: string, data: any) => request(`/api/categories/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCategory: (id: string) => request(`/api/categories/${id}`, { method: "DELETE" }),

  // Orders
  orders: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request<{ items: any[]; total: number }>(`/api/orders${q}`)
  },
  order: (id: string) => request(`/api/orders/${id}`),
  updateOrderStatus: (id: string, status: string) =>
    request(`/api/orders/${id}/status`, { method: "PUT", body: JSON.stringify({ status }) }),
  deleteOrder: (id: string) => request(`/api/orders/${id}`, { method: "DELETE" }),

  // Customers
  customers: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request<{ items: any[]; total: number }>(`/api/customers${q}`)
  },
  createCustomer: (data: any) => request("/api/customers", { method: "POST", body: JSON.stringify(data) }),
  updateCustomer: (id: string, data: any) => request(`/api/customers/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteCustomer: (id: string) => request(`/api/customers/${id}`, { method: "DELETE" }),

  // Messages
  messages: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request<{ items: any[]; total: number }>(`/api/messages${q}`)
  },
  markMessageRead: (id: string) => request(`/api/messages/${id}/read`, { method: "PUT" }),
  deleteMessage: (id: string) => request(`/api/messages/${id}`, { method: "DELETE" }),
  sendContact: (data: any) => request("/api/contact", { method: "POST", body: JSON.stringify(data) }),

  // Settings
  getSettings: () => request<Record<string, string>>("/api/settings"),
  updateSettings: (data: Record<string, string>) =>
    request("/api/settings", { method: "PUT", body: JSON.stringify(data) }),

  // CMS Content
  getContent: (page: string) => request(`/api/content/${page}`),
  updateContent: (page: string, section: string, data: any) =>
    request(`/api/content/${page}/${section}`, { method: "PUT", body: JSON.stringify(data) }),

  // Media
  uploadFiles: async (files: File[], folder?: string) => {
    const token = localStorage.getItem("rl_token")
    const form = new FormData()
    files.forEach((f) => form.append("files", f))
    if (folder) form.append("folder", folder)
    const res = await fetch(`${API_BASE}/api/media/upload`, {
      method: "POST",
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    })
    if (!res.ok) throw new Error("Upload failed")
    return res.json()
  },
  deleteMedia: (id: string) => request(`/api/media/${id}`, { method: "DELETE" }),

  // Users
  users: () => request("/api/users"),
  createUser: (data: any) => request("/api/users", { method: "POST", body: JSON.stringify(data) }),
  updateUser: (id: string, data: any) => request(`/api/users/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteUser: (id: string) => request(`/api/users/${id}`, { method: "DELETE" }),

  // Analytics
  getAnalytics: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request(`/api/analytics${q}`)
  },
  trackEvent: (data: any) => request("/api/analytics/track", { method: "POST", body: JSON.stringify(data) }),

  // Telegram
  testTelegram: (botToken: string, chatId: string) =>
    request("/api/telegram/test", { method: "POST", body: JSON.stringify({ botToken, chatId }) }),

  // Notifications
  notifications: () => request<{ items: any[]; unread: number }>("/api/notifications"),
  markNotificationRead: (id: string) => request(`/api/notifications/${id}/read`, { method: "PUT" }),

  // Backup
  createBackup: (type?: string) => request("/api/backup", { method: "POST", body: JSON.stringify({ type }) }),
  getBackups: () => request("/api/backups"),

  // Activity
  activity: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request<{ items: any[]; total: number }>(`/api/activity${q}`)
  },

  // Public
  publicProducts: (params?: Record<string, string>) => {
    const q = params ? "?" + new URLSearchParams(params).toString() : ""
    return request(`/api/public/products${q}`)
  },
  publicProduct: (slug: string) => request(`/api/public/product/${slug}`),
  publicCategories: () => request("/api/public/categories"),
  publicSettings: () => request<Record<string, string>>("/api/public/settings"),
  publicContent: (page: string) => request(`/api/public/content/${page}`),
}
