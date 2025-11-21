import { createContext, useContext, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import api, { auth } from '../utils/api' // Import your updated API service

const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  
  // Check if user is already logged in
  const checkAuthState = useCallback(() => {
    setLoading(true)
    const storedUser = localStorage.getItem('agriverse_user')
    const token = localStorage.getItem('agriverse_token')
      
    if (storedUser && token) {
      try {
        setCurrentUser(JSON.parse(storedUser))
      } catch (error) {
        console.error('Failed to parse stored user:', error)
        localStorage.removeItem('agriverse_user')
        localStorage.removeItem('agriverse_token')
      }
    }
      
    setLoading(false)
  }, [])
  
  // Login function - connects to backend
  const login = async (email, password) => {
    setLoading(true)
    
    try {
      const response = await auth.login({ email, password })
      
      if (response.data && response.data.token) {
        // Extract user data and token from response
        const { token, user } = response.data
        
        // Save token and user data
        localStorage.setItem('agriverse_token', token)
        localStorage.setItem('agriverse_user', JSON.stringify(user))
        
        // Set current user
        setCurrentUser(user)
        
        // Redirect based on role (maintain your existing logic)
        if (user.role === 'admin') {
          navigate('/admin')
        } else if (user.role === 'buyer') {
          navigate('/buyer')
        } else if (user.role === 'farmer' || user.role === 'coordinator') {
          navigate('/farmer')
        }
        
        toast.success('Login successful!')
      }
    } catch (error) {
      console.error('Login error:', error)
      const errorMessage = error.response?.data?.message || 'Invalid email or password'
      toast.error(errorMessage)
    } finally {
      setLoading(false)
    }
  }
  
  // Register function - connects to backend
  const register = async (name, email, password, role) => {
    setLoading(true)
    
    try {
      // Prepare user data as expected by your backend
      const userData = {
        name,
        email,
        password,
        role // Note: Your backend might not need this field, depending on your User model
      }
      
      // Send registration request to backend
      const response = await auth.register(userData)
      
      if (response.status === 201) { // Created status code
        toast.success('Registration successful! Please login.')
        navigate('/login')
        return true
      }
    } catch (error) {
      console.error('Registration error:', error)
      
      // Handle specific error cases
      if (error.response?.status === 409) { // Conflict - user already exists
        toast.error('User with this email already exists')
      } else {
        toast.error(error.response?.data?.message || 'Registration failed. Please try again.')
      }
      return false
    } finally {
      setLoading(false)
    }
  }
  
  // Logout function
  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('agriverse_user')
    localStorage.removeItem('agriverse_token')
    navigate('/')
    toast.info('You have been logged out')
  }
  
  const value = {
    currentUser,
    loading,
    login,
    register,
    logout,
    checkAuthState
  }
  
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}