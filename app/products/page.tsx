import React from 'react'
import ProductCard from '../_components/ProductCard/ProductCard';

export interface Product {
  sold: number;
  images: string[];
  subcategory: [[object]]; 
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  imageCover: string;
  category: Category;
  brand: Brand;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  id: string;
  availableColors?:string[];
  priceAfterDiscount?:number;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt:string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export default async function Products({ showTitle = true ,brandId }: { showTitle?: boolean ,brandId?:string }) {
    async function getAllProducts(): Promise<Product[] | undefined>{
        try {
            const res= await fetch(`https://ecommerce.routemisr.com/api/v1/products`,{
              cache:"force-cache"
            })
            const data = await res.json();
            // console.log(data.data);
            return data.data

        } catch (error) {
            return undefined
        }
    }
    const allProducts =await getAllProducts()
    // console.log(allProducts);
  return (
    <>
    <section className="py-5 bg-white mx-auto">
        <div className="container mx-auto px-4">
    
            {showTitle &&(<div className="mb-10 flex items-center gap-3">
                <div className="w-1.5 h-8 bg-[#009966] rounded-full"></div> 
                <h2 className="text-3xl font-bold text-[#063a30] tracking-tight">
                    Featured <span className="text-[#009966]">Products</span>
                </h2>
            </div>)}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {allProducts?.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
            </div>

        </div>
    </section>
    </>
  )
}
