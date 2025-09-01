import { create } from 'zustand'
import { CartItem, Cart } from '@/types'
import { cart as cartApi } from '@/lib/api'
import toast from 'react-hot-toast'

interface CartStore {
  items: CartItem[]
  total: number
  itemCount: number
  isLoading: boolean
  fetchCart: () => Promise<void>
  addToCart: (productId: string, quantity: number) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  removeFromCart: (itemId: string) => Promise<void>
  clearCart: () => Promise<void>
  setCart: (cart: Cart) => void
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  total: 0,
  itemCount: 0,
  isLoading: false,

  fetchCart: async () => {
    try {
      set({ isLoading: true })
      const response = await cartApi.get()
      const cart = response.data
      set({
        items: cart.items,
        total: cart.total,
        itemCount: cart.itemCount,
      })
    } catch (error) {
      console.error('Error fetching cart:', error)
      toast.error('Failed to load cart')
    } finally {
      set({ isLoading: false })
    }
  },

  addToCart: async (productId: string, quantity: number) => {
    try {
      set({ isLoading: true })
      await cartApi.addItem(productId, quantity)
      await get().fetchCart()
      toast.success('Added to cart')
    } catch (error) {
      console.error('Error adding to cart:', error)
      toast.error('Failed to add to cart')
    } finally {
      set({ isLoading: false })
    }
  },

  updateQuantity: async (itemId: string, quantity: number) => {
    try {
      set({ isLoading: true })
      await cartApi.updateItem(itemId, quantity)
      await get().fetchCart()
      toast.success('Cart updated')
    } catch (error) {
      console.error('Error updating cart:', error)
      toast.error('Failed to update cart')
    } finally {
      set({ isLoading: false })
    }
  },

  removeFromCart: async (itemId: string) => {
    try {
      set({ isLoading: true })
      await cartApi.removeItem(itemId)
      await get().fetchCart()
      toast.success('Item removed from cart')
    } catch (error) {
      console.error('Error removing from cart:', error)
      toast.error('Failed to remove item')
    } finally {
      set({ isLoading: false })
    }
  },

  clearCart: async () => {
    try {
      set({ isLoading: true })
      await cartApi.clear()
      set({
        items: [],
        total: 0,
        itemCount: 0,
      })
      toast.success('Cart cleared')
    } catch (error) {
      console.error('Error clearing cart:', error)
      toast.error('Failed to clear cart')
    } finally {
      set({ isLoading: false })
    }
  },

  setCart: (cart: Cart) => {
    set({
      items: cart.items,
      total: cart.total,
      itemCount: cart.itemCount,
    })
  },
}))
