import React from 'react';
import { FaApple, FaGooglePlay } from 'react-icons/fa';
import { HiOutlineMail } from 'react-icons/hi';
import { BsArrowRightShort } from 'react-icons/bs';
import { CiShoppingTag } from "react-icons/ci";
import { GiNewShoot } from "react-icons/gi";
import { FaTruck } from "react-icons/fa";

export default function NewsletterSection() {
    const features = [
        { text: 'Fresh Picks Weekly', icon: <GiNewShoot size={16} /> },
        { text: 'Free Delivery Codes', icon: <FaTruck size={14} /> },
        { text: 'Members-Only Deals', icon: <CiShoppingTag size={18} /> },
    ];
return (
    <section className="container mx-auto px-4 py-16 flex justify-center">
        <div 
        className="relative w-full max-w-368 min-h-[506.75px] rounded-[40px] flex flex-col lg:flex-row items-center overflow-hidden border border-white"
        style={{ 
        background: 'linear-gradient(135deg, #F0FDF4 0%, #FFFFFF 50%, #FFF1F2 100%)',
        boxShadow: '0px 25px 50px -12px rgba(0, 188, 125, 0.15)' 
        }}
        >
        
            <div className="w-full lg:w-200.5 flex flex-col justify-center px-8 md:px-16 lg:pl-24 gap-8 z-10">

                <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-[#00BC7D] rounded-2xl flex items-center justify-center text-white shadow-lg shadow-green-200">
                        <HiOutlineMail size={32} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[#00BC7D] font-bold tracking-widest text-sm uppercase">Newsletter</span>
                        <span className="text-gray-400 text-xs font-medium">50,000+ subscribers</span>
                    </div>
                </div>

                <div className="space-y-4">
                    <h2 className="text-4xl  font-extrabold text-[#101828] leading-tight">
                        Get the Freshest Updates <span className="text-[#00BC7D]">Delivered Free</span>
                    </h2>
                    <p className="text-gray-500 text-lg font-medium">
                        Weekly recipes, seasonal offers & exclusive member perks.
                    </p>
                </div>

                <div className="flex flex-wrap gap-3">
                    {features.map((item, idx) => (
                        <div 
                        key={idx} 
                        className="flex items-center gap-2 bg-white/80 border border-green-50 px-4 py-2 rounded-full shadow-sm text-sm font-semibold text-gray-700 hover:bg-white transition-colors"
                        >
                            <span className="w-7 h-7 bg-[#DCFCE7] text-[#00BC7D] rounded-full flex items-center justify-center">
                                {item.icon}
                            </span>
                            {item.text}
                        </div>
                    ))}
                </div>

                <div className="relative  w-full mt-2">
                    <input 
                        type="email" 
                        placeholder="you@example.com" 
                        className="w-full pl-6 pr-40 py-5 rounded-2xl border border-gray-100 focus:border-[#00BC7D] outline-none shadow-sm text-gray-600 bg-white/90 transition-all"
                    />
                    <button className="absolute right-2 top-2 bottom-2 bg-[#00BC7D] text-white px-8 rounded-xl font-bold flex items-center gap-1 hover:bg-[#009e69] transition-all group">
                        Subscribe <BsArrowRightShort size={24} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <p className="text-xs text-gray-500 font-medium">
                    ☀️ Unsubscribe anytime. No spam, ever.
                </p>
            </div>

            <div className="w-full lg:w-131 h-full flex items-center justify-center lg:pr-12 py-10">
                <div 
                    className="w-full max-w-122.75 min-h-[392.75px] rounded-[32px] p-10 text-white relative overflow-hidden flex flex-col justify-center"
                    style={{ background: 'linear-gradient(135deg, #1A1C1E 0%, #2D3135 100%)' }}
                    >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#00BC7D]/15 rounded-full blur-[100px]" />
                
                    <div className="relative z-10 space-y-8">
                        <div className="bg-[#00BC7D]/20 border border-[#00BC7D]/30 w-fit px-3 py-1 rounded-md text-[10px] font-black tracking-widest uppercase text-[#00BC7D]">
                            📱 Mobile App
                        </div>
                    
                        <div className="space-y-3">
                            <h3 className="text-3xl font-bold leading-tight tracking-tight text-white">Shop Faster on Our App</h3>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-75">
                                Get app-exclusive deals & 15% off your first order. 
                            </p>
                        </div>

                        <div className="flex flex-col gap-4">
                            <button className="flex items-center gap-4 bg-[#111315] hover:bg-[#1A1C1E] border border-gray-700/50 py-3.5 px-6 rounded-2xl transition-all shadow-xl">
                                <FaApple size={28} />
                                <div className="text-left">
                                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter leading-none">Download on</p>
                                    <p className="text-lg font-bold leading-tight">App Store</p>
                                </div>
                            </button>

                            <button className="flex items-center gap-4 bg-[#111315] hover:bg-[#1A1C1E] border border-gray-700/50 py-3.5 px-6 rounded-2xl transition-all shadow-xl">
                                <FaGooglePlay size={24} />
                                <div className="text-left">
                                    <p className="text-[10px] text-gray-500 uppercase font-bold tracking-tighter leading-none">Get it on</p>
                                    <p className="text-lg font-bold leading-tight">Google Play</p>
                                </div>
                            </button>
                        </div>

                        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                            <span className="text-yellow-400">★★★★★</span>
                            <span className="text-xs text-gray-500">4.9 • 100K+ downloads</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </section>
);
}