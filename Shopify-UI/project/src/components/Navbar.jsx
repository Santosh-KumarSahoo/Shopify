import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { FiShoppingCart, FiMenu, FiX, FiUser } from 'react-icons/fi'
import { useAuth } from '../contexts/AuthContext'
import { useCart } from '../contexts/CartContext'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const { currentUser, logout } = useAuth()
  const { toggleCart, getTotalItems } = useCart()
  const navigate = useNavigate()
  const location = useLocation()
  
  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location.pathname])
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)
  
  const navbarClass = `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
    isScrolled 
      ? 'bg-white shadow-md py-2' 
      : 'bg-transparent py-4'
  }`
  
  return (
    <>
      <nav className={navbarClass}>
        <div className="container-custom mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link 
            to="/" 
            className="text-2xl font-bold flex items-center"
          >
            <span className="text-primary-700">Agri</span>
            <span className="text-accent-700">Verse</span>
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="hover:text-primary-700 transition-colors"
            >
              Home
            </Link>
            
            {currentUser ? (
              // Logged in user menu
              <>
                {currentUser.role === 'buyer' && (
                  <Link 
                    to="/buyer" 
                    className="hover:text-primary-700 transition-colors"
                  >
                    Marketplace
                  </Link>
                )}
                
                {(currentUser.role === 'farmer' || currentUser.role === 'coordinator') && (
                  <>
                    <Link 
                      to="/farmer" 
                      className="hover:text-primary-700 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link 
                      to="/upload-product" 
                      className="hover:text-primary-700 transition-colors"
                    >
                      Upload
                    </Link>
                  </>
                )}
                
                {currentUser.role === 'admin' && (
                  <>
                    <Link 
                      to="/admin" 
                      className="hover:text-primary-700 transition-colors"
                    >
                      Dashboard
                    </Link>
                    <Link 
                      to="/admin/users" 
                      className="hover:text-primary-700 transition-colors"
                    >
                      Users
                    </Link>
                    <Link 
                      to="/admin/products" 
                      className="hover:text-primary-700 transition-colors"
                    >
                      Products
                    </Link>
                  </>
                )}
                
                <div className="relative group">
                  <button className="flex items-center hover:text-primary-700 transition-colors">
                    <FiUser className="mr-1" />
                    {currentUser.name.split(' ')[0]}
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <div className="px-4 py-2 text-sm text-gray-700 border-b">
                      {currentUser.name}
                    </div>
                    <div className="px-4 py-2 text-sm text-gray-500">
                      {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
                    </div>
                    <button
                      onClick={logout}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              </>
            ) : (
              // Guest menu
              <>
                <Link 
                  to="/login" 
                  className="hover:text-primary-700 transition-colors"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="btn btn-primary"
                >
                  Register
                </Link>
              </>
            )}
            
            {/* Cart icon - show for buyer and non-logged in users */}
            {(!currentUser || currentUser.role === 'buyer') && (
              <button 
                onClick={toggleCart}
                className="relative hover:text-primary-700 transition-colors"
                aria-label="Open cart"
              >
                <FiShoppingCart size={24} />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-accent-700 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            )}
          </div>
          
          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            {(!currentUser || currentUser.role === 'buyer') && (
              <button 
                onClick={toggleCart}
                className="relative p-2 mr-2 hover:text-primary-700 transition-colors"
                aria-label="Open cart"
              >
                <FiShoppingCart size={24} />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-accent-700 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                    {getTotalItems()}
                  </span>
                )}
              </button>
            )}
            
            <button
              onClick={toggleMenu}
              className="p-2 hover:text-primary-700 transition-colors"
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div 
        className={`fixed top-0 left-0 w-full h-full bg-white z-40 transform transition-transform duration-300 ${
          isMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } md:hidden`}
        style={{ paddingTop: '80px' }}
      >
        <div className="container mx-auto px-4 flex flex-col space-y-4">
          <Link 
            to="/" 
            className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
          >
            Home
          </Link>
          
          {currentUser ? (
            // Logged in mobile menu
            <>
              {currentUser.role === 'buyer' && (
                <Link 
                  to="/buyer" 
                  className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
                >
                  Marketplace
                </Link>
              )}
              
              {(currentUser.role === 'farmer' || currentUser.role === 'coordinator') && (
                <>
                  <Link 
                    to="/farmer" 
                    className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/upload-product" 
                    className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
                  >
                    Upload
                  </Link>
                </>
              )}
              
              {currentUser.role === 'admin' && (
                <>
                  <Link 
                    to="/admin" 
                    className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <Link 
                    to="/admin/users" 
                    className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
                  >
                    Users
                  </Link>
                  <Link 
                    to="/admin/products" 
                    className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
                  >
                    Products
                  </Link>
                </>
              )}
              
              <div className="py-3 border-b border-gray-200">
                <div className="font-medium">{currentUser.name}</div>
                <div className="text-sm text-gray-500">
                  {currentUser.role.charAt(0).toUpperCase() + currentUser.role.slice(1)}
                </div>
              </div>
              
              <button
                onClick={logout}
                className="py-3 text-left hover:text-primary-700 transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            // Guest mobile menu
            <>
              <Link 
                to="/login" 
                className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
              >
                Login
              </Link>
              <Link 
                to="/register" 
                className="py-3 border-b border-gray-200 hover:text-primary-700 transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
      
      {/* Spacer to offset fixed navbar */}
      <div className="h-16 md:h-20"></div>
    </>
  )
}

export default Navbar