import React from 'react'
import {Category} from '../../products/page'
import Link from "next/link"
import { FaArrowRight } from "react-icons/fa";


export async function getAllCategory():Promise<Category[]|undefined>{
        try{
            const res= await fetch(`https://ecommerce.routemisr.com/api/v1/categories`)
            const data = await res.json();
            // console.log(data.data)
            return data.data
        }
        catch(err){
            return undefined
        }
    }
export default  async function HomeCategory() {
    const AllCategoy=await getAllCategory()

    return (
      <section className="py-10 bg-white">
        <div className="mx-auto px-4 max-w-376">
        
          <div className="mb-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-8 bg-[#009966] rounded-full"></div> 
              <h2 className="text-2xl font-bold text-[#063a30] tracking-tight">
                Shop By <span className="text-[#009966]">Category</span>
              </h2>
            </div>
            <Link href="/" className="text-[#009966] font-semibold flex items-center gap-2 group transition-all duration-300 hover:text-[#063a30]">
              <span>View All Categories</span>
              <FaArrowRight className="text-sm transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-8 justify-items-center">
          
            {AllCategoy?.map((category) => (
              <Link 
                key={category._id} 
                href={`/categoires/${category._id}?view=folders`}
              >
              
              <div 
                className="flex flex-col items-center bg-white border border-gray-100 rounded-[8px] transition-all hover:shadow-md hover:border-[#009966] cursor-pointer group w-[237.33px] h-37 p-4 gap-3"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden bg-[#F8F9FA] shrink-0 border border-gray-50 flex items-center justify-center">
                  <img 
                    src={category.image} 
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              
                <h3 className="w-[205.33px] h-6 text-[14px] font-semibold text-[#21313C] text-center leading-6 truncate group-hover:text-[#009966] transition-colors">
                  {category.name}
                </h3>
              </div>
              </Link>
            ))}

          </div>
        </div>
      </section>
    );
}
