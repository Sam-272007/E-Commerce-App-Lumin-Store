import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlistItems } = useWishlist();

  return (
    <header className="sticky top-0 z-[100] bg-[#FFFDF7] border-b-2 border-crayon-border shadow-sm">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="text-3xl font-bold flex items-center gap-2 hover:animate-wiggle">
          <span className="text-crayon-blue">✨</span>
          <span className="text-crayon-dark">Lumin<span className="text-crayon-lavender">Store</span></span>
        </Link>
        
        <nav className="hidden md:flex gap-8 text-xl font-bold">
          <NavLink to="/" className={({isActive}) => isActive ? "text-crayon-red decoration-wavy underline decoration-2 underline-offset-4" : "text-crayon-dark hover:text-crayon-red hover:-translate-y-1 transition-transform"}>Home</NavLink>
          <NavLink to="/products" className={({isActive}) => isActive ? "text-crayon-blue decoration-wavy underline decoration-2 underline-offset-4" : "text-crayon-dark hover:text-crayon-blue hover:-translate-y-1 transition-transform"}>Shop</NavLink>
        </nav>

        <div className="flex gap-4 items-center">
          <Link to="/wishlist" className="relative text-2xl text-crayon-dark hover:text-crayon-red hover:scale-110 transition-transform">
            <FiHeart />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-crayon-red text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-crayon-border font-bold">
                {wishlistItems.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative text-2xl text-crayon-dark hover:text-crayon-blue hover:scale-110 transition-transform">
            <FiShoppingCart />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-crayon-blue text-white text-xs w-5 h-5 flex items-center justify-center rounded-full border-2 border-crayon-border font-bold">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
