"use client";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Slider({ listOfImages }: { listOfImages: string[] }) {
  const slideContent = [
    {
      title: "fresh Products Delivered To Your Door ",
      description: "Get 20% Off your first order",
      buttonText1: "Shop Now",
      buttonText2: "View Deals"
    },
    {
      title: "Premium Quality Guaranteed ",
      description: "Fresh from farm to your table",
      buttonText1: "Shop Now",
      buttonText2: "Learn More"
    },
    {
      title: "Fast & Free Delivery",
      description: "same day delivery available",
      buttonText1: "Order Now",
      buttonText2: "Delivery Info"
    },
  ];

  return (
    <div className="relative group w-full h-50 md:h-100">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        pagination={{ 
        clickable: true,
        bulletClass: 'swiper-pagination-bullet !bg-white/30 !opacity-100', 
        bulletActiveClass: 'swiper-pagination-bullet-active !bg-green-600 !w-8 !rounded-full transition-all' 
        }}
        
        navigation={{
          nextEl: ".button-next-main",
          prevEl: ".button-prev-main",
        }}
        className="h-[400] rounded-2xl overflow-hidden shadow-sm"
      >
        {listOfImages.map((src, index) => (
            <SwiperSlide key={index}>
            <div className="relative w-full h-[400]">
                <img src={src} className="w-full h-full object-cover" alt="banner" />
      
                <div className="absolute inset-0 bg-green-600/70 p-12 text-white flex items-center">
        
                    <div className="max-w-xl flex flex-col gap-6 animate-fadeIn">
          
                        <h2 className="text-5xl font-bold leading-tight drop-shadow-lg capitalize">
                            {slideContent[index]?.title}
                        </h2>
          
                        <p className="text-xl opacity-90 drop-shadow">
                            {slideContent[index]?.description}
                        </p>
          
                        <div className="flex gap-4 mt-3">
                            <button className="bg-white text-green-700 font-bold py-3 px-10 rounded-full shadow-md hover:bg-white/90 transition-all transform hover:scale-105">
                                {slideContent[index]?.buttonText1}
                            </button>
                            <button className="bg-transparent border-2 border-white text-white font-semibold py-3 px-10 rounded-full hover:bg-white/10 transition-all transform hover:scale-105">
                                {slideContent[index]?.buttonText2}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            </SwiperSlide>
        ))}
      </Swiper>

      <div className="button-prev-main absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer 
        w-12 h-12 flex items-center justify-center bg-white/90 rounded-full 
        shadow-[0px_4px_6px_-4px_#0000001A,0px_10px_15px_-3px_#0000001A] 
        text-green-600 hover:bg-white transition-all transform hover:scale-110">
        <svg className="rotate-180" width="11" height="20" viewBox="0 0 11 20" fill="none">
          <path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/>
        </svg>
      </div>

      <div className="button-next-main absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer 
        w-12 h-12 flex items-center justify-center bg-white/90 rounded-full 
        shadow-[0px_4px_6px_-4px_#0000001A,0px_10px_15px_-3px_#0000001A] 
        text-green-600 hover:bg-white transition-all transform hover:scale-110">
        <svg width="11" height="20" viewBox="0 0 11 20" fill="none">
          <path d="M0.38296 20.0762C0.111788 19.805 0.111788 19.3654 0.38296 19.0942L9.19758 10.2796L0.38296 1.46497C0.111788 1.19379 0.111788 0.754138 0.38296 0.482966C0.654131 0.211794 1.09379 0.211794 1.36496 0.482966L10.4341 9.55214C10.8359 9.9539 10.8359 10.6053 10.4341 11.007L1.36496 20.0762C1.09379 20.3474 0.654131 20.3474 0.38296 20.0762Z" fill="currentColor"/>
        </svg>
      </div>
    </div>
  );
}