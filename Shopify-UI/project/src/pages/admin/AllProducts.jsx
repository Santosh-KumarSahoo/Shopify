import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowLeft, FiSearch, FiCheck, FiClock } from 'react-icons/fi'
import { mockProducts, categories } from '../../data/mockData'
import ProductCard from '../../components/ProductCard'

const AllProducts = () => {
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [filterStatus, setFilterStatus] = useState('all')
  
  // Initialize products
  useEffect(() => {
    setProducts(mockProducts)
    setFilteredProducts(mockProducts)
  }, [])
  
  // Apply filters when dependencies change
  useEffect(() => {
    let result = [...products]
    
    // Apply category filter
    if (selectedCategory !== 'All') {
      result = result.filter(product => product.category === selectedCategory)
    }
    
    // Apply status filter
    if (filterStatus === 'approved') {
      result = result.filter(product => product.approved)
    } else if (filterStatus === 'pending') {
      result = result.filter(product => !product.approved)
    }
    
    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        product => 
          product.name.toLowerCase().includes(query) || 
          product.description.toLowerCase().includes(query)
      )
    }
    
    setFilteredProducts(result)
  }, [products, selectedCategory, filterStatus, searchQuery])
  
  // Approve product
  const handleApproveProduct = (productId) => {
    const updatedProducts = products.map(product => 
      product.id === productId 
        ? { ...product, approved: true } 
        : product
    )
    setProducts(updatedProducts)
  }
  
  // Delete product
  const handleDeleteProduct = (productId) => {
    const updatedProducts = products.filter(product => product.id !== productId)
    setProducts(updatedProducts)
  }
  
  return (
    <div className="container-custom mx-auto py-8">
      <div className="flex items-center mb-8">
        <Link 
          to="/admin"
          className="mr-4 text-primary-700 hover:underline flex items-center"
        >
          <FiArrowLeft className="mr-1" />
          Back
        </Link>
        <h1 className="text-3xl font-bold">Manage Products</h1>
      </div>
      
      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow-sm mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          {/* Search Input */}
          <div className="w-full md:w-1/3">
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input"
            />
          </div>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input"
              >
                <option value="All">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
            
            {/* Status Filter */}
            <div>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="input"
              >
                <option value="all">All Status</option>
                <option value="approved">Approved</option>
                <option value="pending">Pending Approval</option>
              </select>
            </div>
          </div>
        </div>
      </div>
      
      {/* Status Tabs */}
      <div className="mb-8">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            <button
              onClick={() => setFilterStatus('all')}
              className={`py-4 px-6 font-medium text-sm border-b-2 ${
                filterStatus === 'all'
                  ? 'border-primary-700 text-primary-700'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              All Products
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={`py-4 px-6 font-medium text-sm border-b-2 flex items-center ${
                filterStatus === 'pending'
                  ? 'border-warning-500 text-warning-500'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FiClock className="mr-2" />
              Pending Approval
            </button>
            <button
              onClick={() => setFilterStatus('approved')}
              className={`py-4 px-6 font-medium text-sm border-b-2 flex items-center ${
                filterStatus === 'approved'
                  ? 'border-success-500 text-success-500'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <FiCheck className="mr-2" />
              Approved
            </button>
          </nav>
        </div>
      </div>
      
      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product}
              onApprove={handleApproveProduct}
              onDelete={handleDeleteProduct}
            />
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-lg text-gray-500">No products found. Try adjusting your filters.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AllProducts