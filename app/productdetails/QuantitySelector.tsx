"use client";
import React from 'react';
import { FaPlus, FaMinus } from 'react-icons/fa';

interface QuantityProps {
  stock: number;
  count: number;
  setCount: (value: number) => void;
}

export default function QuantitySelector({ stock, count, setCount }: QuantityProps) {
  return (
    <div className="mb-8">
      <label className="block text-[14px] font-bold text-[#101828] mb-3 font-exo">
        Quantity
      </label>
      
      <div className="flex items-center gap-4">
        <div className="flex items-center border border-[#D0D5DD] rounded-[8px] h-11 bg-white overflow-hidden">
          <button 
            onClick={() => count > 1 && setCount(count - 1)}
            type="button"
            className={`px-4 flex items-center h-full transition-colors ${count <= 1 ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-gray-50'}`}
            disabled={count <= 1}
          >
            <FaMinus size={12} color="#101828" />
          </button>

          <span className="px-5 font-bold border-l border-r border-[#D0D5DD] h-full flex items-center text-[#101828] min-w-12.5 justify-center">
            {count}
          </span>

          <button 
            onClick={() => count < stock && setCount(count + 1)}
            type="button"
            className={`px-4 flex items-center h-full transition-colors ${count >= stock ? 'cursor-not-allowed opacity-30' : 'cursor-pointer hover:bg-gray-50'}`}
            disabled={count >= stock}
          >
            <FaPlus size={12} color="#101828" />
          </button>
        </div>
        
        <span className="text-[#667085] text-[14px] font-exo">
          {stock} available
        </span>
      </div>
    </div>
  );
}