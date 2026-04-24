import { getAllCategory } from "../../app/_components/HomeCategory/HomeCategory";
import {Category} from '../../app/products/page'
import Link from "next/link";
import React from "react";
import { FiArrowRight } from "react-icons/fi"; 
import { IoLayers } from "react-icons/io5";

export default async function CategoriesPage() {
  const allCategories = await getAllCategory();

  return (
  <main className="min-h-screen bg-white">
      <section className="w-full h-56 flex items-center justify-center  bg-[linear-gradient(135deg,#16A34A_0%,#22C55E_50%,#4ADE80_100%)] opacity-100 overflow-hidden">

        <div className="w-full max-w-384 h-56 py-14 px-4 flex flex-col gap-6">
          
          <div className="flex w-376 items-center gap-2 opacity-100 h-5">
            <Link href="/" className="w-[39px] h-[20px] gap-1 text-white/80 hover:text-white transition-colors text-[14px] font-medium">
              Home
            </Link>
            <span className='text-white/80 hover:text-white text-[14px]'>/</span>
            <span className="text-white text-[14px] font-medium">categories</span>
          </div>

          <div className="flex items-center gap-5 h-17 opacity-100">
            
            <div className="w-16 h-16 rounded-[16px] bg-[#FFFFFF33] backdrop-blur-sm flex items-center justify-center text-white border border-white/10">
              <IoLayers size={32} />
            </div>

            <div className="flex flex-col gap-1 w-74.5 h-17">
              <h1 className="text-white text-[36px] font-bold leading-10 tracking-[-0.9px] align-middle">
                All Categories
              </h1>
              <p className="text-[#FFFFFFCC] text-[16px] font-medium leading-normal align-middle">
                Browse our wide range of product categories
              </p>
            </div>

          </div>
        </div>
      </section>
      

      <section className=" mx-auto px-4 py-12">
        <div className="flex flex-wrap -m-3">
          {allCategories?.map((category: Category) => (
            <div key={category._id} className="w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 p-3">
              <Link 
                href={`/categoires/${category._id}?view=folders`} 
                className="group bg-white border border-gray-100 rounded-2xl p-4 transition-all duration-300 hover:shadow-xl hover:border-[#16A34A] flex flex-col items-center"
              >
                <div className="w-full h-45 relative mb-4 overflow-hidden rounded-xl bg-[#F8F9FA] flex items-center justify-center p-3">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="max-w-full max-h-full object-contain transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
          
                <div className="text-center w-full">
                  <h2 className="text-[#00173A] font-bold text-[15px] group-hover:text-[#16A34A] transition-colors line-clamp-1">
                    {category.name}
                  </h2>
            
                  <div className="h-0 opacity-0 group-hover:h-5 group-hover:opacity-100 transition-all duration-300 overflow-hidden mt-1">
                    <span className="text-[#16A34A] text-[12px] font-semibold flex items-center justify-center gap-1">
                      View Subcategories <FiArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
  </main>
  );
}
