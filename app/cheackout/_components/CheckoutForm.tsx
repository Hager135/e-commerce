"use client"
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { payCashOrder, payOnlineSession } from '../checkout.actions';
import { useRouter } from 'next/navigation';
import { cartData } from '../../cart/cart.types';

const checkoutSchema = z.object({
  city: z.string().min(2, 'City is required'),
  details: z.string().min(5, 'Street address must be at least 5 characters'),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, 'Must be a valid Egyptian phone number'),
  paymentMethod: z.enum(['cash', 'visa']),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

interface CheckoutFormProps {
  cart: cartData;
}

export default function CheckoutForm({ cart, addresses = [] }: { cart: cartData, addresses?: any[] }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(addresses && addresses.length > 0 ? addresses[0]._id : "new");

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      city: addresses && addresses.length > 0 ? addresses[0].city : '',
      details: addresses && addresses.length > 0 ? addresses[0].details : '',
      phone: addresses && addresses.length > 0 ? addresses[0].phone : '',
      paymentMethod: 'cash',
    },
  });

  const selectedPaymentMethod = watch('paymentMethod');
  const itemText = cart.products.length === 1 ? 'item' : 'items';

  const onSubmit = async (data: CheckoutFormValues) => {
    setIsSubmitting(true);
    try {
      const shippingAddress = {
        city: data.city,
        details: data.details,
        phone: data.phone,
      };

      if (data.paymentMethod === 'cash') {
        const res = await payCashOrder(cart._id, shippingAddress);
        if (res.status === 'success') {
          toast.success('Order placed successfully!', { position: "top-center" });
          router.replace('/allorders');
        } else {
          toast.error(res.message || 'Failed to place order');
        }
      } else if (data.paymentMethod === 'visa') {
        const currentUrl = window.location.origin + '/allorders';
        const res = await payOnlineSession(cart._id, shippingAddress, currentUrl);
        if (res.status === 'success' && res.session?.url) {
          toast.success('Redirecting to payment...', { position: "top-center" });
          window.location.href = res.session.url;
        } else {
          toast.error(res.message || 'Failed to initialize payment session');
        }
      }
    } catch (error: any) {
      toast.error(error?.message || 'An error occurred during checkout.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col lg:flex-row gap-8 w-full">
      
      {/* LEFT COLUMN: Form Elements */}
      <div className="w-full lg:w-2/3 space-y-8">
        
        {/* Shipping Address Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-[#00b207] p-4 text-white">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Shipping Address
            </h2>
            <p className="text-green-50 text-sm mt-1">Where should we deliver your order?</p>
          </div>

          <div className="p-4 md:p-6 space-y-6">
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                Saved Addresses
              </h3>
              <div className="text-xs text-gray-500 -mt-2">Select a saved address or enter a new one below</div>

              {/* Saved Addresses List */}
              {addresses && addresses.length > 0 && addresses.map((addr) => (
                <div 
                  key={addr._id}
                  onClick={() => {
                    setSelectedAddressId(addr._id);
                    setValue('city', addr.city, { shouldValidate: true });
                    setValue('phone', addr.phone, { shouldValidate: true });
                    setValue('details', addr.details, { shouldValidate: true });
                  }}
                  className={`border rounded-lg p-4 flex items-start gap-4 my-4 cursor-pointer transition ${selectedAddressId === addr._id ? 'border-[#00b207] bg-[#f0fdf4]' : 'border-gray-200 bg-white hover:border-[#00b207]/50'}`}
                >
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className="flex-1 text-right" dir="rtl">
                    <h4 className="text-[13px] font-bold text-gray-900 border-gray-100 pb-1 mb-1">{addr.name}</h4>
                    <p className="text-[12px] text-gray-600 mb-2">{addr.details}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1.5 direction-ltr" dir="ltr">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                        {addr.phone}
                      </span>
                      <span className="flex items-center gap-1.5 direction-ltr" dir="ltr">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
                        {addr.city}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              <div 
                onClick={() => {
                  setSelectedAddressId('new');
                  setValue('city', '');
                  setValue('phone', '');
                  setValue('details', '');
                }}
                className={`border border-dashed rounded-lg p-4 flex items-center gap-3 cursor-pointer mb-2 transition ${selectedAddressId === 'new' ? 'border-[#00b207] bg-green-50/50' : 'border-gray-300 bg-gray-50'}`}
              >
                <div className="w-6 h-6 bg-[#00b207] rounded-sm flex items-center justify-center flex-shrink-0">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-medium text-gray-800 tracking-wide">Use a different address</h4>
                  <p className="text-xs text-gray-500 mt-0.5">Enter a new shipping address manually</p>
                </div>
              </div>
            </div>

            <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-3 flex items-start gap-3">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5 rounded-full bg-blue-100 flex items-center justify-center">
                 <span className="text-blue-500 font-bold text-xs">i</span>
              </div>
              <div>
                <p className="font-medium text-blue-800 text-sm">Delivery Information</p>
                <p className="text-blue-600 mt-0.5 text-xs">Please ensure your address is accurate for smooth delivery</p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="e.g. Cairo, Alexandria, Giza"
                    {...register('city')}
                    className={`pl-10 w-full p-2.5 border rounded-lg focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition ${errors.city ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {errors.city && <p className="text-xs text-red-500 mt-1">{errors.city.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                  <input
                    type="text"
                    placeholder="Street name, building number, floor, apartment..."
                    {...register('details')}
                    className={`pl-10 w-full p-2.5 border rounded-lg focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition ${errors.details ? 'border-red-500' : 'border-gray-200'}`}
                  />
                </div>
                {errors.details && <p className="text-xs text-red-500 mt-1">{errors.details.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <input
                    type="tel"
                    placeholder="01xxxxxxxxx"
                    {...register('phone')}
                    className={`pl-10 pr-32 w-full p-2.5 border rounded-lg focus:outline-none focus:border-[#00b207] focus:ring-1 focus:ring-[#00b207] transition ${errors.phone ? 'border-red-500' : 'border-gray-200'}`}
                  />
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                    <span className="text-[11px] text-gray-400">Egyptian numbers only</span>
                  </div>
                </div>
                {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="bg-[#00b207] p-4 text-white">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              Payment Method
            </h2>
            <p className="text-green-50 text-sm mt-1">Choose how you&apos;d like to pay</p>
          </div>

          <div className="p-4 md:p-6 space-y-4">
            <div 
              onClick={() => setValue('paymentMethod', 'cash')}
              className={`cursor-pointer border rounded-lg p-4 flex items-center justify-between transition-all ${
                selectedPaymentMethod === 'cash' 
                  ? 'border-[#00b207] bg-green-50 ring-1 ring-[#00b207]' 
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${selectedPaymentMethod === 'cash' ? 'bg-[#00b207] text-white' : 'bg-gray-100 text-gray-500'}`}>
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className={`text-sm font-semibold tracking-wide ${selectedPaymentMethod === 'cash' ? 'text-[#00b207]' : 'text-gray-800'}`}>Cash on Delivery</h4>
                  <p className={`text-xs mt-0.5 ${selectedPaymentMethod === 'cash' ? 'text-green-600' : 'text-gray-500'}`}>Pay when your order arrives at your doorstep</p>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPaymentMethod === 'cash' ? 'border-[#00b207] bg-[#00b207]' : 'border-gray-300 bg-white'}`}>
                {selectedPaymentMethod === 'cash' && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>}
              </div>
            </div>

            <div 
              onClick={() => setValue('paymentMethod', 'visa')}
              className={`cursor-pointer border rounded-lg p-4 flex items-center justify-between transition-all ${
                selectedPaymentMethod === 'visa' 
                  ? 'border-[#00b207] bg-green-50 ring-1 ring-[#00b207]' 
                  : 'border-gray-200 hover:border-gray-300 bg-white'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${selectedPaymentMethod === 'visa' ? 'bg-white text-blue-600 border border-gray-100 shadow-sm' : 'bg-gray-100 text-gray-500'}`}>
                  {/* Credit Card Icon */}
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className={`text-sm font-semibold tracking-wide ${selectedPaymentMethod === 'visa' ? 'text-[#00b207]' : 'text-gray-800'}`}>Pay Online</h4>
                  <p className={`text-xs mt-0.5 ${selectedPaymentMethod === 'visa' ? 'text-green-600' : 'text-gray-500'}`}>Secure payment with Credit/Debit Card via Stripe</p>
                  <div className="flex gap-2 mt-1.5 opacity-90">
                    <div className="bg-[#1A1F71] text-white text-[9px] font-bold px-1.5 py-0.5 rounded italic">VISA</div>
                    <div className="bg-[#EB001B] text-white text-[9px] font-bold px-1.5 py-0.5 rounded flex items-center">
                       <div className="bg-[#F79E1B] w-2 h-2 rounded-full absolute ml-1 opacity-80 mix-blend-multiply"></div>
                       MC
                    </div>
                  </div>
                </div>
              </div>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedPaymentMethod === 'visa' ? 'border-[#00b207] bg-[#00b207]' : 'border-gray-300 bg-white'}`}>
                {selectedPaymentMethod === 'visa' && <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>}
              </div>
            </div>

            <div className="bg-green-50/50 border border-green-100 rounded-lg p-3 flex items-start gap-3 mt-4">
              <div className="w-5 h-5 flex-shrink-0 mt-0.5 rounded-full bg-green-100 flex items-center justify-center">
                 <svg className="w-3 h-3 text-[#00b207]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                 </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-green-800 tracking-wide">Secure & Encrypted</p>
                <p className="text-green-600 mt-0.5 text-xs">Your payment info is protected with 256-bit SSL encryption</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Order Summary */}
      <div className="w-full lg:w-1/3">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-4">
          <div className="bg-[#00b207] p-4 text-white">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a3 3 0 00-6 0v4M5 9h14v10a2 2 0 01-2 2H7a2 2 0 01-2-2V9z" />
              </svg>
              Order Summary
            </h2>
            <p className="text-green-50 text-sm mt-1">{cart.products.length} {itemText}</p>
          </div>

          <div className="p-4 md:p-6 border-b border-gray-100">
            <div className="max-h-[300px] overflow-y-auto pr-2 space-y-4 custom-scrollbar">
              {cart.products.map((item) => (
                <div key={item._id} className="flex gap-4 items-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-md overflow-hidden relative flex-shrink-0 border border-gray-100 flex items-center justify-center">
                    <img 
                      src={item.product.imageCover} 
                      alt={item.product.title} 
                      className="max-w-full max-h-full object-contain p-1 mix-blend-multiply" 
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-gray-800 truncate" title={item.product.title}>
                      {item.product.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {item.count} x {item.price} EGP
                    </p>
                  </div>
                  <div className="text-sm font-bold text-gray-900 whitespace-nowrap">
                    {item.count * item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 md:p-6 space-y-4 bg-gray-50/30">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-semibold text-gray-900">{cart.totalCartPrice} EGP</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="flex items-center gap-1 text-gray-600">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                </svg>
                Shipping
              </span>
              <span className="font-bold text-[#00b207] uppercase tracking-wide">Free</span>
            </div>
            
            <div className="pt-4 border-t border-gray-200">
              <div className="flex justify-between items-end">
                <span className="text-lg font-bold text-gray-900">Total</span>
                <span className="text-2xl font-black text-[#00b207]">
                  {cart.totalCartPrice} <span className="text-sm font-bold ml-1">EGP</span>
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#00b207] hover:bg-green-600 text-white font-medium py-3.5 px-4 rounded-lg flex items-center justify-center gap-2 transition disabled:opacity-70 disabled:cursor-not-allowed shadow-md shadow-green-600/20 mt-4"
            >
              {isSubmitting ? (
                <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : selectedPaymentMethod === 'cash' ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )}
              <span className="tracking-wide">
                {isSubmitting ? 'Processing...' : (selectedPaymentMethod === 'cash' ? 'Place Order' : 'Proceed to Payment')}
              </span>
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-6 py-4 px-2 border-t border-gray-100 bg-white">
            <div className="flex flex-col items-center gap-1.5 text-gray-500">
              <svg className="w-6 h-6 text-[#00b207]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-[10px] uppercase font-bold tracking-wider">Secure</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-gray-500">
              <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
              </svg>
              <span className="text-[10px] uppercase font-bold tracking-wider">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1.5 text-gray-500">
              <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="text-[10px] uppercase font-bold tracking-wider">Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
