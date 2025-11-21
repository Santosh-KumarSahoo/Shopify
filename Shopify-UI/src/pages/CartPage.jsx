import React, { useState, useEffect } from 'react';
import CartItem from '../components/CartItem';

const CartPage = ({ cart, updateCart }) => {
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    setTotalAmount(total);
  }, [cart]);

  const changeQuantity = (index, change) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += change;
    
    if (updatedCart[index].quantity <= 0) {
      updatedCart.splice(index, 1);
    }
    
    updateCart(updatedCart);
  };
  
  const removeFromCart = (index) => {
    const updatedCart = [...cart];
    updatedCart.splice(index, 1);
    updateCart(updatedCart);
  };
  
  const checkout = () => {
    alert("Proceeding to payment...");
    // Here you'd typically redirect to a payment gateway
  };

  return (
    <div className="container mx-auto px-4 mt-20 mb-12">
      <h2 className="text-2xl font-semibold text-center text-orange-500 mb-6">Your Shopping Cart</h2>
      
      {cart.length === 0 ? (
        <div className="text-center py-8 text-gray-300">
          <h3 className="text-xl mb-4">Your cart is empty</h3>
          <p>Add some products to your cart to see them here.</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full bg-gray-900 text-gray-300 rounded-lg overflow-hidden">
              <thead className="bg-gray-800 text-gray-200">
                <tr>
                  <th className="py-3 px-4 text-left">Product</th>
                  <th className="py-3 px-4 text-left">Name</th>
                  <th className="py-3 px-4 text-left">Price</th>
                  <th className="py-3 px-4 text-left">Quantity</th>
                  <th className="py-3 px-4 text-left">Total</th>
                  <th className="py-3 px-4 text-left">Remove</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item, index) => (
                  <CartItem 
                    key={index}
                    item={item}
                    index={index}
                    changeQuantity={changeQuantity}
                    removeFromCart={removeFromCart}
                  />
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-6 text-right">
            <h3 className="text-xl text-white mb-4">Total Amount: ₹<span>{totalAmount.toFixed(2)}</span></h3>
            <button 
              className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded transition duration-300"
              onClick={checkout}
            >
              Proceed To Payment
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;