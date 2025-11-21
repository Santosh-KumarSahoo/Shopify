import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import CartSidebar from './CartSidebar'
import { useCart } from '../contexts/CartContext'

const Layout = () => {
  const { cartOpen } = useCart()

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      
      <main className="flex-grow">
        <Outlet />
      </main>
      
      <CartSidebar isOpen={cartOpen} />
      
      <Footer />
    </div>
  )
}

export default Layout