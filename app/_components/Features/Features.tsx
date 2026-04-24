import React from 'react';
import { 
  FaTruck, FaUndo, FaLock, FaHeadset, 
} from 'react-icons/fa';

const features = [
  {
    icon: <FaTruck className="text-[#2B7FFF]" size={25} />,
    title: "Free Shipping",
    desc: "On orders over 500 EGP"
  },
  {
    icon: <FaLock className="text-[#00BC7D]" size={25} />,
    title: "Secure Payment",
    desc: "100% secure transactions"
  },
  {
    icon: < FaUndo  className="text-[#FF6900]" size={25} />,
    title: "Easy Returns",
    desc: "14-day return policy"
  },
  {
    icon: <FaHeadset className="text-[#AD46FF]" size={25} />,
    title: "24/7 Support",
    desc: "Dedicated support team"
  }
];


export default function Features() {
  return (
    <section className="w-full bg-white pt-8 pb-8 px-5 xl:px-10 flex justify-center items-center">
        
      <div className="w-full max-w-368 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {features.map((item, index) => (
          <div 
            key={index} 
            
            className="flex items-center gap-4 p-8 bg-[#F8F9FA] rounded-[12px] border border-gray-100 transition-all hover:shadow-sm"
            style={{ width: '100%', maxWidth: '356px', height: '80px' }}
          >
            <div className="shrink-0 bg-white p-2 rounded-full shadow-sm">
              {item.icon}
            </div>
            
            <div className="flex flex-col justify-center overflow-hidden">
              <h3 className="text-[14px] font-bold text-[#21313C] leading-tight truncate">
                {item.title}
              </h3>
              <p className="text-[12px] text-gray-500 truncate">
                {item.desc}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}