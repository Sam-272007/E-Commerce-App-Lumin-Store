import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatCurrency } from '../utils/helpers';
import { toast } from 'react-toastify';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, wishlistItems } = useWishlist();

  const isFav = wishlistItems.some(item => item.id === product.id);
  const rot = Math.random() * 4 - 2;

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.title.substring(0, 20)}... added to cart.`);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    toast.info(isFav ? 'Removed from wishlist.' : 'Added to wishlist.');
  };

  return (
    <div 
      className="paper-card flex flex-col h-full group relative hover:rotate-1 p-2"
    >
      <Link to={`/products/${product.id}`} className="relative w-full h-32 bg-white rounded-lg p-2 flex items-center justify-center border-b-[1px] border-dashed border-crayon-border mb-2 overflow-hidden">
        <img src={product.image} alt={product.title} className="h-24 mx-auto object-contain group-hover:scale-110 transition-transform duration-300" loading="lazy" />
        
        <button 
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center text-lg hover:scale-110 transition-transform bg-white rounded-full border-2 border-crayon-border"
          onClick={handleToggleWishlist}
        >
          <FiHeart className={isFav ? "fill-crayon-red text-crayon-red" : "text-crayon-dark"} />
        </button>
      </Link>
      
      <div className="flex flex-col flex-1 px-1">
        <div className="text-[9px] font-bold text-crayon-red uppercase tracking-wide mb-0.5 opacity-80">
          {product.category}
        </div>
        <Link to={`/products/${product.id}`}>
          <h3 className="text-xs font-bold text-crayon-dark mb-1 line-clamp-2 leading-tight hover:text-crayon-blue transition-colors">
            {product.title}
          </h3>
        </Link>
        
        <div className="text-xs text-[#FBBF24] mb-2 font-bold flex items-center gap-1">
          ⭐ {product.rating?.rate} <span className="text-[10px] text-gray-500">({product.rating?.count})</span>
        </div>
        
        <div className="flex items-center justify-between mt-auto pt-1">
          <div className="text-base font-bold text-crayon-dark">
            {formatCurrency(product.price)}
          </div>
          <button className="btn btn-primary text-xs px-3 py-1 flex-shrink-0 min-h-0 h-auto" onClick={handleAddToCart}>
            Add
          </button>
        </div>
      </div>
      
      <div className="absolute -top-3 -left-3 text-lg text-crayon-yellow animate-bounce-soft pointer-events-none">✨</div>
    </div>
  );
};

export default ProductCard;
