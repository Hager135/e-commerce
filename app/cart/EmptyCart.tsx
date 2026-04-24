"use client"
import React from 'react'
import Link from 'next/link'
import { FaArrowRight } from "react-icons/fa";
import { LuPackageOpen } from "react-icons/lu";

export default function EmptyCart() {
    const categories = [
    { name: 'Electronics', slug: 'electronics' },
    { name: 'Fashion', slug: 'fashion' },
    { name: 'Home', slug: 'home' },
    { name: 'Beauty', slug: 'beauty' }
    ];

    return (
    <div className=" flex flex-col items-center justify-center text-center bg-transparent ">

        <div className="w-32 h-32 bg-gray-50 rounded-full flex items-center justify-center mb-3">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                <LuPackageOpen size={40} strokeWidth={1.5} />
            </div>
        </div>

        <h1 className="text-[28px] font-bold text-[#212529] mb-2 tracking-tight">
            Your cart is empty
        </h1>

        <p className="text-[#6c757d] text-[16px] max-w-md mb-5 leading-relaxed">
            Looks like you haven't added anything to your cart yet.<br/>
            Start exploring our products!
        </p>

        <Link href="/" className="group flex items-center gap-2 bg-[#198754] text-white px-8 py-3 rounded-lg font-bold text-[16px] hover:bg-[#157347] transition-all active:scale-95 shadow-sm">
            Start Shopping
            <FaArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
        </Link>

        <div className="mt-10">
            <p className="text-[#adb5bd] text-[14px] font-bold mb-4">Popular Categories</p>
            <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
            <Link 
                key={cat.slug}
                href={`/categories/${cat.slug}`} 
                className="px-6 py-2 bg-white text-[#6c757d] rounded-full text-[14px] border border-[#dee2e6] hover:border-[#F0FDF4] hover:text-[#198754] hover:bg-[#F0FDF4] transition-colors"
            >
                {cat.name}
            </Link>
            ))}
            </div>
        </div>
    </div>
)
}