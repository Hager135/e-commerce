import React from 'react';
import Link from 'next/link';
import { getUserOrders } from './orders.actions';
import OrderCard from './_components/OrderCard';

export const metadata = {
  title: 'My Orders - FreshCart',
};

export default async function AllOrdersPage() {
  const ordersResponse = await getUserOrders();
  
  let orders = [];
  if (Array.isArray(ordersResponse)) {
    orders = ordersResponse;
  } else if (ordersResponse && Array.isArray(ordersResponse.data)) {
    orders = ordersResponse.data;
  }

  if (orders.length > 0) {
    orders.sort((a: any, b: any) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  return (
    <main className="bg-[#fcfcfc] py-4 md:py-10 min-h-screen">
      <div className="container mx-auto px-5">
        
        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-6 flex items-center gap-2 mt-2">
          <Link href="/" className="hover:text-green-600 transition">Home</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">My Orders</span>
        </div>

        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
             <div className="bg-[#00b207] p-2.5 rounded-xl text-white">
               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a3 3 0 00-6 0v4M5 9h14v10a2 2 0 01-2 2H7a2 2 0 01-2-2V9z" />
               </svg>
             </div>
             <div>
               <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">My Orders</h1>
               <p className="text-gray-500 text-sm mt-0.5">Track and manage your orders</p>
             </div>
          </div>
          <Link href="/shop" className="text-[#00b207] font-medium flex items-center gap-2 hover:text-[#009e06] transition bg-green-50 px-4 py-2 rounded-lg">
             <span className="w-1.5 h-1.5 rounded-full bg-[#00b207]"></span>
             Continue Shopping
          </Link>
        </div>

        {orders && orders.length > 0 ? (
          <div>
            {orders.map((order: any) => (
              <OrderCard key={order.id || order._id} order={order} />
            ))}
          </div>
        ) : (
          <div className="min-h-[50vh] flex flex-col items-center justify-center bg-white border border-gray-100 rounded-3xl p-10 text-center shadow-sm">
             <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a3 3 0 00-6 0v4M5 9h14v10a2 2 0 01-2 2H7a2 2 0 01-2-2V9z" />
                </svg>
             </div>
             <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders found</h2>
             <p className="text-gray-500 mb-8 max-w-sm">It looks like you haven&apos;t placed any orders yet. Start shopping to see your orders here.</p>
             <Link href="/shop" className="bg-[#00b207] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-green-600 transition shadow-lg shadow-green-600/20">
               Start Shopping
             </Link>
          </div>
        )}

      </div>
    </main>
  );
}
