"use client"
import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

export default function OrderCard({ order }: { order: any }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const dateObj = new Date(order.createdAt);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  const isDelivered = order.isDelivered;
  const isPaid = order.isPaid;
  
  let statusText = "Processing";
  let statusColorClass = "bg-yellow-100 text-yellow-600";
  let statusIndicatorClass = "bg-yellow-500";
  
  if (isDelivered) {
    statusText = "Delivered";
    statusColorClass = "bg-green-100 text-[#00b207]";
    statusIndicatorClass = "bg-[#00b207]";
  } else if (!isPaid && order.paymentMethodType === 'cash') {
    statusText = "Awaiting Delivery";
    statusColorClass = "bg-blue-100 text-blue-600";
    statusIndicatorClass = "bg-blue-500";
  }

  const itemsCount = order.cartItems?.reduce((acc: number, item: any) => acc + item.count, 0) || 0;

  return (
    <div className="w-full bg-white border border-gray-100 rounded-[16px] shadow-sm mb-6 transition-all">
      <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
          
          <div className="flex -space-x-4">
             {order.cartItems?.slice(0, 3).map((item: any, idx: number) => (
                <div key={idx} className="w-12 h-12 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center shrink-0 z-10" style={{ zIndex: 10 - idx }}>
                  <img src={item.product?.imageCover} alt="Product" className="w-8 h-8 object-contain mix-blend-multiply" />
                </div>
             ))}
             {order.cartItems?.length > 3 && (
               <div className="w-12 h-12 bg-gray-50 rounded-lg border border-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 shrink-0 z-0">
                 +{order.cartItems.length - 3}
               </div>
             )}
          </div>

          <div>
             <div className="flex items-center gap-2 mb-1.5">
               <div className={`px-2 py-0.5 rounded flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider ${statusColorClass}`}>
                 <span className={`w-1.5 h-1.5 rounded-full ${statusIndicatorClass}`}></span>
                 {statusText}
               </div>
               <span className="text-gray-900 font-extrabold text-sm">#{order.id}</span>
             </div>
             <div className="flex items-center gap-2 text-xs text-gray-400 font-medium whitespace-nowrap">
               <span>{formattedDate}</span>
               <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
               <span>{itemsCount} {itemsCount === 1 ? 'Item' : 'Items'}</span>
             </div>
          </div>
        </div>


        <div className="flex items-center justify-between md:gap-8 w-full md:w-auto">
          <div className="text-right">
             <div className="text-lg font-black text-gray-900 leading-none">
               {order.totalOrderPrice} <span className="text-xs text-gray-500 uppercase">EGP</span>
             </div>
          </div>
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#f0fdf4] text-[#00b207] hover:bg-[#00b207] hover:text-white rounded-lg text-xs font-bold transition-colors border border-transparent hover:border-[#009e06] active:scale-95"
          >
            {isExpanded ? 'Hide' : 'Details'} 
            {isExpanded ? <FiChevronUp size={14}/> : <FiChevronDown size={14}/>}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-gray-100 px-4 py-6 md:px-6 md:py-8 bg-[#fafafa]/50 rounded-b-[16px] animate-in slide-in-from-top-2 fade-in duration-200">
          
          <div className="mb-6 flex items-center gap-2">
            <div className="bg-[#e2f3e2] p-1.5 rounded text-[#00b207]">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            </div>
            <h3 className="font-bold text-sm text-gray-800">Order Items</h3>
          </div>

          <div className="space-y-4 mb-8 bg-white border border-gray-100 rounded-xl p-2 md:p-4 shadow-sm">
            {order.cartItems?.map((item: any) => (
              <div key={item._id} className="flex gap-4 items-center p-2 border-b border-gray-50 last:border-0">
                <div className="w-16 h-16 bg-gray-50 rounded-lg shrink-0 flex items-center justify-center p-2">
                  <img src={item.product?.imageCover} alt={item.product?.title} className="max-w-full max-h-full object-contain mix-blend-multiply" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 text-sm">{item.product?.title}</h4>
                  <p className="text-gray-500 text-xs mt-1">{item.count} × {item.price} EGP</p>
                </div>
                <div className="font-bold text-gray-900 text-sm">
                  {item.price * item.count} <span className="text-[10px] text-gray-400">EGP</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            

            <div className="bg-white border border-gray-100 rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4 text-[#2b7fff]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                <h4 className="font-bold text-sm tracking-wide">Delivery Address</h4>
              </div>
              <p className="text-[13px] font-bold text-gray-800 mb-1">{order.shippingAddress?.city || 'No City'}</p>
              <p className="text-[12px] text-gray-500 mb-3">{order.shippingAddress?.details || 'No matching details provided'}</p>
              <p className="text-[12px] text-gray-400 font-medium flex items-center gap-1.5 direction-ltr">
                <span>📞</span> {order.shippingAddress?.phone || 'No phone'}
              </p>
            </div>


            <div className="bg-[#f0fdf4]/60 border border-[#dcfce7] rounded-xl p-5 shadow-sm flex flex-col">
              <div className="flex items-center gap-2 mb-4 text-[#00b207]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
                <h4 className="font-bold text-sm tracking-wide">Order Summary</h4>
              </div>
              <div className="space-y-2 mb-4 flex-1">
                 <div className="flex justify-between items-center text-[13px] text-gray-500 font-medium">
                   <span>Subtotal</span>
                   <span className="text-gray-900">{order.totalOrderPrice} EGP</span>
                 </div>
                 <div className="flex justify-between items-center text-[13px] text-gray-500 font-medium">
                   <span>Shipping</span>
                   <span className="text-gray-900">Free</span>
                 </div>
              </div>
              <div className="flex justify-between items-end border-t border-[#dcfce7] pt-3">
                 <span className="text-sm font-bold text-gray-900">Total</span>
                 <span className="text-lg font-black text-[#00b207]">{order.totalOrderPrice} <span className="text-xs">EGP</span></span>
              </div>
            </div>

          </div>
          
        </div>
      )}
    </div>
  );
}
