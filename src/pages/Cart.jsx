import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import CartItem from '../components/CartItem';
import { formatCurrency } from '../utils/helpers';

const Cart = () => {
  const { cartItems, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-crayon-dark mb-4">Your Cart is Empty</h2>
        <p className="text-xl text-crayon-border mb-8">Your cart has no items.</p>
        <Link to="/products" className="btn btn-primary text-xl">Start Shopping</Link>
      </div>
    );
  }

  const tax = cartTotal * 0.1; // 10% tax
  const total = cartTotal + tax;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold mb-10 relative inline-block text-crayon-dark">
        Shopping Cart
        <span className="absolute -bottom-2 left-0 w-full h-4 bg-crayon-blue opacity-30 -z-10 rotate-1"></span>
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="w-full lg:w-96">
          <div className="paper-card sticky top-28 bg-[#FFFDF7] pb-8 relative">
            <div className="absolute -top-4 -right-4 text-4xl hidden lg:block animate-wiggle">💵</div>
            <h3 className="text-2xl font-bold text-crayon-dark mb-6 pb-4 border-b-2 border-dashed border-crayon-border">
              Order Summary
            </h3>
            
            <div className="flex justify-between mb-4 text-lg font-bold text-crayon-border">
              <span>Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            
            <div className="flex justify-between mb-6 text-lg font-bold text-crayon-border border-b-2 border-dashed border-crayon-border pb-4">
              <span>Tax (10%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            
            <div className="flex justify-between mb-8 text-2xl font-bold text-crayon-dark">
              <span>Total</span>
              <span className="text-crayon-red relative">
                {formatCurrency(total)}
                <span className="absolute -bottom-1 left-0 w-full h-2 bg-crayon-red opacity-20 -z-10 -rotate-2"></span>
              </span>
            </div>
            
            <Link to="/checkout" className="btn btn-primary w-full text-2xl py-4">
              Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
