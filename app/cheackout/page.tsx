"use client"
import React, { useEffect, useState } from 'react';
import { getLoggedUserCart } from '../AddButton.tsx/cart.actions';
import { getUserAddresses } from './checkout.actions';
import { cartData } from '../cart/cart.types';
import CheckoutForm from './_components/CheckoutForm';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [cart, setCart] = useState<cartData | null>(null);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [cartRes, addrsRes] = await Promise.all([
          getLoggedUserCart(),
          getUserAddresses()
        ]);

        if (cartRes.status === "success") {
          setCart(cartRes.data);
        }
        if (addrsRes?.status === "success") {
          setAddresses(addrsRes.data);
        }
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-green-600" />
      </div>
    );
  }

  if (!cart || cart.products.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
        <h2 className="text-2xl font-bold text-gray-800">Your cart is empty</h2>
        <Link href="/shop" className="text-green-600 hover:underline">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-[#fcfcfc] py-4 md:py-10 min-h-screen">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="text-sm text-gray-500 mb-4 flex items-center gap-2 mt-2">
          <Link href="/" className="hover:text-green-600 transition">Home</Link>
          <span className="text-gray-400">/</span>
          <Link href="/cart" className="hover:text-green-600 transition">Cart</Link>
          <span className="text-gray-400">/</span>
          <span className="text-gray-900 font-medium">Checkout</span>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
               <span className="text-green-600">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
               </span>
               Complete Your Order
            </h1>
            <p className="text-gray-500 mt-1">Review your items and complete your purchase</p>
          </div>
          <Link href="/cart" className="text-green-600 font-medium flex items-center hover:text-green-700 transition">
            <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Cart
          </Link>
        </div>

        <div>
          <CheckoutForm cart={cart} addresses={addresses} />
        </div>
      </div>
    </main>
  );
}
