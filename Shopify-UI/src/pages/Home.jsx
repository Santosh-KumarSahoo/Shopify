import React, { useState, useEffect } from 'react';
import Carousel from '../components/Carousel';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../utils/api';

const Home = ({ addToCart }) => {
  const [products, setProducts] = useState({
    trending: [],
    clothing: [],
    electronics: []
  });

  useEffect(() => {
    const loadProducts = async () => {
      const allProducts = await fetchProducts();
      
      const categorizedProducts = {
        trending: [],
        clothing: [],
        electronics: []
      };
      
      allProducts.forEach(product => {
        if (product.category === "Clothing") {
          categorizedProducts.clothing.push(product);
        } else if (product.category === "Electronics") {
          categorizedProducts.electronics.push(product);
        } else {
          categorizedProducts.trending.push(product);
        }
      });
      
      setProducts(categorizedProducts);
    };
    
    loadProducts();
  }, []);

  return (
    <div>
      <Carousel />
      
      <div className="container mx-auto px-4 mt-16">
        {/* Trending Products */}
        <h2 className="text-2xl font-semibold text-center text-orange-500 mb-6">🔥 Trending Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.trending.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart} 
            />
          ))}
        </div>
        
        {/* Clothing */}
        <h2 className="text-2xl font-semibold text-center text-orange-500 mt-12 mb-6">👗 Clothing Collection</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.clothing.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart} 
            />
          ))}
        </div>
        
        {/* Electronics */}
        <h2 className="text-2xl font-semibold text-center text-orange-500 mt-12 mb-6">💻 Electronics & Gadgets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.electronics.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              addToCart={addToCart} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;