import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'

// Pages
import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import BuyerDashboard from './pages/buyer/BuyerDashboard'
import FarmerDashboard from './pages/farmer/FarmerDashboard'
import AdminPanel from './pages/admin/AdminPanel'
import Cart from './pages/buyer/Cart'
import NotFound from './pages/NotFound'
import UploadProduct from './pages/farmer/UploadProduct'
import AllUsers from './pages/admin/AllUsers'
import AllProducts from './pages/admin/AllProducts'

// Components
import ProtectedRoute from './components/ProtectedRoute'
import Layout from './components/Layout'

function App() {
  const { checkAuthState } = useAuth()

  useEffect(() => {
    checkAuthState()
  }, [checkAuthState])

  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />

        {/* Buyer routes */}
        <Route path="buyer" element={
          <ProtectedRoute allowedRoles={['buyer']}>
            <BuyerDashboard />
          </ProtectedRoute>
        } />
        <Route path="cart" element={
          <ProtectedRoute allowedRoles={['buyer']}>
            <Cart />
          </ProtectedRoute>
        } />

        {/* Farmer routes */}
        <Route path="farmer" element={
          <ProtectedRoute allowedRoles={['farmer', 'coordinator']}>
            <FarmerDashboard />
          </ProtectedRoute>
        } />
        <Route path="upload-product" element={
          <ProtectedRoute allowedRoles={['farmer', 'coordinator']}>
            <UploadProduct />
          </ProtectedRoute>
        } />

        {/* Admin routes */}
        <Route path="admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPanel />
          </ProtectedRoute>
        } />
        <Route path="admin/users" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AllUsers />
          </ProtectedRoute>
        } />
        <Route path="admin/products" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AllProducts />
          </ProtectedRoute>
        } />

        {/* Catch-all and redirection */}
        <Route path="404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Route>
    </Routes>
  )
}

export default App