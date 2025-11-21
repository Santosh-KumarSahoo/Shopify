import axios from 'axios'

// Base API configuration
const api = axios.create({
  baseURL: 'http://localhost:8080/users', // Change this to match your Spring Boot backend URL
  headers: {
    'Content-Type': 'application/json'
  }
})

// Auth endpoints
export const auth = {
  login: (credentials) => api.post('/login', credentials),
  register: (userData) => api.post('/register', userData),
  logout: () => api.post('/logout'),
  verifyToken: () => api.get('/verify-token')
}

// Product endpoints
export const products = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (productData) => {
    const formData = new FormData()
    Object.keys(productData).forEach(key => {
      formData.append(key, productData[key])
    })
    return api.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  },
  update: (id, productData) => api.put(`/products/${id}`, productData),
  delete: (id) => api.delete(`/products/${id}`),
  approve: (id) => api.patch(`/products/${id}/approve`)
}

// Cart endpoints
export const cart = {
  get: () => api.get('/cart'),
  add: (productId, quantity) => api.post('/cart/items', { productId, quantity }),
  update: (productId, quantity) => api.put(`/cart/items/${productId}`, { quantity }),
  remove: (productId) => api.delete(`/cart/items/${productId}`),
  clear: () => api.delete('/cart')
}

// Order endpoints
export const orders = {
  create: (orderData) => api.post('/orders', orderData),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`)
}

// User endpoints
export const users = {
  getAll: () => api.get('/users'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, userData) => api.put(`/users/${id}`, userData),
  delete: (id) => api.delete(`/users/${id}`)
}

// Request interceptor for adding auth token
api.interceptors.request.use(config => {
  const token = localStorage.getItem('agriverse_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor for handling errors
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      localStorage.removeItem('agriverse_token')
      localStorage.removeItem('agriverse_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api