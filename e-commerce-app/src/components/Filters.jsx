import React from 'react';

const Filters = ({ categories, selectedCategory, onSelectCategory, priceRange, onSelectPriceRange, sortOption, onSelectSortOption }) => {
  const priceRanges = [
    { label: 'All', min: 0, max: Infinity },
    { label: '$0 - $100', min: 0, max: 100 },
    { label: '$100 - $500', min: 100, max: 500 },
    { label: '$500 - $1000', min: 500, max: 1000 },
    { label: '$1000+', min: 1000, max: Infinity }
  ];

  const sortOptions = [
    { value: 'default', label: 'Default' },
    { value: 'price_asc', label: 'Price: Low to High' },
    { value: 'price_desc', label: 'Price: High to Low' },
    { value: 'rating', label: 'Top Rated' }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border mb-8 lg:mb-0 lg:w-64 flex-shrink-0 lg:sticky lg:top-24 h-fit">
      <h3 className="font-bold text-gray-800 text-lg mb-4 pb-2 border-b">Filters</h3>
      
      {/* Categories Tabs/Radio */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 text-sm uppercase tracking-wider">Category</h4>
        <div className="space-y-2">
          {categories.map(category => (
            <label key={category} className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="category"
                checked={selectedCategory === category}
                onChange={() => onSelectCategory(category)}
                className="form-radio text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              <span className={`ml-2 text-sm capitalize ${selectedCategory === category ? 'text-blue-600 font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>
                {category}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Filters */}
      <div className="mb-6">
        <h4 className="font-medium text-gray-700 mb-3 text-sm uppercase tracking-wider">Price Range</h4>
        <div className="space-y-2">
          {priceRanges.map(range => (
            <label key={range.label} className="flex items-center cursor-pointer group">
              <input 
                type="radio" 
                name="price"
                checked={priceRange.label === range.label}
                onChange={() => onSelectPriceRange(range)}
                className="form-radio text-blue-600 focus:ring-blue-500 h-4 w-4"
              />
              <span className={`ml-2 text-sm ${priceRange.label === range.label ? 'text-blue-600 font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>
                {range.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort Options */}
      <div>
        <h4 className="font-medium text-gray-700 mb-3 text-sm uppercase tracking-wider">Sort By</h4>
        <select 
          className="w-full border rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          value={sortOption}
          onChange={(e) => onSelectSortOption(e.target.value)}
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default Filters;
