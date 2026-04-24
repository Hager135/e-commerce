import Image from "next/image";
import Products from "./products/page";
import Slider from "./_components/Slider/Slider";
import Fresh from "../public/images/Fresh.jpg";
import Fresh2 from "../public/images/fresh2.jpg";
import Fresh3 from "../public/images/fresh3.jpg";
import Features from "./_components/Features/Features";
import { lazy, Suspense } from "react";
import HomePromoBanners from '@/app/Home/HomePromoBanners'
import Newsletter from '@/app/Home/Newsletter'


const LazyHomeCategoryComponent= lazy(() => import("./_components/HomeCategory/HomeCategory"))

export default function Home() {
  return (
    <>
    <section className="w-full">
      <Slider listOfImages={[Fresh.src,Fresh2.src,Fresh3.src]}/>
      <Features />
    </section>

    <Suspense fallback={<div className="h-75 bg-red-800 text-white text-4xl font-bold flex justify-center items-center"></div>}>
      <LazyHomeCategoryComponent/>
    </Suspense>

    <HomePromoBanners/>

    <Products/>

    <Newsletter/>

    </>
    
  );
}
