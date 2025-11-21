import { FiShoppingCart, FiCheck, FiTrash2, FiEdit } from 'react-icons/fi'
import { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'
import { toast } from 'react-toastify'
import { formatCurrency } from '../utils/format'

const ProductCard = ({ product, onApprove, onDelete, editable = false }) => {
  const { currentUser } = useAuth()
  const { addToCart } = useCart()
  const [isHovered, setIsHovered] = useState(false)
  
  const handleAddToCart = () => {
    addToCart(product)
  }
  
  const handleApprove = () => {
    onApprove(product.id)
    toast.success(`${product.name} has been approved`)
  }
  
  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${product.name}?`)) {
      onDelete(product.id)
      toast.info(`${product.name} has been deleted`)
    }
  }
  
  return (
    <div 
      className="card overflow-hidden transition-transform duration-200 hover:-translate-y-1"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image container with overlay */}
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out"
          style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
        />
        
        {/* Category tag */}
        <div className="absolute top-2 left-2 bg-primary-700 text-white text-xs py-1 px-2 rounded">
          {product.category}
        </div>
        
        {/* Approval status for admin */}
        {currentUser && currentUser.role === 'admin' && !product.approved && (
          <div className="absolute top-2 right-2 bg-warning-500 text-white text-xs py-1 px-2 rounded">
            Pending
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mt-3">
          <span className="text-primary-700 font-bold text-lg">
            {formatCurrency(product.price)}
          </span>
          
          {/* Action buttons based on user role */}
          {currentUser && currentUser.role === 'admin' ? (
            <div className="flex space-x-2">
              {!product.approved && (
                <button 
                  onClick={handleApprove}
                  className="p-2 text-success-500 hover:bg-success-500 hover:text-white rounded-full transition-colors"
                  aria-label="Approve product"
                >
                  <FiCheck size={18} />
                </button>
              )}
              <button 
                onClick={handleDelete}
                className="p-2 text-error-500 hover:bg-error-500 hover:text-white rounded-full transition-colors"
                aria-label="Delete product"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          ) : editable ? (
            <div className="flex space-x-2">
              <button 
                className="p-2 text-accent-700 hover:bg-accent-700 hover:text-white rounded-full transition-colors"
                aria-label="Edit product"
              >
                <FiEdit size={18} />
              </button>
              <button 
                onClick={handleDelete}
                className="p-2 text-error-500 hover:bg-error-500 hover:text-white rounded-full transition-colors"
                aria-label="Delete product"
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          ) : (
            <button 
              onClick={handleAddToCart}
              className="btn-primary rounded-full p-2 flex items-center justify-center"
              aria-label="Add to cart"
            >
              <FiShoppingCart size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductCard