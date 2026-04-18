import React from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/ProductGrid';
import { FiArrowRight } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination, Autoplay } from 'swiper/modules';

const Home = () => {
  const { products, loading, error } = useProducts();
  const featuredProducts = products.slice(0, 8); // Display first 8 as featured

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl overflow-hidden relative shadow-lg">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative px-6 py-16 md:py-24 md:px-12 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
            Discover Next-Gen <br className="hidden md:block"/> Shopping Experience
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl">
            Explore thousands of products across electronics, fashion, and home essentials. Quality guaranteed.
          </p>
          <Link to="/products" className="bg-white text-blue-700 hover:bg-gray-100 font-bold py-3 px-8 rounded-full transition-colors inline-flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            <span>Shop Now</span>
            <FiArrowRight />
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section>
        <div className="flex justify-between items-end mb-8 border-b pb-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Featured Products</h2>
            <p className="text-gray-500 mt-2">Handpicked collections just for you</p>
          </div>
          <Link to="/products" className="text-blue-600 hover:text-blue-800 font-medium hidden md:flex items-center space-x-1">
            <span>View All</span>
            <FiArrowRight size={16} />
          </Link>
        </div>
        
        <ProductGrid products={featuredProducts} loading={loading} error={error} />
        
        <div className="mt-8 text-center md:hidden">
          <Link to="/products" className="inline-block bg-blue-50 text-blue-600 font-medium py-3 px-8 rounded-lg w-full">
            View All Products
          </Link>
        </div>
      </section>

      {/* Categories Banner */}
      <section className="bg-gray-100 py-12 px-6 rounded-2xl text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-8">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {['Electronics', 'Jewelery', "Men's Clothing", "Women's Clothing"].map((cat, idx) => (
            <Link key={idx} to={`/products?category=${cat.toLowerCase()}`} className="bg-white hover:bg-blue-50 border p-6 rounded-xl shadow-sm hover:shadow-md transition-all flex flex-col items-center justify-center space-y-3 cursor-pointer group">
              <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors text-blue-600 font-bold text-xl">
                {idx + 1}
              </div>
              <span className="font-medium text-gray-700 capitalize">{cat}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
