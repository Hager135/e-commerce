import React from 'react'
import Link from 'next/link'
import Products from '../products/page'
import { LuPackageSearch } from "react-icons/lu";

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-white">
      
      <section className="w-full h-56 flex items-center justify-center  bg-[linear-gradient(135deg,#16A34A_0%,#22C55E_50%,#4ADE80_100%)] opacity-100 overflow-hidden">

        <div className="w-full max-w-384 h-56 py-14 px-4 flex flex-col gap-6">
          
          <div className="flex w-376 items-center gap-2 opacity-100 h-5">
            <Link href="/" className="w-[39px] h-[20px] gap-1 text-white/80 hover:text-white transition-colors text-[14px] font-medium">
              Home
            </Link>
            <span className='text-white/80 hover:text-white text-[14px]'>/</span>
            <span className="text-white text-[14px] font-medium">All Products</span>
          </div>

          <div className="flex items-center gap-5 h-17 opacity-100">
            
            <div className="w-16 h-16 rounded-[16px] bg-[#FFFFFF33] backdrop-blur-sm flex items-center justify-center text-white border border-white/10">
              <LuPackageSearch size={32} />
            </div>

            <div className="flex flex-col gap-1 w-74.5 h-17">
              <h1 className="text-white text-[36px] font-bold leading-10 tracking-[-0.9px] align-middle">
                All Products
              </h1>
              <p className="text-[#FFFFFFCC] text-[16px] font-medium leading-normal align-middle">
                Explore our complete product collection
              </p>
            </div>

          </div>
        </div>
        
      </section>

      <div className="w-full flex justify-center bg-white ">
        <div className="w-376 h-5 max-w-full px-4 my-6 flex items-center">
          <p className="text-[#6A7282] text-[14px] font-medium leading-5 align-middle tracking-normal">
            Showing 40 products
          </p>
        </div>
      </div>

      <section className="container mx-auto">
        <div>
          <Products showTitle={false} />
        </div>
      </section>

    </main>
  )
}
