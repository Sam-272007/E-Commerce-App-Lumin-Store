import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useDebounce } from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';

const Products = () => {
  const { products, categories, loading } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearch = useDebounce(searchTerm, 500);
  
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortCriteria, setSortCriteria] = useState('default');

  const filteredAndSortedProducts = useMemo(() => {
    if (!products) return [];
    
    let result = products.filter(p => 
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    if (priceRange !== 'all') {
      const [minStr, maxStr] = priceRange.split('-');
      const min = Number(minStr);
      const max = maxStr === '+' ? Infinity : Number(maxStr);
      result = result.filter(p => p.price >= min && p.price <= max);
    }

    switch (sortCriteria) {
      case 'price-low':
        return result.sort((a, b) => a.price - b.price);
      case 'price-high':
        return result.sort((a, b) => b.price - a.price);
      case 'rating':
        return result.sort((a, b) => b.rating.rate - a.rating.rate);
      default:
        return result;
    }
  }, [products, debouncedSearch, selectedCategory, sortCriteria, priceRange]);

  if (loading) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-3xl font-bold animate-pulse text-crayon-dark">Loading products...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10 text-center">
        <h1 className="text-5xl font-bold mb-8 relative inline-block text-crayon-dark">
          Our Collection
          <span className="absolute -bottom-2 left-0 w-full h-4 bg-crayon-yellow opacity-40 -z-10 rotate-1"></span>
        </h1>
        <div className="flex justify-center">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        <aside className="w-full md:w-64 flex-shrink-0">
          <Filters 
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            sortCriteria={sortCriteria}
            setSortCriteria={setSortCriteria}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
          />
        </aside>
        
        <div className="flex-1">
          <p className="text-xl font-bold text-crayon-border mb-6">
            Showing <span className="text-crayon-blue">{filteredAndSortedProducts.length}</span> items
          </p>
          <ProductGrid products={filteredAndSortedProducts} />
        </div>
      </div>
    </div>
  );
};

export default Products;
