import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../hooks/useWishlist';
import ProductGrid from '../components/ProductGrid';

const Wishlist = () => {
  const { wishlistItems } = useWishlist();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold mb-10 relative inline-block text-crayon-dark">
        Your Wishlist
        <span className="absolute -bottom-2 left-0 w-full h-4 bg-crayon-red opacity-30 -z-10 -rotate-1"></span>
      </h1>
      
      {wishlistItems.length === 0 ? (
        <div className="paper-card text-center p-16 max-w-2xl mx-auto bg-[#FFFDF7] relative">
          <div className="absolute top-4 right-4 text-4xl opacity-50">💭</div>
          <h2 className="text-3xl font-bold text-crayon-dark mb-4">Your wishlist is empty.</h2>
          <p className="text-xl text-crayon-border mb-8">Tap the heart on a product to add it to your wishlist.</p>
          <Link to="/products" className="btn btn-secondary text-xl">Discover Products</Link>
        </div>
      ) : (
        <ProductGrid products={wishlistItems} />
      )}
    </div>
  );
};

export default Wishlist;
