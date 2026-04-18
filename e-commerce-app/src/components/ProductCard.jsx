import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiShoppingCart, FiStar } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  const isWishlisted = wishlistItems.some(item => item.id === product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.title.substring(0, 20)}... added to cart!`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    toast.info(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group flex flex-col h-full"
    >
      <div className="relative pt-[100%] overflow-hidden bg-white p-4">
        <img 
          src={product.image} 
          alt={product.title} 
          className="absolute top-0 left-0 w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
        <button 
          onClick={handleWishlist}
          className="absolute top-4 right-4 p-2 rounded-full bg-white shadow hover:bg-red-50 transition-colors z-10"
        >
          <FiHeart className={isWishlisted ? "text-red-500 fill-red-500" : "text-gray-400"} size={20} />
        </button>
      </div>
      
      <div className="p-4 flex flex-col flex-grow border-t">
        <div className="text-xs text-blue-600 font-semibold uppercase tracking-wider mb-1">
          {product.category}
        </div>
        <Link to={`/products/${product.id}`} className="block flex-grow">
          <h3 className="text-gray-800 font-medium text-sm md:text-base line-clamp-2 hover:text-blue-600 transition-colors mb-2">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center space-x-1 mb-3">
          <FiStar className="text-yellow-400 fill-yellow-400" size={14} />
          <span className="text-sm text-gray-600">{product.rating?.rate}</span>
          <span className="text-xs text-gray-400">({product.rating?.count})</span>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-gray-900">{formatPrice(product.price)}</span>
          <button 
            onClick={handleAddToCart}
            className="flex items-center space-x-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-md transition-colors text-sm"
          >
            <FiShoppingCart />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
