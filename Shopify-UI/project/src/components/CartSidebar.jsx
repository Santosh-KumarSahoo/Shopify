import { useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiX, FiPlus, FiMinus, FiArrowRight } from 'react-icons/fi'
import { useCart } from '../contexts/CartContext'

const CartSidebar = ({ isOpen }) => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    getTotalPrice, 
    toggleCart 
  } = useCart()
  
  const cartRef = useRef(null)
  
  // Close cart when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && cartRef.current && !cartRef.current.contains(event.target)) {
        toggleCart()
      }
    }
    
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isOpen, toggleCart])
  
  // Prevent body scroll when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])
  
  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />
      
      {/* Cart sidebar */}
      <div 
        ref={cartRef}
        className={`fixed top-0 right-0 w-full max-w-md h-full bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="px-4 py-4 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-xl font-semibold">Your Cart</h2>
            <button 
              onClick={toggleCart}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Close cart"
            >
              <FiX size={20} />
            </button>
          </div>
          
          {/* Cart items */}
          {cartItems.length === 0 ? (
            <div className="flex-grow flex flex-col items-center justify-center p-4 text-gray-500">
              <p className="text-lg mb-4">Your cart is empty</p>
              <button 
                onClick={toggleCart}
                className="btn btn-primary flex items-center"
              >
                Continue Shopping
                <FiArrowRight className="ml-2" />
              </button>
            </div>
          ) : (
            <div className="flex-grow overflow-y-auto py-4 px-4">
              {cartItems.map(item => (
                <div 
                  key={item.id} 
                  className="flex items-center py-4 border-b border-gray-200 last:border-0"
                >
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-md mr-4" 
                  />
                  
                  <div className="flex-grow">
                    <h3 className="font-medium">{item.name}</h3>
                    <p className="text-green-700 font-medium">${item.price.toFixed(2)}</p>
                    
                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 rounded-full border border-gray-300 hover:bg-gray-100"
                        aria-label="Decrease quantity"
                      >
                        <FiMinus size={14} />
                      </button>
                      
                      <span className="mx-2 min-w-[25px] text-center">
                        {item.quantity}
                      </span>
                      
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 rounded-full border border-gray-300 hover:bg-gray-100"
                        aria-label="Increase quantity"
                      >
                        <FiPlus size={14} />
                      </button>
                      
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-4 text-red-500 text-sm hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  
                  <p className="font-semibold ml-4">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}
          
          {/* Footer */}
          {cartItems.length > 0 && (
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between text-lg font-semibold mb-4">
                <span>Total:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              
              <Link 
                to="/cart"
                onClick={toggleCart}
                className="btn btn-primary w-full flex justify-center items-center"
              >
                Proceed to Checkout
                <FiArrowRight className="ml-2" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </>
  )
}

export default CartSidebar