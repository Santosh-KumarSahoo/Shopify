import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiUpload, FiArrowLeft, FiImage } from 'react-icons/fi'
import { categories } from '../../data/mockData'
import { useAuth } from '../../contexts/AuthContext'
import { toast } from 'react-toastify'
import { formatCurrency } from '../../utils/format'

const UploadProduct = () => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [imagePreview, setImagePreview] = useState('')
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const fileInputRef = useRef(null)
  const { currentUser } = useAuth()
  const navigate = useNavigate()
  
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setErrors(prev => ({
          ...prev,
          image: 'Image size should be less than 5MB'
        }))
        return
      }
      
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          image: 'Please upload an image file'
        }))
        return
      }
      
      setImageFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result)
      }
      reader.readAsDataURL(file)
      
      // Clear error if exists
      if (errors.image) {
        setErrors(prev => ({
          ...prev,
          image: ''
        }))
      }
    }
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required'
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required'
    }
    
    if (!formData.price) {
      newErrors.price = 'Price is required'
    } else if (isNaN(formData.price) || Number(formData.price) <= 0) {
      newErrors.price = 'Price must be a positive number'
    }
    
    if (!formData.category) {
      newErrors.category = 'Category is required'
    }
    
    if (!imageFile) {
      newErrors.image = 'Product image is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (validateForm()) {
      setIsSubmitting(true)
      
      // Prepare form data for API
      const productData = new FormData()
      productData.append('name', formData.name)
      productData.append('description', formData.description)
      productData.append('price', formData.price)
      productData.append('category', formData.category)
      productData.append('image', imageFile)
      productData.append('farmer', currentUser.id)
      
      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000))
        toast.success('Product uploaded successfully! Waiting for admin approval.')
        navigate('/farmer')
      } catch (error) {
        toast.error('Failed to upload product. Please try again.')
      } finally {
        setIsSubmitting(false)
      }
    }
  }
  
  return (
    <div className="container-custom mx-auto py-8">
      <div className="mb-8">
        <button 
          onClick={() => navigate('/farmer')}
          className="flex items-center text-primary-700 hover:underline"
        >
          <FiArrowLeft className="mr-2" />
          Back to Dashboard
        </button>
        
        <h1 className="text-3xl font-bold mt-4 mb-2">Upload New Product</h1>
        <p className="text-gray-600">Add your sustainable product to the marketplace</p>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                Product Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className={`input ${errors.name ? 'border-red-500' : ''}`}
                placeholder="e.g., Organic Apples"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>
            
            {/* Price */}
            <div>
              <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
                Price (INR) *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500">₹</span>
                </div>
                <input
                  id="price"
                  name="price"
                  type="text"
                  value={formData.price}
                  onChange={handleChange}
                  className={`input pl-7 ${errors.price ? 'border-red-500' : ''}`}
                  placeholder="0"
                />
              </div>
              {errors.price && (
                <p className="mt-1 text-sm text-red-500">{errors.price}</p>
              )}
            </div>
            
            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`input ${errors.category ? 'border-red-500' : ''}`}
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-500">{errors.category}</p>
              )}
            </div>
            
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Product Image *
              </label>
              <div 
                className={`border-2 border-dashed rounded-lg p-4 text-center cursor-pointer hover:border-primary-500 transition-colors ${
                  errors.image ? 'border-red-500' : 'border-gray-300'
                }`}
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageChange}
                />
                <div className="flex flex-col items-center">
                  <FiImage className="w-8 h-8 text-gray-400" />
                  <p className="mt-2 text-sm text-gray-500">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-gray-400">
                    PNG, JPG up to 5MB
                  </p>
                </div>
              </div>
              {errors.image && (
                <p className="mt-1 text-sm text-red-500">{errors.image}</p>
              )}
            </div>
            
            {/* Description */}
            <div className="md:col-span-2">
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description *
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                value={formData.description}
                onChange={handleChange}
                className={`input ${errors.description ? 'border-red-500' : ''}`}
                placeholder="Describe your product..."
              ></textarea>
              {errors.description && (
                <p className="mt-1 text-sm text-red-500">{errors.description}</p>
              )}
            </div>
          </div>
          
          {/* Image Preview */}
          {imagePreview && (
            <div className="mt-6 border rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Image Preview:</h3>
              <img
                src={imagePreview}
                alt="Product preview"
                className="h-48 w-auto object-cover rounded"
              />
            </div>
          )}
          
          {/* Submit Button */}
          <div className="mt-8 flex items-center justify-end">
            <button
              type="button"
              onClick={() => navigate('/farmer')}
              className="mr-4 text-gray-600 hover:text-gray-900"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary flex items-center"
            >
              {isSubmitting ? (
                <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full mr-2"></div>
              ) : (
                <FiUpload className="mr-2" />
              )}
              Upload Product
            </button>
          </div>
          
          <div className="mt-4 text-xs text-gray-500">
            <p>* Required fields</p>
            <p>
              Note: All new products require admin approval before appearing in the marketplace.
            </p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default UploadProduct