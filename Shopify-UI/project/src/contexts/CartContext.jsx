import { createContext, useContext, useState, useEffect } from 'react'
import { toast } from 'react-toastify'

const CartContext = createContext()

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('agriverse_cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  
  const [cartOpen, setCartOpen] = useState(false)

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('agriverse_cart', JSON.stringify(cartItems))
  }, [cartItems])

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    setCartItems(prevItems => {
      // Check if item already exists in cart
      const existingItem = prevItems.find(item => item.id === product.id)
      
      if (existingItem) {
        // Update quantity if item exists
        const updatedItems = prevItems.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + quantity } 
            : item
        )
        toast.success(`Updated quantity of ${product.name} in cart`)
        return updatedItems
      } else {
        // Add new item if it doesn't exist
        toast.success(`Added ${product.name} to cart`)
        return [...prevItems, { ...product, quantity }]
      }
    })
  }

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems(prevItems => {
      const item = prevItems.find(item => item.id === productId)
      if (item) {
        toast.info(`Removed ${item.name} from cart`)
      }
      return prevItems.filter(item => item.id !== productId)
    })
  }

  // Update item quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeFromCart(productId)
      return
    }
    
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === productId 
          ? { ...item, quantity } 
          : item
      )
    )
  }

  // Clear cart
  const clearCart = () => {
    setCartItems([])
    toast.info('Cart cleared')
  }

  // Calculate total price
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  // Get total items count
  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0)
  }

  // Simulate checkout
  const checkout = () => {
    // In a real app, this would send data to a payment processor
    return new Promise((resolve) => {
      setTimeout(() => {
        clearCart()
        resolve({ success: true, orderId: `ORD-${Date.now()}` })
      }, 1500)
    })
  }

  const toggleCart = () => {
    setCartOpen(prev => !prev)
  }

  const value = {
    cartItems,
    cartOpen,
    toggleCart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
    checkout
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}