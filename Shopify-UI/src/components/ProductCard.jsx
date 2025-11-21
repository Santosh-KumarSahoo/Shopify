import React from 'react';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="col-span-1 mb-6">
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-orange-500/30 h-full flex flex-col">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="p-4 flex flex-col flex-grow text-gray-300">
          <h5 className="text-lg font-semibold mb-2">{product.name}</h5>
          <p className="text-gray-400 mb-3 flex-grow">{product.description}</p>
          <p className="font-bold text-white mb-3">₹{product.price}</p>
          <button 
            onClick={() => addToCart(product.id, product.name, product.price, product.imageUrl)}
            className="bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded mt-auto transition duration-300 opacity-90 hover:opacity-100 hover:-translate-y-1"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;