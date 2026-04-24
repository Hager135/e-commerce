"use client"
import React from 'react'
import Link from 'next/link'
import { FaArrowLeft, FaLock, FaShieldAlt, FaTrash, FaTruck } from "react-icons/fa"
import { IoCart } from "react-icons/io5";
import { CiShoppingTag } from "react-icons/ci";
import CartItem from './CartItem'


export default function CartItemsList({ data , updateProduct , disabled ,updateLoading ,currentId ,removeLoading ,removeProduct ,clearProduct}: { data: any , updateProduct: any , disabled: boolean ,updateLoading:boolean , currentId:string|null ,removeLoading:boolean ,removeProduct:any ,clearProduct:any}) {
return (
    <div className="max-w-384 mx-auto px-4 lg:px-4 py-8 flex flex-col xl:flex-row gap-8 items-start">

        <div className="w-full xl:w-248 flex flex-col gap-6">

            <div className="flex items-center gap-4 mb-2">
                <div className="bg-[#0AAD0A] p-3 rounded-lg text-white text-[30px]">
                    <IoCart />
                </div>
                <div>
                    <h1 className="text-[24px] font-bold text-[#111827]">Shopping Cart</h1>
                    <p className="text-[14px] text-gray-500 font-medium">
                        You have <span className="text-[#0AAD0A] font-bold">{data.products.length} items</span> in your cart
                    </p>
                </div>
            </div>

            <div className="w-full flex flex-col gap-4">
                {data.products.map((item: any) => (
                    <CartItem key={item._id} item={item} updateProduct={updateProduct} disabled={disabled} updateLoading={updateLoading} currentId={currentId} removeProduct={removeProduct} removeLoading={removeLoading} />
                ))}
            </div>

            <div className="flex justify-between items-center mt-2 px-2">
                <Link href="/" className="group text-[14px] font-medium text-[#16A34A] flex items-center gap-2">
                    <FaArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform"/>
                    Continue Shopping            
                </Link>

                <button onClick={()=>clearProduct()} className="flex items-center gap-2 text-[14px] font-medium text-gray-400 hover:text-red-500 transition-colors">
                    <FaTrash size={12} /> Clear all items
                </button>
            </div>
        </div>

        <aside className="w-full xl:w-120 sticky top-28">
            <div className="bg-white rounded-[16px] border border-gray-100 shadow-sm overflow-hidden pb-6">

                <div className="bg-[#0AAD0A] p-6 text-white">
                    <h3 className="text-[20px] font-bold flex items-center gap-2">
                        <FaLock size={16}/> Order Summary
                    </h3>
                    <p className="text-[13px] opacity-80 mt-1 font-medium">
                        {data.products.length} items in your cart
                    </p>
                </div>

                <div className="p-8 space-y-6 pb-4">
                    <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[#0AAD0A]">
                            <FaTruck size={18}/>
                        </div>
                        <div>
                            <p className="text-[13px] font-bold text-[#16A34A]">Free Shipping!</p>
                            <p className="text-[11px] text-gray-500">You qualify for free delivery</p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between text-[14px] text-gray-500 font-medium">
                            <span>Subtotal</span>
                            <span className="text-[#111827] font-bold">{data.totalCartPrice} EGP</span>
                        </div>
                        <div className="flex justify-between text-[14px] text-gray-500 font-medium">
                            <span>Shipping</span>
                            <span className="text-[#16A34A] font-bold">FREE</span>
                        </div>
                    </div>

                    <div className="h-px bg-gray-100"></div>

                    <div className="flex justify-between items-center pb-2">
                        <span className="text-[18px] font-bold text-[#111827]">Total</span>
                        <span className="text-[24px] font-black text-[#111827]">
                            {data.totalCartPrice} EGP
                        </span>
                    </div>

                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-center gap-2 bg-white text-[#4A5565] py-3.5 rounded-xl font-bold text-[14px] border border-gray-200 hover:bg-gray-50 transition-all">
                            <CiShoppingTag size={18}/> Apply Promo Code
                        </button>
                        <Link href={`/cheackout`}>
                            <button className="w-full flex items-center justify-center gap-2 bg-[#0AAD0A] text-white py-4 rounded-xl font-bold text-[16px] hover:bg-[#089608] transition-all shadow-lg shadow-green-100/50">
                            <FaLock size={14}/> Secure Checkout
                            </button>
                        </Link>
                    </div>

                    <div className="flex justify-center gap-6 pt-4 border-t border-gray-50">
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase">
                            <FaShieldAlt size={12} className='text-[#16A34A]'/> Secure Payment
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 uppercase">
                            <FaTruck size={12} className="text-[#2B7FFF]"/> Fast Delivery
                        </div>
                    </div>
                </div>

                <div className="px-8 mt-2">
                    <Link href="/" className="group flex items-center justify-center gap-2 w-full py-3 border border-transparent hover:border-[#16A34A] rounded-xl transition-all">
                        <FaArrowLeft size={14} className="text-[#16A34A] group-hover:-translate-x-1 transition-transform" />
                        <span className="text-[14px] font-medium text-[#16A34A]">
                            Continue Shopping
                        </span>
                    </Link>
                </div>
            </div>
        </aside>
    </div>
)
}