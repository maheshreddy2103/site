import React, { createContext, useContext, useState, useEffect } from 'react'
import { DEFAULT_STORE_INFO, type StoreInfo } from '../data/storeContent'
import { productsData, type Product } from '../data/products'

export interface CartItem {
  sku: string
  quantity: number
}

export type Language = 'en' | 'te'

interface StoreContextType {
  language: Language
  toggleLanguage: () => void
  storeInfo: StoreInfo
  updateStoreInfo: (info: StoreInfo) => void
  resetStoreInfo: () => void
  searchQuery: string
  setSearchQuery: (q: string) => void
  cart: CartItem[]
  cartCount: number
  cartProducts: Array<{ product: Product; quantity: number }>
  cartTotal: number
  addToCart: (sku: string) => void
  removeFromCart: (sku: string) => void
  updateCartQty: (sku: string, qty: number) => void
  clearCart: () => void
  compareIds: string[]
  toggleCompare: (sku: string) => void
  clearCompare: () => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  compareOpen: boolean
  setCompareOpen: (open: boolean) => void
  rulesOpen: boolean
  setRulesOpen: (open: boolean) => void
  editStoreOpen: boolean
  setEditStoreOpen: (open: boolean) => void
  activeProductSku: string | null
  setActiveProductSku: (sku: string | null) => void
  toastMessage: string | null
  showToast: (msg: string) => void
}

const StoreContext = createContext<StoreContextType | undefined>(undefined)

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    try {
      return (localStorage.getItem('homeplus_lang') as Language) === 'te' ? 'te' : 'en'
    } catch {
      return 'en'
    }
  })

  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    try {
      const saved = localStorage.getItem('homeplus_store_info')
      if (saved) return { ...DEFAULT_STORE_INFO, ...JSON.parse(saved) }
    } catch {
      // ignore
    }
    return DEFAULT_STORE_INFO
  })

  const [searchQuery, setSearchQuery] = useState('')

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('homeplus_cart')
      if (saved) {
        const parsed = JSON.parse(saved) as CartItem[]
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore
    }
    // Pre-seeded with 1 item so Cart (1) works immediately like the reference
    return [{ sku: 'KD-43X75L', quantity: 1 }]
  })

  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('homeplus_compare')
      if (saved) {
        const parsed = JSON.parse(saved) as string[]
        if (Array.isArray(parsed)) return parsed
      }
    } catch {
      // ignore
    }
    // Pre-seeded with Whirlpool 235L & Haier 7kg like the reference
    return ['IF-PRO-278', 'HW70-IM12929']
  })

  const [cartOpen, setCartOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [rulesOpen, setRulesOpen] = useState(false)
  const [editStoreOpen, setEditStoreOpen] = useState(false)
  const [activeProductSku, setActiveProductSku] = useState<string | null>(null)
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  useEffect(() => {
    try {
      localStorage.setItem('homeplus_lang', language)
    } catch {}
  }, [language])

  useEffect(() => {
    try {
      localStorage.setItem('homeplus_store_info', JSON.stringify(storeInfo))
    } catch {}
  }, [storeInfo])

  useEffect(() => {
    try {
      localStorage.setItem('homeplus_cart', JSON.stringify(cart))
    } catch {}
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem('homeplus_compare', JSON.stringify(compareIds))
    } catch {}
  }, [compareIds])

  const showToast = (msg: string) => {
    setToastMessage(msg)
    window.clearTimeout((window as any).__hp_toast_timer)
    ;(window as any).__hp_toast_timer = window.setTimeout(() => {
      setToastMessage(null)
    }, 2600)
  }

  const toggleLanguage = () => setLanguage((prev) => (prev === 'en' ? 'te' : 'en'))

  const updateStoreInfo = (info: StoreInfo) => {
    setStoreInfo(info)
    showToast('Showroom details updated!')
  }

  const resetStoreInfo = () => {
    setStoreInfo(DEFAULT_STORE_INFO)
    showToast('Store info reset to Kurnool defaults.')
  }

  const addToCart = (sku: string) => {
    const product = productsData.find((p) => p.sku === sku)
    setCart((prev) => {
      const exists = prev.find((item) => item.sku === sku)
      if (exists) {
        return prev.map((item) => (item.sku === sku ? { ...item, quantity: item.quantity + 1 } : item))
      }
      return [...prev, { sku, quantity: 1 }]
    })
    if (product) showToast(`Added ${product.brand} ${product.model} to Showroom Order`)
  }

  const removeFromCart = (sku: string) => {
    setCart((prev) => prev.filter((item) => item.sku !== sku))
  }

  const updateCartQty = (sku: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(sku)
      return
    }
    setCart((prev) => prev.map((item) => (item.sku === sku ? { ...item, quantity: qty } : item)))
  }

  const clearCart = () => setCart([])

  const toggleCompare = (sku: string) => {
    setCompareIds((prev) => {
      if (prev.includes(sku)) {
        showToast('Removed item from Compare')
        return prev.filter((id) => id !== sku)
      }
      if (prev.length >= 3) {
        showToast('Compare up to 3 appliances side by side')
        return [...prev.slice(1), sku]
      }
      showToast('Added item to Compare')
      return [...prev, sku]
    })
  }

  const clearCompare = () => setCompareIds([])

  const cartProducts = cart
    .map((item) => {
      const product = productsData.find((p) => p.sku === item.sku)
      return product ? { product, quantity: item.quantity } : null
    })
    .filter(Boolean) as Array<{ product: Product; quantity: number }>

  const cartCount = cartProducts.reduce((sum, item) => sum + item.quantity, 0)
  const cartTotal = cartProducts.reduce((sum, item) => sum + item.product.price * item.quantity, 0)

  return (
    <StoreContext.Provider
      value={{
        language,
        toggleLanguage,
        storeInfo,
        updateStoreInfo,
        resetStoreInfo,
        searchQuery,
        setSearchQuery,
        cart,
        cartCount,
        cartProducts,
        cartTotal,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        compareIds,
        toggleCompare,
        clearCompare,
        cartOpen,
        setCartOpen,
        compareOpen,
        setCompareOpen,
        rulesOpen,
        setRulesOpen,
        editStoreOpen,
        setEditStoreOpen,
        activeProductSku,
        setActiveProductSku,
        toastMessage,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider')
  }
  return ctx
}
