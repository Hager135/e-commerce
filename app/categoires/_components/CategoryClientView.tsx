"use client";

import React, { useState } from "react";
import { Product, Category, SubCategory  } from "../../products/page";
import { getProductsBySubcategory } from "@/app/api/services/route.service";  
import { FaFolder } from "react-icons/fa";
import { FiPackage, FiArrowLeft, FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import { PulseLoader } from "react-spinners";
import ProductCard from "@/app/_components/ProductCard/ProductCard";
import { HiOutlineTag } from "react-icons/hi";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { IoCloseOutline } from "react-icons/io5";

export default function CategoryClientView({
  category,
  subcategories,
  initialProducts,
  initialView
}: {
  category: Category;
  subcategories: SubCategory [];
  initialProducts: Product[];
  initialView: 'folders' | 'products';
}) {
  const [currentView, setCurrentView] = useState<'folders' | 'category-products' | 'subcategory-products'>(
    initialView === 'products' ? 'category-products' : 'folders'
  );
  
  const [activeSubId, setActiveSubId] = useState<string | null>(null);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(false);

  const handleSubcategoryClick = async (subId: string) => {
    setLoading(true);
    setActiveSubId(subId);
    const filtered = await getProductsBySubcategory(subId);
    setProducts(filtered || []);
    setCurrentView('subcategory-products');
    setLoading(false);
  };

  const clearSelection = () => {
    setActiveSubId(null);
    setCurrentView('folders');
  };

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
        <div className="w-full">

            <section className="w-full h-60 flex items-center bg-[linear-gradient(135deg,#16A34A_0%,#22C55E_50%,#4ADE80_100%)] overflow-hidden">
                <div className="container mx-auto px-4 md:px-8 flex flex-col gap-6">

                    <div className="flex items-center gap-2 text-[14px] font-medium text-white/80">
                        <Link href="/" className="hover:text-white transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/categoires" className="hover:text-white transition-colors">Categories</Link>
                        <span>/</span>
                        <span className="text-white">
                            {currentView === 'subcategory-products' 
                                ? subcategories.find((s) => s._id === activeSubId)?.name 
                                : category.name}
                        </span>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="w-20 h-20 rounded-2xl bg-white/15 backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-xl overflow-hidden p-2">
                            {category.image ? (
                                <img src={category.image} alt={category.name} className="max-w-full max-h-full object-contain" />
                            ) : (
                                <FiPackage className="text-white text-3xl" />
                            )}
                        </div>

                        <div className="flex flex-col gap-1">
                            <h1 className="text-white text-[36px] font-bold leading-10 tracking-tight">
                                {currentView === 'subcategory-products' 
                                ? subcategories.find((s) => s._id === activeSubId)?.name 
                                : category.name}
                            </h1>
                            <p className="text-white/80 text-[16px] font-medium">
                                {currentView === 'folders' 
                                ? "Choose a subcategory to browse products" 
                                : `Browse products in ${category.name}`}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {currentView === 'folders' && (
                <div className="container mx-auto px-4 md:px-8 py-12 animate-in fade-in duration-500">
                    <div className="mb-4">
                        <Link 
                        href="/categoires" 
                        className="inline-flex items-center gap-2 group transition-all duration-300"
                        >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#16A34A]/10 transition-colors">
                            <FiArrowLeft className="text-[#00173A] group-hover:text-[#16A34A] transition-transform group-hover:-translate-x-1" size={18} />
                        </div>
    
                        <h2 className="text-[16px] font-bold text-[#00173A] group-hover:text-[#16A34A] transition-colors flex items-center">
                            Back to Categories
                        </h2>
                        </Link>
                    </div>
                
                    <h2 className="text-xl font-bold text-[#00173A] mb-8 flex items-center gap-2">
                    {subcategories.length} Subcategories in {category.name}
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {subcategories.map((sub) => (
                            <div
                                key={sub._id}
                                onClick={() => handleSubcategoryClick(sub._id)}
                                className="p-8 rounded-[2rem] border border-slate-100 bg-white hover:border-[#16A34A] hover:shadow-xl hover:shadow-green-900/5 cursor-pointer flex flex-col items-start transition-all duration-500 group relative overflow-hidden"
                            >
                                <div className="w-12 h-10 rounded-xl bg-[#F0FDF4] group-hover:bg-[#16A34A] flex items-center justify-center mb-6 transition-all duration-500">
                                    <FaFolder className="text-[#16A34A] group-hover:text-white text-xl transition-colors" />
                                </div>

                                <h3 className="font-bold text-[#00173A] group-hover:text-[#16A34A] text-[18px] mb-1 transition-colors duration-300">
                                    {sub.name}
                                </h3>

                                <div className="h-0 opacity-0 group-hover:h-6 group-hover:opacity-100 transition-all duration-500 flex items-center gap-1">
                                    <span className="text-[#16A34A] text-[14px] font-semibold">
                                        Browse Products
                                    </span>
                                    <FiArrowRight className="text-[#16A34A] text-[14px] group-hover:translate-x-1 transition-transform" />
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            )}

            {(currentView === 'category-products' || currentView === 'subcategory-products') && (
                <div className="min-h-100">

                    <div className="w-full bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm mb-6">
                        <div className="container mx-auto px-4 py-5 ">
                            <div >
                                <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-[#4A5565] font-bold text-sm">
                                <HiOutlineAdjustmentsHorizontal size={20} />
                                <span>Active Filters:</span>
                            </div>

                            <div className="flex items-center gap-3 bg-[#F0FDF4] text-[#16A34A] px-4 py-2 rounded-full border border-[#DCFCE7] shadow-sm">
                                <div className="flex items-center gap-2">
                                    <HiOutlineTag size={18} />
                                    <span className="text-sm font-extrabold tracking-wide uppercase">
                                        {currentView === 'subcategory-products' 
                                            ? subcategories.find((s) => s._id === activeSubId)?.name 
                                            : category.name}
                                    </span>
                                </div>
                                <button onClick={clearSelection} className="text-[#16A34A]/70 hover:bg-[#16A34A] hover:text-white rounded-full p-0.5 transition-all">
                                    <IoCloseOutline size={18} />
                                </button>
                            </div>
                            <button onClick={clearSelection} className="text-[#4A5565] hover:text-gray-900 text-sm font-bold underline underline-offset-1 transition-colors">Clear all</button>
                                </div>
                                <div className="text-gray-400 text-sm font-medium mt-1.5">
                                    Showing <span className="text-gray-900 font-bold">{products.length}</span> products
                                </div>
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20"><PulseLoader color="#16A34A" /></div>
                    ) : (
                        <div className="animate-in slide-in-from-bottom-4 fade-in duration-500 container mx-auto px-4 md:px-8 pb-10">
                            {products.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                                    {products.map((product) => (
                                        <Link href={`/productdetails/${product.id}`} key={product._id} className="hover:-translate-y-1 transition-transform group block">
                                            <div className="h-full group-hover:shadow-xl rounded-lg transition-shadow duration-300">
                                                <ProductCard key={product._id} product={product} />
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-20 mt-4 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
                                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-5 shadow-sm">
                                        <FiPackage className="text-slate-400 text-3xl" />
                                    </div>
                                    <h3 className="text-[20px] font-bold text-[#00173A] mb-2">No Products Found</h3>
                                    <p className="text-slate-500 mb-8 text-[15px]">No products match your current filters.</p>

                                    {currentView === 'subcategory-products' ? (
                                        <button onClick={clearSelection} className="bg-[#16A34A] hover:bg-green-600 text-white px-8 py-2.5 rounded-lg font-semibold transition-colors shadow-sm">
                                            Back to Subcategories
                                        </button>
                                    ) : (
                                        <Link href="/">
                                            <button className="bg-[#16A34A] hover:bg-green-600 text-white px-8 py-2.5 rounded-lg font-semibold transition-colors shadow-sm">
                                                Back to Home Page
                                            </button>
                                        </Link>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    </div>
);
}