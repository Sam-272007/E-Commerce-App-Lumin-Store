import React from 'react';

const Filters = ({ categories, selectedCategory, setSelectedCategory, sortCriteria, setSortCriteria, priceRange, setPriceRange }) => {
  return (
    <div className="paper-card flex flex-col gap-8 p-6 bg-[#FFFDF7]">
      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-crayon-border uppercase tracking-widest">Categories</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-bold text-sm border-2 border-crayon-border transition-all hover:scale-105 active:scale-95 ${
                selectedCategory === category 
                  ? 'bg-crayon-blue text-crayon-dark shadow-paper' 
                  : 'bg-white hover:bg-[#FFFDF7]'
              }`}
              style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-crayon-border uppercase tracking-widest">Price Range</label>
        <select 
          value={priceRange} 
          onChange={(e) => setPriceRange(e.target.value)}
          className="input-crayon font-bold text-crayon-dark w-full appearance-none cursor-pointer"
        >
          <option value="all">Any Price</option>
          <option value="0-100">$0 - $100</option>
          <option value="100-500">$100 - $500</option>
          <option value="500-1000">$500 - $1000</option>
          <option value="1000-+">$1000+</option>
        </select>
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-bold text-crayon-border uppercase tracking-widest">Sort By</label>
        <select 
          value={sortCriteria} 
          onChange={(e) => setSortCriteria(e.target.value)}
          className="input-crayon font-bold text-crayon-dark w-full appearance-none cursor-pointer"
        >
          <option value="default">Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
