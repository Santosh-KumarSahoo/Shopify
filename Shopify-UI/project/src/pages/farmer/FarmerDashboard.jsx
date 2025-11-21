import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FiPlus } from 'react-icons/fi'
import { mockProducts } from '../../data/mockData'
import { useAuth } from '../../contexts/AuthContext'
import ProductCard from '../../components/ProductCard'

const FarmerDashboard = () => {
  const [myProducts, setMyProducts] = useState([])
  const [pendingProducts, setPendingProducts] = useState([])
  const [approvedProducts, setApprovedProducts] = useState([])
  const { currentUser } = useAuth()
  
  useEffect(() => {
    if (currentUser) {
      const userProducts = mockProducts.filter(
        product => product.farmer === currentUser.id
      )
      
      setMyProducts(userProducts)
      setPendingProducts(userProducts.filter(product => !product.approved))
      setApprovedProducts(userProducts.filter(product => product.approved))
    }
  }, [currentUser])
  
  const handleDelete = (productId) => {
    // In a real app, this would send a request to the server
    const updatedProducts = myProducts.filter(p => p.id !== productId)
    setMyProducts(updatedProducts)
    setPendingProducts(updatedProducts.filter(p => !p.approved))
    setApprovedProducts(updatedProducts.filter(p => p.approved))
  }
  
  return (
    <div className="container-custom mx-auto py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Farmer Dashboard</h1>
          <p className="text-gray-600">
            {currentUser?.role === 'coordinator' ? 
              'Manage your farm products as a coordinator' : 
              'Manage your sustainable farm products'
            }
          </p>
        </div>
        
        <Link
          to="/upload-product"
          className="btn btn-primary mt-4 md:mt-0 flex items-center justify-center md:justify-start"
        >
          <FiPlus className="mr-2" />
          Add New Product
        </Link>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-primary-700">
          <h2 className="text-lg font-semibold text-gray-600">Total Products</h2>
          <p className="text-3xl font-bold">{myProducts.length}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-accent-700">
          <h2 className="text-lg font-semibold text-gray-600">Approved</h2>
          <p className="text-3xl font-bold">{approvedProducts.length}</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-warning-500">
          <h2 className="text-lg font-semibold text-gray-600">Pending Approval</h2>
          <p className="text-3xl font-bold">{pendingProducts.length}</p>
        </div>
      </div>
      
      {/* Your Products */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Your Products</h2>
        </div>
        
        {myProducts.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            <p>You haven't added any products yet.</p>
            <Link
              to="/upload-product"
              className="mt-4 inline-block text-primary-700 hover:underline"
            >
              Add your first product
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
            {myProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onDelete={handleDelete}
                editable={true}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Pending Approval */}
      {pendingProducts.length > 0 && (
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="p-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Pending Approval</h2>
            <p className="text-sm text-gray-500 mt-1">
              These products are waiting for admin approval before they appear in the marketplace
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
            {pendingProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onDelete={handleDelete}
                editable={true}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default FarmerDashboard