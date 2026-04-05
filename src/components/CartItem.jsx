import React from 'react';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/helpers';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="paper-card flex flex-wrap md:flex-nowrap items-center gap-6 p-4 mb-4 relative">
      <div className="w-24 h-24 bg-white rounded-xl p-2 border-2 border-dashed border-crayon-border flex items-center justify-center">
        <img src={item.image} alt={item.title} className="max-h-full object-contain" />
      </div>
      
      <div className="flex-1">
        <h4 className="font-bold text-lg text-crayon-dark line-clamp-2">{item.title}</h4>
        <div className="text-crayon-border font-bold">{formatCurrency(item.price)}</div>
      </div>
      
      <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-end">
        <div className="flex items-center gap-4 bg-[#FFFDF7] rounded-full px-2 py-1 border-2 border-crayon-border">
          <button 
            className="w-8 h-8 rounded-full bg-crayon-red text-white flex items-center justify-center hover:scale-110 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-transform"
            onClick={() => updateQuantity(item.id, item.quantity - 1)} 
            disabled={item.quantity <= 1}
          >
            <FiMinus />
          </button>
          <span className="font-bold w-4 text-center">{item.quantity}</span>
          <button 
            className="w-8 h-8 rounded-full bg-crayon-green text-crayon-dark flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
          >
            <FiPlus />
          </button>
        </div>
        
        <div className="font-bold text-xl w-24 text-right">
          {formatCurrency(item.price * item.quantity)}
        </div>
        
        <button 
          className="text-crayon-red text-2xl hover:bg-crayon-red hover:bg-opacity-10 p-2 rounded-xl transition-colors hover:rotate-12 hover:scale-110"
          onClick={() => removeFromCart(item.id)}
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
