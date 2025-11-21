import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CartPage from './pages/CartPage';

const App = () => {
  const [cart, setCart] = useState([]);
  
  useEffect(() => {
    // Load cart from localStorage on initial load
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);
  
  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);
  
  const addToCart = (id, name, price, imageUrl) => {
    price = parseFloat(price);
    const itemIndex = cart.findIndex(item => item.id === id);
    
    if (itemIndex !== -1) {
      // Item already exists, update quantity
      const updatedCart = [...cart];
      updatedCart[itemIndex].quantity += 1;
      setCart(updatedCart);
    } else {
      // Add new item
      setCart([...cart, {
        id,
        name,
        price,
        imageUrl,
        quantity: 1
      }]);
    }
  };
  
  const updateCart = (newCart) => {
    setCart(newCart);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-900 text-white">
        <Navbar cartItems={cart} />
        
        <main className="flex-grow pt-14">
          <Routes>
            <Route path="/" element={<Home addToCart={addToCart} />} />
            <Route path="/cart" element={<CartPage cart={cart} updateCart={updateCart} />} />
            {/* Add more routes as needed */}
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
};

export default App;