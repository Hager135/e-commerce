"use client";
import React, { useState } from 'react';

export default function ProductGallery({ product }: { product: any }) {
  const [activeImage, setActiveImage] = useState(product.imageCover);

  return (
    <div className="flex flex-col gap-5 w-full">
      <div className="w-full h-125 border-2 border-gray-50 rounded-2xl overflow-hidden flex justify-center items-center bg-white shadow-sm">
        <img 
          src={activeImage} 
          className="max-w-[90%] max-h-[90%] object-contain" 
          alt="product" 
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {[product.imageCover, ...product.images].map((img: string, i: number) => (
          <button 
            key={i} 
            onClick={() => setActiveImage(img)}
            className={`w-20 h-25 rounded-xl border-2 transition-all p-1 
            ${activeImage === img ? 'border-[#16A34A] bg-green-50' : 'border-gray-100 hover:border-gray-200'}`}
          >
            <img src={img} className="w-full h-full object-contain" alt="thumb" />
          </button>
        ))}
      </div>
    </div>
  );
}