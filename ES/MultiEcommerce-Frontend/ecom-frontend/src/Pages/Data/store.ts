import { Product } from '../Data/mockData'

export type CartItem = {
  product: Product
  qty: number
}

const CART_KEY = 'mec_cart'
const WISHLIST_KEY = 'mec_wishlist'
const ORDERS_KEY = 'mec_orders'
const ADDRESS_KEY = 'mec_address'

export type Order = {
  id: string
  createdAt: string
  items: CartItem[]
  total: number
  paymentMethod: 'UPI' | 'Card' | 'COD'
  status: 'Placed' | 'Packed' | 'Out for Delivery' | 'Delivered'
  deliveryType: 'Standard' | 'Express'
  address: string
}

export function getCart(): CartItem[] {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]')
  } catch {
    return []
  }
}

export function setCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export function getWishlist(): string[] {
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]')
  } catch {
    return []
  }
}

export function setWishlist(ids: string[]) {
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(ids))
}

export function getOrders(): Order[] {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) || '[]')
  } catch {
    return []
  }
}

export function setOrders(orders: Order[]) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders))
}

export function getAddress(): string {
  return localStorage.getItem(ADDRESS_KEY) || 'No address saved'
}

export function setAddress(addr: string) {
  localStorage.setItem(ADDRESS_KEY, addr)
}

export function money(n: number) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(n)
}

export function uid(prefix = 'id') {
  return `${prefix}-${Math.random().toString(16).slice(2)}-${Date.now()}`
}
