import React from 'react'
import Link from 'next/link'
import { FaRegHeart, FaShareAlt, FaShieldAlt, FaStar, FaUndo } from 'react-icons/fa';
import { FaTruck } from 'react-icons/fa6';
import ProductActions from '../ProductActions';
import ProductGallery from '../ProductGallery';
import WishlistBtn from '@/app/wishlist/WishlistBtn';


export default async function ProductDetails(props: { params: Promise<{ id: string }> }) {
    const { id } = await props.params;
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
    const response = await res.json();
    const product = response.data;

    if (!product) return <div className="py-20 text-center text-red-500 font-bold">Product not found!</div>

    return (

        <main className="bg-white min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-row items-start gap-10 w-full flex-nowrap main-details-wrapper">

                    <div className="w-112.5 min-w-112.5 shrink-0">
                        <ProductGallery product={product} />
                    </div>

                    <div className="grow min-w-0 font-exo">
                        
                        <div className="flex gap-2 mb-4">
                            {product.category?.name && (
                                <span className="text-[#16A34A] bg-[#F0FDF4] px-3 py-1 rounded-[8px] text-[12px] font-bold">
                                    {product.category.name}
                                </span>
                            )}
                            {product.brand?.name && (
                                <span className="text-[#364153] bg-[#F3F4F6] px-3 py-1 rounded-[8px] text-[12px] font-bold">
                                    {product.brand.name}
                                </span>
                            )}
                        </div>

                        <h1 className="text-[28px] font-bold text-[#101828] mb-2 leading-tight">
                            {product.title}
                        </h1>

                        <div className="flex items-center gap-2 mb-5">
                            <div className="flex gap-0.5 text-[#FCC800]">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar 
                                        key={i} 
                                        size={14} 
                                        className={i < Math.floor(product.ratingsAverage || 0) ? "fill-[#FCC800]" : "fill-[#E5E7EB]"} 
                                    />
                                ))}
                            </div>
                            <span className="text-[#667085] text-[14px]">
                                {product.ratingsAverage} ({product.ratingsQuantity} reviews)
                            </span>
                        </div>

                        <div className="flex items-center gap-3 mb-5">
                            <span className="text-[28px] font-bold text-[#101828]">
                                {product.priceAfterDiscount ? product.priceAfterDiscount : product.price} EGP
                            </span>
                            {product.priceAfterDiscount && product.priceAfterDiscount < product.price && (
                                <>
                                    <span className="text-[16px] text-[#98A2B3] line-through">
                                        {product.price} EGP
                                    </span>
                                    <span className="bg-[#FEE4E2] text-[#F04438] px-2.5 py-0.5 rounded-full text-[12px] font-bold">
                                        Save -{Math.round(((product.price - product.priceAfterDiscount) / product.price) * 100)}%
                                    </span>
                                </>
                            )}
                        </div>

                        <p className="text-[#475467] text-[15px] leading-[1.6] mb-8">
                            {product.description}
                        </p>

                        <ProductActions product={product} />

                        <div className="flex gap-3 mb-8">
                            <WishlistBtn id={product._id} 
                              classes="flex-1 flex items-center justify-center gap-2 h-13 rounded-[12px] border border-[#D0D5DD] bg-white font-semibold text-[#344054] cursor-pointer hover:bg-gray-50 transition-colors" 
                              word={<><FaRegHeart size={18} /> Add to Wishlist </>} 
                            />

                            <button className="w-14 flex items-center justify-center h-13 rounded-[12px] border border-[#D0D5DD] bg-white cursor-pointer hover:bg-gray-50 transition-colors">
                                <FaShareAlt size={18} className="text-[#344054]" />
                            </button>
                        </div>


                        <div className="grid grid-cols-3 gap-4 border-t border-[#F2F4F7] pt-6 font-exo">
                            <div className="flex flex-row items-center gap-3">
                                <div className="w-10 h-10 bg-[#F0FDF4] rounded-full flex items-center justify-center text-[#16A34A] border border-[#DCFCE7]">
                                    <FaTruck size={18} />
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-[11px] font-bold text-[#101828] uppercase tracking-wider m-0">Free Delivery</p>
                                    <p className="text-[10px] text-[#667085] m-0">Orders over $50</p>
                                </div>
                            </div>
                            <div className="flex flex-row items-center gap-3">
                                <div className="w-10 h-10 bg-[#F0FDF4] rounded-full flex items-center justify-center text-[#16A34A] border border-[#DCFCE7]">
                                    <FaUndo size={18} />
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-[11px] font-bold text-[#101828] uppercase tracking-wider m-0">30 Days Return</p>
                                    <p className="text-[10px] text-[#667085] m-0">Money back</p>
                                </div>
                            </div>
                            <div className="flex flex-row items-center gap-3">
                                <div className="w-10 h-10 bg-[#F0FDF4] rounded-full flex items-center justify-center text-[#16A34A] border border-[#DCFCE7]">
                                    <FaShieldAlt size={18} />
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-[11px] font-bold text-[#101828] uppercase tracking-wider m-0">Secure Payment</p>
                                    <p className="text-[10px] text-[#667085] m-0">100% Protected</p>
                                </div>
                            </div>
                        </div>
                        
                    </div>
                </div>
            </div>
        </main>
    )
}