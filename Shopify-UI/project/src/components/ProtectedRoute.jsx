import { Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { currentUser, loading } = useAuth()
  
  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-700"></div>
      </div>
    )
  }
  
  // Check if user is logged in
  if (!currentUser) {
    return <Navigate to="/login" replace />
  }
  
  // Check if user has required role
  if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.role)) {
    // Redirect to appropriate dashboard based on role
    if (currentUser.role === 'buyer') {
      return <Navigate to="/buyer" replace />
    } else if (currentUser.role === 'farmer' || currentUser.role === 'coordinator') {
      return <Navigate to="/farmer" replace />
    } else if (currentUser.role === 'admin') {
      return <Navigate to="/admin" replace />
    } else {
      return <Navigate to="/" replace />
    }
  }
  
  return children
}

export default ProtectedRoute