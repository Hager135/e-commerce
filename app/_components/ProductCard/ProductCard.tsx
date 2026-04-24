"use client";

import React from 'react';
import Link from 'next/link';
import { FaRegHeart, FaStar, FaEye, FaPlus } from "react-icons/fa";
import { MdPublishedWithChanges } from "react-icons/md";
import { Product } from "@/app/products/page"; 
import AddButton from '@/app/AddButton.tsx/AddButton';
import WishlistBtn from '@/app/wishlist/WishlistBtn'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="relative group">
      <Link href={`/productdetails/${product._id}`} className="block h-full">
        <div className="bg-white rounded-xl p-3 transition-all duration-300 border-gray-100 hover:shadow-[0_4px_20px_rgba(0,0,0,0.1)] flex flex-col h-full border hover:border-gray-100">
          
          {/* Discount Badge */}
          {product.priceAfterDiscount !== undefined && product.priceAfterDiscount < product.price && (
            <span className="absolute top-3 left-3 bg-[#fb2c36] text-white text-[12px] px-2 py-1 rounded font-medium z-10">
              -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
            </span>
          )}

          {/* Product Image */}
          <div className="relative h-64 w-full mb-2 overflow-hidden rounded-lg bg-[#f8f9fa] flex items-center justify-center">
            <img
              src={product.imageCover}
              alt={product.title}
              className="w-[85%] h-[85%] object-contain mix-blend-multiply transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div className="flex flex-col grow px-1">
            <span className="text-[12px] text-gray-500 mb-1">
              {product.category.name}
            </span>

            <h3 className="text-[15px] font-semibold text-gray-800 line-clamp-1 hover:text-[#0aad0a] mb-2">
              {product.title}
            </h3>

            {/* Ratings */}
            <div className="flex items-center gap-1 mb-3">
              <div className="flex text-[#FCC800] gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <FaStar 
                    key={i} 
                    size={14} 
                    fill={i < Math.floor(product.ratingsAverage || 0) ? "#FCC800" : "#E5E7EB"} 
                  />
                ))}
              </div>
              <span className="text-gray-400 text-[14px]">
                {product.ratingsAverage} ({product.ratingsQuantity} reviews)
              </span>
            </div>

            {/* Price & Add Button */}
            <div className="flex items-center justify-between mt-auto pb-1">
              <div className="flex items-center gap-2">
                {product.priceAfterDiscount !== undefined && product.priceAfterDiscount < product.price ? (
                  <>
                    <span className="text-[17px] font-bold text-[#0aad0a]">
                      {product.priceAfterDiscount} <span className="text-[13px] font-medium">EGP</span>
                    </span>
                    <span className="text-[13px] text-gray-400 line-through">
                      {product.price} EGP
                    </span>
                  </>
                ) : (
                  <span className="text-[17px] font-bold text-gray-900">
                    {product.price} <span className="text-[13px] font-medium">EGP</span>
                  </span>
                )}
              </div>

              <AddButton 
                id={product.id} 
                classes="bg-[#0aad0a] text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#089608] transition-colors shadow-sm" 
                word={<FaPlus size={14} />} 
              />
            </div>
          </div>
        </div>
      </Link>

      {/* Side Actions (Wishlist, Compare, Quick View) */}
      <div className="absolute top-4 right-4 flex flex-col gap-3 z-10">
        <WishlistBtn 
          id={product._id} 
          classes="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" 
          word={<FaRegHeart size={18} />} 
        />
        <button className="text-gray-400 hover:text-[#0aad0a] transition-colors">
          <MdPublishedWithChanges size={18} />
        </button>
        <button className="text-gray-400 hover:text-[#0aad0a] transition-colors">
          <FaEye size={18} />
        </button>
      </div>
    </div>
  );
} 