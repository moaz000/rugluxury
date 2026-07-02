export interface Rug {
  id: string
  name: string
  nameAr: string
  slug: string
  price: number
  salePrice?: number
  images: string[]
  category: string
  collection: string
  style: string
  material: string
  origin: string
  colors: string[]
  sizes: RugSize[]
  description: string
  descriptionAr: string
  features: string[]
  isNew: boolean
  isBestSeller: boolean
  isCustomizable: boolean
  rating: number
  reviews: number
  inStock: boolean
  sku: string
}

export interface RugSize {
  label: string
  width: number
  height: number
  price: number
}

export interface Collection {
  id: string
  name: string
  nameAr: string
  slug: string
  description: string
  descriptionAr: string
  image: string
  count: number
}

export interface CartItem {
  id: string
  rug: Rug
  size: RugSize
  quantity: number
}

export interface Testimonial {
  id: string
  name: string
  nameAr: string
  role: string
  roleAr: string
  content: string
  contentAr: string
  rating: number
  image: string
}

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: "admin" | "client"
  createdAt: string
}

export type Language = "en" | "ar"
export type Currency = "USD" | "EUR" | "GBP" | "EGP" | "SAR" | "AED"
