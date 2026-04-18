import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProductById, getProductsByCategory } from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice } from '../utils/helpers';
import { FiShoppingCart, FiHeart, FiStar, FiArrowLeft, FiCheck } from 'react-icons/fi';
import { toast } from 'react-toastify';
import ProductGrid from '../components/ProductGrid';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  
  const { addToCart, cartItems } = useCart();
  const { wishlistItems, toggleWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await getProductById(id);
        setProduct(data);
        
        // Fetch related products
        const relatedRes = await getProductsByCategory(data.category);
        setRelatedProducts(relatedRes.data.filter(p => p.id !== data.id).slice(0, 4));
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) return <div className="flex justify-center py-20"><div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div></div>;
  if (error) return <div className="text-center py-20 text-red-600">{error}</div>;
  if (!product) return null;

  const isWishlisted = wishlistItems.some(item => item.id === product.id);
  const inCart = cartItems.some(item => item.productId === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success('Added to cart!');
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    toast.info(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <div className="space-y-12">
      <Link to="/products" className="inline-flex items-center space-x-2 text-gray-500 hover:text-blue-600 transition-colors">
        <FiArrowLeft />
        <span>Back to products</span>
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border p-6 md:p-10 flex flex-col md:flex-row gap-10">
        <div className="md:w-1/2 flex items-center justify-center p-8 bg-gray-50 rounded-xl group relative">
          <img 
            src={product.image} 
            alt={product.title} 
            className="max-h-96 object-contain group-hover:scale-110 transition-transform duration-500"
          />
          <button 
            onClick={handleWishlist}
            className="absolute top-4 right-4 p-3 rounded-full bg-white shadow-md hover:bg-red-50 transition-colors"
          >
            <FiHeart className={isWishlisted ? "text-red-500 fill-red-500" : "text-gray-400"} size={24} />
          </button>
        </div>

        <div className="md:w-1/2 flex flex-col justify-center">
          <div className="text-sm text-blue-600 font-bold uppercase tracking-widest mb-3">
            {product.category}
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
            {product.title}
          </h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-1 bg-yellow-100 px-3 py-1 rounded-full">
              <FiStar className="text-yellow-500 fill-yellow-500" />
              <span className="font-bold text-yellow-700">{product.rating?.rate}</span>
            </div>
            <span className="text-gray-500 underline decoration-dotted underline-offset-4 cursor-pointer">
              {product.rating?.count} reviews
            </span>
          </div>

          <p className="text-4xl font-black text-gray-900 mb-8">
            {formatPrice(product.price)}
          </p>

          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button 
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center space-x-2 py-4 px-8 rounded-xl text-lg font-bold transition-all transform hover:-translate-y-1 shadow-lg ${
                inCart 
                ? 'bg-green-50 text-green-700 border-2 border-green-500 hover:bg-green-100' 
                : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {inCart ? (
                <>
                  <FiCheck size={24} />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <FiShoppingCart size={24} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
          
          <div className="mt-8 flex items-center space-x-4 text-sm text-gray-500">
             <div className="flex items-center space-x-2">
               <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
               <span>In Stock</span>
             </div>
             <div className="flex items-center space-x-2">
               <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
               <span>Fast Delivery</span>
             </div>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">You might also like</h2>
          <ProductGrid products={relatedProducts} loading={false} />
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
