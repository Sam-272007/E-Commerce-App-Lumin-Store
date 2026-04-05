import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCart } from '../hooks/useCart';
import { formatCurrency } from '../utils/helpers';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zipCode: yup.string().required('Zip code is required'),
  cardNumber: yup.string().length(16, 'Card number must be 16 digits').required(),
  expiry: yup.string().required('Format MM/YY required'),
  cvv: yup.string().length(3, 'CVV must be 3 digits').required(),
});

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold text-crayon-dark mb-4">Your cart is empty.</h2>
        <p className="text-xl text-crayon-border mb-8">You cannot proceed to checkout.</p>
        <Link to="/products" className="btn btn-primary text-xl">Browse Products</Link>
      </div>
    );
  }

  const tax = cartTotal * 0.1;
  const total = cartTotal + tax;

  const onSubmit = (data) => {
    toast.success('Order placed successfully.');
    clearCart();
    navigate('/');
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-5xl font-bold mb-10 relative inline-block text-crayon-dark">
        Checkout
        <span className="absolute -bottom-2 left-0 w-full h-4 bg-crayon-lavender opacity-60 -z-10 rotate-1"></span>
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        <div className="flex-1">
          <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            <div className="paper-card bg-white p-8 relative">
              <div className="absolute top-2 left-2 text-2xl">📦</div>
              <h3 className="text-2xl font-bold text-crayon-dark mb-6 pl-8">Shipping Info</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <input className="input-crayon" {...register('firstName')} placeholder="First Name" />
                  <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.firstName?.message}</p>
                </div>
                <div>
                  <input className="input-crayon" {...register('lastName')} placeholder="Last Name" />
                  <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.lastName?.message}</p>
                </div>
              </div>
              
              <div className="mb-4">
                <input className="input-crayon" {...register('email')} placeholder="Email Address" />
                <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.email?.message}</p>
              </div>
              
              <div className="mb-4">
                <input className="input-crayon" {...register('address')} placeholder="Street Address" />
                <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.address?.message}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <input className="input-crayon" {...register('city')} placeholder="City" />
                  <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.city?.message}</p>
                </div>
                <div>
                  <input className="input-crayon" {...register('zipCode')} placeholder="Zip Code" />
                  <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.zipCode?.message}</p>
                </div>
              </div>
            </div>

            <div className="paper-card bg-crayon-yellow bg-opacity-20 p-8 relative" style={{ transform: 'rotate(1deg)' }}>
              <div className="absolute top-2 right-2 text-2xl">💳</div>
              <h3 className="text-2xl font-bold text-crayon-dark mb-6">Payment Information</h3>
              
              <div className="mb-4">
                <input className="input-crayon bg-white" {...register('cardNumber')} placeholder="Card Number (16 digits)" maxLength="16" />
                <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.cardNumber?.message}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input className="input-crayon bg-white" {...register('expiry')} placeholder="MM/YY" />
                  <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.expiry?.message}</p>
                </div>
                <div>
                  <input className="input-crayon bg-white" {...register('cvv')} placeholder="CVV" maxLength="3" />
                  <p className="text-crayon-red font-bold text-sm mt-1 ml-2">{errors.cvv?.message}</p>
                </div>
              </div>
            </div>

          </form>
        </div>

        <div className="w-full lg:w-96">
          <div className="paper-card bg-[#FFFDF7] p-8 pb-10" style={{ transform: 'rotate(-1deg)' }}>
            <h3 className="text-2xl font-bold text-crayon-dark mb-6 pb-4 border-b-2 border-dashed border-crayon-border">
              Summary
            </h3>
            
            <div className="flex flex-col gap-4 mb-6">
              {cartItems.map(item => (
                <div key={item.id} className="flex justify-between items-center text-lg font-bold">
                  <span className="text-crayon-dark flex items-center gap-2">
                    <span className="bg-crayon-lavender bg-opacity-40 px-2 py-0.5 rounded-xl border border-crayon-lavender border-dashed text-sm">{item.quantity}x</span>
                    <span className="truncate max-w-[150px] inline-block">{item.title}</span>
                  </span>
                  <span className="text-crayon-border">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between mt-6 pt-4 border-t-2 border-dashed border-crayon-border text-lg font-bold text-crayon-border">
              <span>Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            
            <div className="flex justify-between mt-2 pb-4 text-lg font-bold text-crayon-border">
              <span>Tax (10%)</span>
              <span>{formatCurrency(tax)}</span>
            </div>
            
            <div className="flex justify-between mt-4 pt-4 border-t-2 border-dashed border-crayon-border text-2xl font-bold text-crayon-dark mb-8">
              <span>Total</span>
              <span className="text-crayon-blue tracking-wider">{formatCurrency(total)}</span>
            </div>
            
            <button type="submit" form="checkout-form" className="btn btn-primary text-xl w-full py-4 shadow-paper-hover">
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
