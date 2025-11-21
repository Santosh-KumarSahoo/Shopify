import React from 'react';

const CartItem = ({ item, index, changeQuantity, removeFromCart }) => {
  const itemTotal = item.price * item.quantity;
  
  return (
    <tr className="border-b border-gray-700">
      <td className="py-4">
        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 object-cover" />
      </td>
      <td className="py-4">{item.name}</td>
      <td className="py-4">₹{item.price}</td>
      <td className="py-4">
        <div className="flex items-center space-x-2">
          <button 
            className="bg-gray-600 hover:bg-gray-700 text-white rounded px-2 py-1 text-xs"
            onClick={() => changeQuantity(index, -1)}
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button 
            className="bg-gray-600 hover:bg-gray-700 text-white rounded px-2 py-1 text-xs"
            onClick={() => changeQuantity(index, 1)}
          >
            +
          </button>
        </div>
      </td>
      <td className="py-4">₹{itemTotal}</td>
      <td className="py-4">
        <button 
          className="bg-red-600 hover:bg-red-700 text-white rounded px-3 py-1 text-xs"
          onClick={() => removeFromCart(index)}
        >
          X
        </button>
      </td>
    </tr>
  );
};

export default CartItem;