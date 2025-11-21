import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiShield, FiUsers, FiTruck } from 'react-icons/fi'

const Landing = () => {
  const [isVisible, setIsVisible] = useState({
    hero: false,
    features: false,
    stats: false,
    cta: false
  })
  
  const heroRef = useRef(null)
  const featuresRef = useRef(null)
  const statsRef = useRef(null)
  const ctaRef = useRef(null)
  
  // Intersection observer for animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.2
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          if (entry.target === heroRef.current) {
            setIsVisible(prev => ({ ...prev, hero: true }))
          } else if (entry.target === featuresRef.current) {
            setIsVisible(prev => ({ ...prev, features: true }))
          } else if (entry.target === statsRef.current) {
            setIsVisible(prev => ({ ...prev, stats: true }))
          } else if (entry.target === ctaRef.current) {
            setIsVisible(prev => ({ ...prev, cta: true }))
          }
        }
      })
    }, observerOptions)
    
    if (heroRef.current) observer.observe(heroRef.current)
    if (featuresRef.current) observer.observe(featuresRef.current)
    if (statsRef.current) observer.observe(statsRef.current)
    if (ctaRef.current) observer.observe(ctaRef.current)
    
    return () => {
      if (heroRef.current) observer.unobserve(heroRef.current)
      if (featuresRef.current) observer.unobserve(featuresRef.current)
      if (statsRef.current) observer.unobserve(statsRef.current)
      if (ctaRef.current) observer.unobserve(ctaRef.current)
    }
  }, [])
  
  return (
    <div>
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className={`bg-gradient-to-r from-primary-700 to-primary-900 text-white py-24 transition-opacity duration-1000 ease-in-out ${
          isVisible.hero ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container-custom mx-auto">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 md:pr-12 mb-8 md:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Sustainable Farming for a Better Tomorrow
              </h1>
              <p className="text-lg md:text-xl mb-8 opacity-90">
                Connecting farmers and consumers directly, AgriVerse helps create a more sustainable and equitable food system.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link 
                  to="/register" 
                  className="btn bg-white text-primary-700 hover:bg-gray-100"
                >
                  Join AgriVerse
                </Link>
                <Link 
                  to="/login" 
                  className="btn border border-white text-white hover:bg-white hover:text-primary-700"
                >
                  Sign In
                </Link>
              </div>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.pexels.com/photos/2255935/pexels-photo-2255935.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Sustainable farming" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* Features Section */}
      <section 
        ref={featuresRef}
        className={`py-20 bg-gray-50 transition-opacity duration-1000 ease-in-out ${
          isVisible.features ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container-custom mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How AgriVerse Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform connects farmers directly with buyers, eliminating middlemen and creating a more sustainable food ecosystem.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform duration-300 hover:-translate-y-1">
              <div className="rounded-full bg-primary-100 p-3 w-14 h-14 flex items-center justify-center text-primary-700 mb-6">
                <FiUsers size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Sustainable Marketplace</h3>
              <p className="text-gray-600 mb-4">
                Browse and purchase sustainably grown produce directly from local farmers at fair prices.
              </p>
              <Link 
                to="/register" 
                className="text-primary-700 font-medium inline-flex items-center hover:underline"
              >
                Shop Now <FiArrowRight className="ml-1" />
              </Link>
            </div>
            
            {/* Feature 2 */}
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform duration-300 hover:-translate-y-1">
              <div className="rounded-full bg-accent-100 p-3 w-14 h-14 flex items-center justify-center text-accent-700 mb-6">
                <FiTruck size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Support for Farmers</h3>
              <p className="text-gray-600 mb-4">
                Sell your products without intermediaries, set your prices, and connect with conscious consumers.
              </p>
              <Link 
                to="/register" 
                className="text-accent-700 font-medium inline-flex items-center hover:underline"
              >
                Join as Farmer <FiArrowRight className="ml-1" />
              </Link>
            </div>
            
            {/* Feature 3 */}
            <div className="bg-white p-8 rounded-lg shadow-md transition-transform duration-300 hover:-translate-y-1">
              <div className="rounded-full bg-secondary-100 p-3 w-14 h-14 flex items-center justify-center text-secondary-700 mb-6">
                <FiShield size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">Admin Controls</h3>
              <p className="text-gray-600 mb-4">
                Oversee the marketplace, manage users and products, and ensure quality standards are maintained.
              </p>
              <Link 
                to="/login" 
                className="text-secondary-700 font-medium inline-flex items-center hover:underline"
              >
                Learn More <FiArrowRight className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section 
        ref={statsRef}
        className={`py-20 bg-white transition-opacity duration-1000 ease-in-out ${
          isVisible.stats ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Stat 1 */}
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-700 mb-2">500+</div>
              <p className="text-gray-600">Registered Farmers</p>
            </div>
            
            {/* Stat 2 */}
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-700 mb-2">10,000+</div>
              <p className="text-gray-600">Active Buyers</p>
            </div>
            
            {/* Stat 3 */}
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-700 mb-2">1,500+</div>
              <p className="text-gray-600">Sustainable Products</p>
            </div>
            
            {/* Stat 4 */}
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-700 mb-2">30%</div>
              <p className="text-gray-600">Higher Farmer Profits</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section 
        ref={ctaRef}
        className={`py-20 bg-accent-700 text-white transition-opacity duration-1000 ease-in-out ${
          isVisible.cta ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container-custom mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Join the Sustainable Food Movement</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Whether you're a conscious consumer or a sustainable farmer, AgriVerse has a place for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link 
              to="/register" 
              className="btn bg-white text-accent-700 hover:bg-gray-100"
            >
              Register Now
            </Link>
            <Link 
              to="/login" 
              className="btn border border-white text-white hover:bg-white hover:text-accent-700"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Landing