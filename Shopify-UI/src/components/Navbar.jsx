import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ cartItems }) => {
  return (
    <nav className="fixed w-full top-0 left-0 bg-gray-800 text-white py-4 px-5 shadow-md z-10">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-orange-500">SHOPIFY</Link>
        
        <button className="lg:hidden focus:outline-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </span>
        </button>
        
        <div className="hidden lg:flex" id="navbarNav">
          <ul className="flex ml-auto">
            <li className="mx-2">
              <Link to="/" className="text-white hover:text-orange-400 transition-colors duration-300 font-medium">Home</Link>
            </li>
            <li className="mx-2">
              <Link to="/clothing" className="text-white hover:text-orange-400 transition-colors duration-300 font-medium">Clothing</Link>
            </li>
            <li className="mx-2">
              <Link to="/accessories" className="text-white hover:text-orange-400 transition-colors duration-300 font-medium">Accessories</Link>
            </li>
            <li className="mx-2">
              <Link to="/cart" className="text-white hover:text-orange-400 transition-colors duration-300 font-medium relative">
                <i className="fas fa-shopping-cart"></i>
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                  {cartItems?.length || 0}
                </span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;