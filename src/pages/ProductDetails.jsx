import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart, FiArrowLeft } from 'react-icons/fi';
import api from '../services/api';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { formatCurrency } from '../utils/helpers';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const { addToCart } = useCart();
  const { toggleWishlist, wishlistItems } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/products/${id}`);
        const p = res.data;
        setProduct({
          ...p,
          image: p.thumbnail,
          rating: { rate: p.rating, count: p.reviews?.length || p.stock || 50 }
        });
      } catch (err) {
        toast.error("Failed to load product details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-3xl font-bold animate-pulse text-crayon-dark">Loading details...</div>;
  if (!product) return <div className="max-w-7xl mx-auto px-6 py-20 text-center text-3xl font-bold text-crayon-dark">Product not found</div>;

  const isFav = wishlistItems.some(item => item.id === product.id);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.title} added to cart.`);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    toast.info(isFav ? 'Removed from wishlist.' : 'Added to wishlist.');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <Link to="/products" className="inline-flex items-center gap-2 text-xl font-bold text-crayon-border hover:text-crayon-blue hover:-translate-x-2 transition-transform mb-8">
        <FiArrowLeft /> Back to Shop
      </Link>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        <div className="flex-1 w-full paper-card bg-white p-8 md:p-16 flex items-center justify-center relative">
          <img src={product.image} alt={product.title} className="w-full max-h-[500px] object-contain hover:scale-105 transition-transform duration-500" />
          <div className="absolute -bottom-4 -right-4 text-5xl animate-wiggle hidden md:block">✨</div>
        </div>

        <div className="flex-1 flex flex-col">
          <div className="bg-crayon-yellow bg-opacity-40 text-crayon-dark font-bold text-sm uppercase tracking-widest px-4 py-1 inline-block w-max rounded-xl border-2 border-crayon-border mb-6" style={{ borderRadius: '255px 15px 225px 15px/15px 225px 15px 255px' }}>
            {product.category}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-crayon-dark mb-4 leading-tight">{product.title}</h1>
          
          <div className="flex items-center gap-2 text-2xl mb-8 font-bold">
            <span className="text-[#FBBF24]">⭐ {product.rating?.rate}</span>
            <span className="text-crayon-border text-lg">({product.rating?.count} reviews)</span>
          </div>

          <div className="text-5xl font-bold text-crayon-blue mb-8 relative inline-block w-max">
            {formatCurrency(product.price)}
            <span className="absolute -bottom-2 left-0 w-full h-3 bg-crayon-blue opacity-20 -z-10 rotate-2"></span>
          </div>

          <p className="text-xl text-crayon-dark leading-relaxed mb-10 border-l-4 border-crayon-red pl-6 py-2 bg-white bg-opacity-50">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <button className="btn btn-primary text-2xl flex-1 py-4" onClick={handleAddToCart}>
              <FiShoppingCart /> Add to Cart
            </button>
            <button 
              className={`btn ${isFav ? 'bg-crayon-red text-white' : 'btn-outline'} text-2xl py-4 px-6`} 
              onClick={handleToggleWishlist}
            >
              <FiHeart className={isFav ? "fill-white" : ""} /> {isFav ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
