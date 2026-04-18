import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart, FiSearch, FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const { totalItems } = useCart();
  const { wishlistItems } = useWishlist();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-blue-600">eStore</Link>
        
        <div className="hidden md:flex flex-1 mx-8 justify-center">
          <form onSubmit={handleSearch} className="w-full max-w-lg relative">
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
          </form>
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <Link to="/products" className="text-gray-600 hover:text-blue-600 font-medium">Shop</Link>
          <Link to="/wishlist" className="relative text-gray-600 hover:text-red-500">
            <FiHeart size={24} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative text-gray-600 hover:text-blue-600">
            <FiShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        <button className="md:hidden text-gray-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-4">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search..."
              className="w-full pl-10 pr-4 py-2 border rounded-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <FiSearch className="absolute left-3 top-3 text-gray-400" />
          </form>
          <div className="flex flex-col space-y-3">
            <Link to="/products" className="text-gray-800 font-medium" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
            <Link to="/wishlist" className="text-gray-800 font-medium flex items-center justify-between" onClick={() => setIsMobileMenuOpen(false)}>
              Wishlist <span>{wishlistItems.length}</span>
            </Link>
            <Link to="/cart" className="text-gray-800 font-medium flex items-center justify-between" onClick={() => setIsMobileMenuOpen(false)}>
              Cart <span>{totalItems}</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
