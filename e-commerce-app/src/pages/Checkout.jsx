import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCart } from '../hooks/useCart';
import { formatPrice } from '../utils/helpers';
import { FiCheckCircle, FiShield, FiCreditCard } from 'react-icons/fi';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().required('Zip code is required'),
  cardNumber: yup.string().matches(/^[0-9]{16}$/, 'Card number must be 16 digits').required('Card number is required'),
  expiryDate: yup.string().matches(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/, 'Expiry date must be MM/YY').required('Expiry date is required'),
  cvv: yup.string().matches(/^[0-9]{3,4}$/, 'CVV must be 3 or 4 digits').required('CVV is required')
});

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + tax;

  const onSubmit = (data) => {
    console.log('Order Data:', data);
    toast.success('Order placed successfully!');
    clearCart();
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <FiCheckCircle className="mx-auto text-green-500 mb-6" size={80} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Payment Successful!</h1>
        <p className="text-lg text-gray-600 mb-8">
          Thank you for your purchase. Your order has been placed and is being processed. 
          A confirmation email has been sent to your provided email address.
        </p>
        <Link to="/" className="inline-block bg-blue-600 text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors shadow-lg">
          Return to Home
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Shipping Information */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                Shipping Information
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input {...register('firstName')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.firstName ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input {...register('lastName')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.lastName ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input type="email" {...register('email')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.email ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Street Address</label>
                  <input {...register('address')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.address ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <input {...register('city')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.city ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">ZIP / Postal Code</label>
                  <input {...register('zipCode')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.zipCode ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.zipCode && <p className="text-red-500 text-xs mt-1">{errors.zipCode.message}</p>}
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-8">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <span className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Payment Details
                </h2>
                <FiShield className="text-green-500" size={24} />
              </div>
              
              <div className="mb-6 p-4 bg-gray-50 border rounded-lg flex items-center gap-3">
                <FiCreditCard className="text-gray-400" size={24} />
                <span className="text-sm font-medium text-gray-700">Credit or Debit Card</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                  <input placeholder="0000 0000 0000 0000" {...register('cardNumber')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.cardNumber && <p className="text-red-500 text-xs mt-1">{errors.cardNumber.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiration (MM/YY)</label>
                  <input placeholder="MM/YY" {...register('expiryDate')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.expiryDate && <p className="text-red-500 text-xs mt-1">{errors.expiryDate.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">CVC / CVV</label>
                  <input type="password" placeholder="123" {...register('cvv')} className={`w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:outline-none ${errors.cvv ? 'border-red-500' : 'border-gray-300'}`} />
                  {errors.cvv && <p className="text-red-500 text-xs mt-1">{errors.cvv.message}</p>}
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl text-lg">
              Pay {formatPrice(finalTotal)}
            </button>
          </form>
        </div>
        
        <div className="lg:w-1/3">
          <div className="bg-white rounded-2xl shadow-sm border p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b">Order Summary</h2>
            
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.productId} className="flex gap-4">
                  <div className="w-16 h-16 bg-gray-50 border rounded-md p-1 flex-shrink-0">
                    <img src={item.product.image} alt={item.product.title} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-800 line-clamp-2">{item.product.title}</h4>
                    <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                    <p className="text-sm font-bold text-gray-900 mt-1">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-3 mb-6">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-sm text-gray-600">
                <span>Estimated Tax</span>
                <span className="font-medium text-gray-900">{formatPrice(tax)}</span>
              </div>
            </div>
            
            <div className="border-t pt-4 flex justify-between items-center">
              <span className="font-bold text-gray-900">Total</span>
              <span className="text-2xl font-black text-gray-900">{formatPrice(finalTotal)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
