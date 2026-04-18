import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import Filters from '../components/Filters';
import { FiFilter, FiX } from 'react-icons/fi';

const Products = () => {
  const { products, categories, loading, error } = useProducts();
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceRange, setPriceRange] = useState({ label: 'All', min: 0, max: Infinity });
  const [sortOption, setSortOption] = useState('default');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (initialSearch !== searchTerm && !debouncedSearchTerm) {
      setSearchTerm(initialSearch);
    }
  }, [initialSearch]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategory && selectedCategory !== 'All') {
      result = result.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase());
    }

    if (debouncedSearchTerm) {
      result = result.filter(p => p.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase()));
    }

    if (priceRange.label !== 'All') {
      result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
    }

    if (sortOption === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortOption === 'rating') {
      result.sort((a, b) => (b.rating?.rate || 0) - (a.rating?.rate || 0));
    }

    return result;
  }, [products, selectedCategory, debouncedSearchTerm, priceRange, sortOption]);

  const toggleFilters = () => setIsFilterOpen(!isFilterOpen);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden flex justify-between items-center mb-4 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">Shop</h1>
        <button onClick={toggleFilters} className="flex items-center space-x-2 bg-gray-100 px-4 py-2 rounded-lg text-gray-700 font-medium">
          <FiFilter />
          <span>Filters</span>
        </button>
      </div>

      {/* Sidebar Filters */}
      <div className={`lg:block ${isFilterOpen ? 'fixed inset-0 z-50 bg-white overflow-y-auto p-4' : 'hidden'}`}>
        <div className="lg:hidden flex justify-between items-center mb-6 border-b pb-4">
          <h2 className="text-xl font-bold">Filters & Sorting</h2>
          <button onClick={toggleFilters} className="text-gray-500 hover:text-gray-800 p-2">
            <FiX size={24} />
          </button>
        </div>
        
        <Filters 
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          priceRange={priceRange}
          onSelectPriceRange={setPriceRange}
          sortOption={sortOption}
          onSelectSortOption={setSortOption}
        />
        
        <div className="mt-8 lg:hidden">
          <button 
            onClick={toggleFilters}
            className="w-full bg-blue-600 text-white font-bold py-3 rounded-lg"
          >
            Apply Filters ({filteredProducts.length})
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1">
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <h1 className="hidden lg:block text-3xl font-bold text-gray-800 mb-4 sm:mb-0">
            {selectedCategory === 'All' ? 'All Products' : <span className="capitalize">{selectedCategory}</span>}
          </h1>
          
          <div className="w-full sm:w-auto relative group">
             <input
              type="text"
              placeholder="Search products..."
              className="w-full sm:w-64 pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:border-blue-500 text-sm shadow-sm transition-colors group-hover:border-blue-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="mb-6 text-sm text-gray-500">
          Showing <span className="font-semibold text-gray-800">{filteredProducts.length}</span> results
          {searchTerm && <span> for "<span className="italic text-gray-800">{searchTerm}</span>"</span>}
        </div>

        <ProductGrid products={filteredProducts} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default Products;
