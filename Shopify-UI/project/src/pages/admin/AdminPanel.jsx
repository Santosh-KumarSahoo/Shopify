import { Link } from 'react-router-dom'
import { FiUsers, FiPackage, FiCheck, FiClock } from 'react-icons/fi'
import { mockUsers, mockProducts } from '../../data/mockData'

const AdminPanel = () => {
  // Calculate stats
  const totalUsers = mockUsers.filter(user => user.role !== 'admin').length
  const totalProducts = mockProducts.length
  const pendingProducts = mockProducts.filter(product => !product.approved).length
  const approvedProducts = mockProducts.filter(product => product.approved).length
  
  return (
    <div className="container-custom mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">
          Manage users and products on the AgriVerse platform
        </p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Users */}
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-primary-700">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-primary-100 text-primary-700 mr-4">
              <FiUsers size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-2xl font-bold">{totalUsers}</p>
            </div>
          </div>
          <Link 
            to="/admin/users"
            className="mt-4 inline-block text-primary-700 text-sm hover:underline"
          >
            View All Users →
          </Link>
        </div>
        
        {/* Total Products */}
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-accent-700">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-accent-100 text-accent-700 mr-4">
              <FiPackage size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Products</p>
              <p className="text-2xl font-bold">{totalProducts}</p>
            </div>
          </div>
          <Link 
            to="/admin/products"
            className="mt-4 inline-block text-accent-700 text-sm hover:underline"
          >
            View All Products →
          </Link>
        </div>
        
        {/* Approved Products */}
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-success-500">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-success-500 mr-4">
              <FiCheck size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Approved Products</p>
              <p className="text-2xl font-bold">{approvedProducts}</p>
            </div>
          </div>
          <Link 
            to="/admin/products"
            className="mt-4 inline-block text-success-500 text-sm hover:underline"
          >
            View Approved →
          </Link>
        </div>
        
        {/* Pending Approval */}
        <div className="bg-white p-6 rounded-lg shadow-md border-t-4 border-warning-500">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-yellow-100 text-warning-500 mr-4">
              <FiClock size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Pending Approval</p>
              <p className="text-2xl font-bold">{pendingProducts}</p>
            </div>
          </div>
          <Link 
            to="/admin/products"
            className="mt-4 inline-block text-warning-500 text-sm hover:underline"
          >
            Review Pending →
          </Link>
        </div>
      </div>
      
      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Quick Actions</h2>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link 
            to="/admin/users"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <h3 className="font-semibold mb-2 flex items-center">
              <FiUsers className="mr-2 text-primary-700" />
              Manage Users
            </h3>
            <p className="text-sm text-gray-600">
              View, edit, or remove users from the platform
            </p>
          </Link>
          
          <Link 
            to="/admin/products"
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <h3 className="font-semibold mb-2 flex items-center">
              <FiPackage className="mr-2 text-accent-700" />
              Manage Products
            </h3>
            <p className="text-sm text-gray-600">
              Review and approve product submissions
            </p>
          </Link>
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="p-4 bg-gray-50 border-b border-gray-200">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="p-2 rounded-full bg-green-100 text-success-500 mr-3">
                <FiCheck size={16} />
              </div>
              <div>
                <p className="text-sm">
                  <span className="font-medium">Product Approved:</span> Organic Apples
                </p>
                <p className="text-xs text-gray-500">2 hours ago</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="p-2 rounded-full bg-blue-100 text-primary-700 mr-3">
                <FiUsers size={16} />
              </div>
              <div>
                <p className="text-sm">
                  <span className="font-medium">New User:</span> Sarah Johnson registered as a buyer
                </p>
                <p className="text-xs text-gray-500">1 day ago</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="p-2 rounded-full bg-yellow-100 text-warning-500 mr-3">
                <FiClock size={16} />
              </div>
              <div>
                <p className="text-sm">
                  <span className="font-medium">New Product:</span> Fresh Spinach pending approval
                </p>
                <p className="text-xs text-gray-500">2 days ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminPanel