"use client"
import React from 'react'
import Link from 'next/link'
import { FaTrashAlt, FaMinus, FaPlus } from "react-icons/fa"
import { FaCheck } from "react-icons/fa";
import { FaSpinner } from "react-icons/fa";

export default function CartItem({ item , updateProduct , disabled ,updateLoading , currentId ,removeLoading ,removeProduct }: { item: any , updateProduct: any , disabled: boolean ,updateLoading:boolean , currentId:string|null ,removeLoading:boolean ,removeProduct:any}) {
return (
    <div className="w-full h-auto bg-white border border-[#F3F4F6] rounded-[16px] flex items-start overflow-hidden mb-6 shadow-sm">
    
        <div className="w-32 h-[163.625px] shrink-0 flex flex-col items-center justify-center gap-3 border-r border-[#F3F4F6] py-4">
            <div className="w-20 h-20 flex items-center justify-center">
                <img 
                    src={item.product.imageCover} 
                    alt={item.product.title} 
                    className="max-w-full max-h-full object-contain mix-blend-multiply" 
                />
        </div>

        <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F0FDF4] border border-[#DCFCE7] rounded-full shrink-0">
            <FaCheck size={8} className="text-[#16A34A]" />
            <span className="text-[10px] font-bold text-[#16A34A] uppercase tracking-wider leading-none">
                In Stock
            </span>
        </div>
        </div>

        <div className="flex-1 h-[163.625px] p-5 flex flex-col justify-between">
        
            <div className="flex flex-col gap-1">
                <Link href={`/productdetails/${item.product.id}`} className="block font-semibold text-[18px] leading-[29.25px] text-[#101828] hover:text-[#16A34A] transition-colors truncate">
                {item.product.title}
                </Link>

                <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center font-bold uppercase tracking-wider text-[#16A34A] text-[11px] px-2.5 py-1 rounded-full bg-linear-to-r from-[#F0FDF4] to-[#F3F4F6] border border-[#DCFCE7]">
                        {item.product.category?.name}
                    </span>

                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>

                    <span className="text-[12px] text-gray-400 font-medium uppercase">
                        SKU: {item.product.id?.slice(-6).toUpperCase()}
                    </span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                    <span className="text-[16px] font-bold text-[#16A34A]">{item.price} EGP</span>
                    <span className="text-[12px] text-gray-400 font-medium">per unit</span>
                </div>
            </div>

            <div className="flex items-center justify-between w-full pt-2">
            
                <div className="flex items-center bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg h-9 w-27.5 justify-between px-1">
                    <button disabled={disabled} onClick={()=>updateProduct(item.product.id,item.count-1)} className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black transition-colors active:scale-90  disabled:bg-gray-900 disabled:cursor-not-allowed  disabled:text-white">
                        <FaMinus size={9}/>
                    </button>

                    {updateLoading &&item.product.id===currentId ? <FaSpinner className=' animate-spin' /> :(<span className="text-[13px] font-bold text-[#111827]">{item.count}</span>)}

                    <button disabled={disabled} onClick={()=>updateProduct(item.product.id,item.count+1)} className="w-7 h-7 flex items-center justify-center text-gray-400 hover:text-black transition-colors active:scale-90 disabled:bg-gray-900 disabled:cursor-not-allowed disabled:text-white">
                        <FaPlus size={9}/>
                    </button>
                </div>

                <div className="flex items-center gap-5">
                    <div className="text-right flex flex-col items-end">
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter leading-none mb-1">
                            Total
                        </span>

                        <div className="text-[20px] font-black text-[#111827] leading-none flex items-baseline">
                            {(item.price * item.count).toLocaleString()} 
                            <span className="text-[11px] ml-1 text-gray-400 font-bold uppercase">
                                EGP
                            </span>
                        </div>
                    </div>

                    <button disabled={removeLoading} onClick={()=>removeProduct(item.product.id)} className="w-8 h-8 rounded-full bg-red-50 flex items-center justify-center text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm active:scale-90  disabled:bg-gray-900 disabled:cursor-not-allowed">
                        <FaTrashAlt size={12} />
                    </button>
                </div>
            </div>

        </div>
</div>
)
}
