import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FiTrash2, FiPlus, FiMinus, FiArrowLeft, FiCheck, FiShoppingBag } from 'react-icons/fi'
import { useCart } from '../../contexts/CartContext'

const Cart = () => {
  const { 
    cartItems, 
    removeFromCart, 
    updateQuantity, 
    getTotalPrice,
    clearCart,
    checkout
  } = useCart()
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [orderId, setOrderId] = useState('')
  
  const handleCheckout = async () => {
    if (cartItems.length === 0) return
    
    setIsSubmitting(true)
    
    try {
      // Simulate checkout process
      const result = await checkout()
      
      if (result.success) {
        setOrderId(result.orderId)
        setShowSuccess(true)
      }
    } catch (error) {
      console.error('Checkout failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  if (showSuccess) {
    return (
      <div className="container-custom mx-auto py-12">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-success-500 p-6 text-white text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-white rounded-full p-3">
                <FiCheck className="text-success-500 text-3xl" />
              </div>
            </div>
            <h2 className="text-2xl font-bold">Order Complete!</h2>
            <p className="mt-2">Your order has been processed successfully</p>
          </div>
          
          <div className="p-6">
            <div className="mb-6">
              <p className="text-gray-700">
                Thank you for your purchase. Your order ID is: <span className="font-semibold">{orderId}</span>
              </p>
              <p className="text-gray-600 mt-2">
                A confirmation email has been sent to your registered email address.
              </p>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <h3 className="font-semibold mb-2">What happens next?</h3>
              <p className="text-gray-600 mb-4">
                Your order will be processed and you'll receive updates on the delivery status.
              </p>
            </div>
            
            <Link
              to="/buyer"
              className="btn btn-primary w-full flex justify-center items-center mt-4"
            >
              <FiShoppingBag className="mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }
  
  return (
    <div className="container-custom mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Cart</h1>
        <p className="text-gray-600">Review your items and checkout</p>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="text-gray-400 mb-4">
            <FiShoppingBag className="mx-auto text-5xl" />
          </div>
          <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-6">
            Looks like you haven't added any products to your cart yet.
          </p>
          <Link
            to="/buyer"
            className="btn btn-primary flex items-center justify-center mx-auto"
          >
            <FiArrowLeft className="mr-2" />
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-lg">
                    Shopping Cart ({cartItems.length} items)
                  </h2>
                  <button
                    onClick={clearCart}
                    className="text-red-500 text-sm hover:underline flex items-center"
                  >
                    <FiTrash2 className="mr-1" /> Clear Cart
                  </button>
                </div>
              </div>
              
              <div>
                {cartItems.map(item => (
                  <div
                    key={item.id}
                    className="flex items-center p-4 border-b border-gray-200 last:border-0"
                  >
                    <div className="w-20 h-20 flex-shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover rounded-md"
                      />
                    </div>
                    
                    <div className="ml-4 flex-grow">
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500">
                        {item.category}
                      </p>
                      
                      <div className="flex items-center mt-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-full border border-gray-300 hover:bg-gray-100"
                          aria-label="Decrease quantity"
                        >
                          <FiMinus size={14} />
                        </button>
                        
                        <span className="mx-2 min-w-[32px] text-center">
                          {item.quantity}
                        </span>
                        
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-full border border-gray-300 hover:bg-gray-100"
                          aria-label="Increase quantity"
                        >
                          <FiPlus size={14} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="ml-4 text-right">
                      <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                      <p className="text-sm text-gray-500">
                        ${item.price.toFixed(2)} each
                      </p>
                      
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 text-sm hover:underline mt-1"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="font-semibold text-lg mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span>${(getTotalPrice() * 0.07).toFixed(2)}</span>
                </div>
                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>${(getTotalPrice() * 1.07).toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleCheckout}
                disabled={isSubmitting}
                className="btn btn-primary w-full flex justify-center items-center"
              >
                {isSubmitting ? (
                  <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
                ) : (
                  'Proceed to Checkout'
                )}
              </button>
              
              <Link
                to="/buyer"
                className="flex items-center justify-center mt-4 text-primary-700 hover:underline"
              >
                <FiArrowLeft className="mr-2" />
                Continue Shopping
              </Link>
              
              <div className="mt-6 text-xs text-gray-500 bg-gray-50 p-3 rounded">
                <p>This is a simulation. No actual payment will be processed.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart