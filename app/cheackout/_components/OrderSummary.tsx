import React from 'react';
import { cartData } from '../../cart/cart.types';
import Image from 'next/image';

interface OrderSummaryProps {
  cart: cartData;
}

export default function OrderSummary({ cart }: OrderSummaryProps) {
  const itemText = cart.products.length === 1 ? 'item' : 'items';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-4">
      <div className="bg-green-600 p-4 text-white">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          Order Summary
        </h2>
        <p className="text-green-100 text-sm mt-1">{cart.products.length} {itemText}</p>
      </div>

      <div className="p-4 md:p-6">
        <div className="max-h-[300px] overflow-y-auto pr-2 mb-6 space-y-4 custom-scrollbar">
          {cart.products.map((item) => (
            <div key={item._id} className="flex gap-4 items-center">
              <div className="w-16 h-16 bg-gray-50 rounded-md overflow-hidden relative flex-shrink-0 border border-gray-100">
                <Image 
                  src={item.product.imageCover} 
                  alt={item.product.title} 
                  fill 
                  className="object-contain p-1" 
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-800 truncate" title={item.product.title}>
                  {item.product.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">
                  {item.count} x {item.price} EGP
                </p>
              </div>
              <div className="text-sm font-semibold text-gray-900">
                {item.count * item.price} EGP
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 pt-4 space-y-3">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-semibold text-gray-900">{cart.totalCartPrice} EGP</span>
          </div>
          <div className="flex justify-between items-center text-sm mb-4">
            <span className="flex items-center gap-1 text-gray-600">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Shipping
            </span>
            <span className="font-semibold text-green-600 uppercase">Free</span>
          </div>
          
          <div className="border-t border-dashed border-gray-200 mt-2 pt-4">
            <div className="flex justify-between items-center">
              <span className="text-lg font-bold text-gray-900">Total</span>
              <span className="text-xl font-bold text-green-600">
                {cart.totalCartPrice} <span className="text-sm border-none ml-1">EGP</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
