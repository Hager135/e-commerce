"use client";
import React, { useState } from 'react';
import QuantitySelector from './QuantitySelector';
import {  FaBolt } from 'react-icons/fa';
import AddButton from '../AddButton.tsx/AddButton';
import { FaShoppingCart } from 'react-icons/fa';

export default function ProductActions({ product }: { product: any }) {
  const [quantity, setQuantity] = useState(1);

  const unitPrice = product.priceAfterDiscount || product.price;
  const totalPrice = unitPrice * quantity;

  return (
    <div className="font-exo">
      <QuantitySelector 
        stock={product.quantity} 
        count={quantity} 
        setCount={setQuantity} 
      />

      <div className="mb-6 flex items-center justify-between rounded-[8px] border border-[#F2F4F7] bg-[#F9FAFB] px-6 py-4">
        <span className="font-medium text-[#475467]">Total Price:</span>
        <span className="text-[24px] font-bold text-[#16A34A]">
          {(totalPrice).toLocaleString()}.00 EGP
        </span>
      </div>

      <div className="mb-6 grid grid-cols-[1.5fr_1fr] gap-3">
        <AddButton id={product.id} classes="flex h-13 items-center justify-center gap-2 rounded-[12px] bg-[#16A34A] font-bold text-white hover:bg-[#138a3e] transition-colors cursor-pointer border-none" word={<><FaShoppingCart /> Add to Cart</>}/>
        <button className="flex h-13 items-center justify-center gap-2 rounded-[12px] bg-[#101828] font-bold text-white hover:bg-black transition-colors cursor-pointer border-none">
          <FaBolt /> Buy Now
        </button>
      </div>
    </div>
  );
}