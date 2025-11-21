import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 mt-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center md:text-left">
          {/* Online Store */}
          <div>
            <h5 className="text-white text-lg font-bold mb-4 uppercase">Online Store</h5>
            <ul className="space-y-3">
              <li><Link to="#" className="hover:text-orange-500 transition-colors duration-300">Men Clothing</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors duration-300">Women Clothing</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors duration-300">Men Accessories</Link></li>
              <li><Link to="#" className="hover:text-orange-500 transition-colors duration-300">Women Accessories</Link></li>
            </ul>
          </div>

          {/* Helpful Links */}
          <div>
            <h5 className="text-white text-lg font-bold mb-4 uppercase">Helpful Links</h5>
            <ul className="space-y-3">
              <li><Link to="/" className="hover:text-orange-500 transition-colors duration-300">Home</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition-colors duration-300">About</Link></li>
              <li><Link to="/contact" className="hover:text-orange-500 transition-colors duration-300">Contact</Link></li>
            </ul>
          </div>

          {/* Brand Partners */}
          <div>
            <h5 className="text-white text-lg font-bold mb-4 uppercase">Brand Partners</h5>
            <ul className="space-y-3">
              <li>Zara</li>
              <li>Pantaloons</li>
              <li>Levi's</li>
              <li>UCB</li>
              <li>+ Many More</li>
            </ul>
          </div>

          {/* Address */}
          <div>
            <h5 className="text-white text-lg font-bold mb-4 uppercase">Address</h5>
            <ul className="space-y-3">
              <li>Building 101</li>
              <li>Central Avenue</li>
              <li>LA - 902722</li>
              <li>United States</li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-8 pt-4 text-center">
          <p className="text-xs">
            © 2024 Shopify | Designed by <strong>Santosh Kumar Sahoo</strong>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;