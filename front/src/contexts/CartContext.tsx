import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react"

export interface CartProduct {
  id: number
  title: string
  price: number
  description: string
  image: string
  category?: string
}

export interface CartItem extends CartProduct {
  quantity: number
}

interface CartState {
  items: CartItem[]
  totalItems: number
  totalPrice: number
}

type CartAction =
  | { type: "ADD_TO_CART"; payload: CartProduct }
  | { type: "REMOVE_FROM_CART"; payload: number }
  | { type: "UPDATE_QUANTITY"; payload: { id: number; quantity: number } }
  | { type: "RESTORE_CART"; payload: CartState }
  | { type: "CLEAR_CART" }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingIndex = state.items.findIndex((item) => item.id === action.payload.id)
      let updatedItems: CartItem[]
      if (existingIndex >= 0) {
        updatedItems = state.items.map((item, i) =>
          i === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        )
      } else {
        updatedItems = [...state.items, { ...action.payload, quantity: 1 }]
      }
      const totalItems = updatedItems.reduce((s, i) => s + i.quantity, 0)
      const totalPrice = updatedItems.reduce((s, i) => s + i.price * i.quantity, 0)
      return { items: updatedItems, totalItems, totalPrice }
    }
    case "REMOVE_FROM_CART": {
      const updatedItems = state.items.filter((item) => item.id !== action.payload)
      return { items: updatedItems, totalItems: updatedItems.reduce((s, i) => s + i.quantity, 0), totalPrice: updatedItems.reduce((s, i) => s + i.price * i.quantity, 0) }
    }
    case "UPDATE_QUANTITY": {
      const updatedItems = state.items
        .map((item) => item.id === action.payload.id ? { ...item, quantity: action.payload.quantity } : item)
        .filter((item) => item.quantity > 0)
      return { items: updatedItems, totalItems: updatedItems.reduce((s, i) => s + i.quantity, 0), totalPrice: updatedItems.reduce((s, i) => s + i.price * i.quantity, 0) }
    }
    case "RESTORE_CART":
      return action.payload
    case "CLEAR_CART":
      return { items: [], totalItems: 0, totalPrice: 0 }
    default:
      return state
  }
}

interface CartContextType {
  cart: CartState
  addToCart: (product: CartProduct) => void
  removeFromCart: (id: number) => void
  updateQuantity: (id: number, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [], totalItems: 0, totalPrice: 0 })

  useEffect(() => {
    const saved = localStorage.getItem("shopease_cart")
    if (saved) {
      try {
        const parsed: CartItem[] = JSON.parse(saved)
        const totalItems = parsed.reduce((s, i) => s + i.quantity, 0)
        const totalPrice = parsed.reduce((s, i) => s + i.price * i.quantity, 0)
        dispatch({ type: "RESTORE_CART", payload: { items: parsed, totalItems, totalPrice } })
      } catch {}
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("shopease_cart", JSON.stringify(state.items))
  }, [state.items])

  const addToCart = (product: CartProduct) => dispatch({ type: "ADD_TO_CART", payload: product })
  const removeFromCart = (id: number) => dispatch({ type: "REMOVE_FROM_CART", payload: id })
  const updateQuantity = (id: number, quantity: number) => dispatch({ type: "UPDATE_QUANTITY", payload: { id, quantity } })
  const clearCart = () => dispatch({ type: "CLEAR_CART" })

  return (
    <CartContext.Provider value={{ cart: state, addToCart, removeFromCart, updateQuantity, clearCart }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}
