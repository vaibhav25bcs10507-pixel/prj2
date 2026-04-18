import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';
import { FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  if (wishlistItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <div className="bg-red-50 p-6 rounded-full mb-6 text-red-300">
          <FiHeart size={64} className="fill-red-100" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your wishlist is empty</h2>
        <p className="text-gray-500 mb-8 max-w-md">Save items you love to your wishlist. Review them anytime and easily move them to your cart.</p>
        <Link to="/products" className="bg-red-500 text-white px-8 py-3 rounded-full font-bold hover:bg-red-600 transition-colors shadow-lg hover:shadow-xl">
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Wishlist</h1>
          <p className="text-gray-500 mt-2">{wishlistItems.length} items saved</p>
        </div>
      </div>
      
      <ProductGrid products={wishlistItems} loading={false} error={null} />
    </div>
  );
};

export default Wishlist;
