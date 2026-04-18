import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag, FiArrowRight } from 'react-icons/fi';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="bg-gray-100 p-6 rounded-full mb-6 text-gray-400">
          <FiShoppingBag size={64} />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Looks like you haven't added any items to your cart yet. Discover great products in our shop!</p>
        <Link to="/products" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3">
          <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b text-sm font-semibold text-gray-600 uppercase tracking-wider">
              <div className="col-span-6">Product</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-1"></div>
            </div>
            
            <ul className="divide-y divide-gray-100">
              {cartItems.map((item) => (
                <li key={item.productId} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex flex-col sm:grid sm:grid-cols-12 gap-4 items-center">
                    <div className="col-span-6 flex items-center gap-4 w-full">
                      <div className="w-20 h-20 flex-shrink-0 bg-white border rounded-lg p-2">
                        <img src={item.product.image} alt={item.product.title} className="w-full h-full object-contain" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link to={`/products/${item.productId}`} className="text-gray-800 font-medium hover:text-blue-600 line-clamp-2 transition-colors">
                          {item.product.title}
                        </Link>
                        <p className="text-sm text-gray-500 mt-1 capitalize">{item.product.category}</p>
                        <p className="text-sm font-bold text-gray-900 sm:hidden mt-2">{formatPrice(item.price)}</p>
                      </div>
                    </div>
                    
                    <div className="col-span-3 flex justify-center w-full sm:w-auto">
                      <div className="flex items-center border rounded-lg bg-white shadow-sm">
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-50 transition-colors rounded-l-lg"
                        >
                          <FiMinus size={16} />
                        </button>
                        <span className="w-12 text-center font-medium text-gray-700">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-gray-50 transition-colors rounded-r-lg"
                        >
                          <FiPlus size={16} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-2 text-right hidden sm:block font-bold text-gray-900">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                    
                    <div className="col-span-1 flex justify-end w-full sm:w-auto mt-4 sm:mt-0">
                      <button 
                        onClick={() => removeFromCart(item.productId)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors flex items-center space-x-1"
                      >
                        <FiTrash2 size={20} />
                        <span className="sm:hidden text-sm font-medium">Remove</span>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="p-4 bg-gray-50 border-t flex justify-between items-center">
               <button 
                 onClick={clearCart} 
                 className="text-sm text-gray-500 hover:text-red-600 font-medium transition-colors"
               >
                 Clear Cart
               </button>
               <Link to="/products" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
                 Continue Shopping
               </Link>
            </div>
          </div>
        </div>
        
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cartItems.length} items)</span>
                <span className="font-medium text-gray-900">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Estimated Tax</span>
                <span className="font-medium text-gray-900">{formatPrice(totalPrice * 0.08)}</span>
              </div>
            </div>
            
            <div className="border-t pt-4 mb-8 flex justify-between items-end">
              <div>
                <span className="block text-sm text-gray-500 mb-1">Total</span>
                <span className="text-xs text-gray-400">Including $ {(totalPrice * 0.08).toFixed(2)} in taxes</span>
              </div>
              <span className="text-2xl font-black text-gray-900">{formatPrice(totalPrice * 1.08)}</span>
            </div>
            
            <button 
              onClick={() => navigate('/checkout')}
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl flex justify-center items-center space-x-2 group"
            >
              <span>Proceed to Checkout</span>
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
