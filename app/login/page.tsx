"use client";
import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { redirect, useRouter } from 'next/navigation';
import { toast } from "sonner";
import { loginUserAction } from "./loginAction";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook, FaTruck, FaClock, FaLock } from "react-icons/fa6"; 
import { MdOutlineSecurity } from "react-icons/md";
import { IoStar } from "react-icons/io5";
import { PiUsersThreeDuotone } from "react-icons/pi";
import { signIn } from 'next-auth/react';

const mySchema = zod.object({
  email: zod.string().email("Invalid email address"),
  password: zod.string().min(6, "Password is too short"),
});

type LoginSchemaType = zod.infer<typeof mySchema>;

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const { control, handleSubmit } = useForm<LoginSchemaType>({
    resolver: zodResolver(mySchema),
    defaultValues: { email: "", password: "" }
  });

  async function mySubmit(data: LoginSchemaType) {
    setIsLoading(true);
    const result = await loginUserAction(data);
    
    console.log("Response back in Client:", result);
    const response= await signIn("credentials",{...data , redirect:false , callbackUrl:"/"})
    console.log(response);

    if (response?.ok) {
      toast.success("Welcome Back!",{
        duration:3000,
        position: 'top-right',
      });
      router.push("/");
    } else {
      toast.error(response?.error ,{
        duration:3000,
        position: 'top-right',
      });
      setIsLoading(false);
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center bg-white p-4 font-exo">
      <div className="max-w-7xl w-full flex flex-col md:flex-row gap-16 items-center justify-center border border-gray-100 rounded-xl p-4 md:p-10">
    
        <div style={{ width: '616px', height: '588px', opacity: 1 }} className="hidden md:flex flex-col items-center justify-center text-center">
          <img 
            src="/logimg.png" 
            alt="FreshCart Basket" 
            style={{ 
              width: '616px', 
              height: '384px', 
              boxShadow: '0px 4px 6px -4px #0000001A, 0px 10px 15px -3px #0000001A',
              objectFit: 'contain' 
            }}
            className="rounded-[16px] mb-8"
          />

          <div className="flex flex-col gap-4">
            <h2 
              style={{ width: '580px', height: '72px', fontSize: '30px', fontWeight: 700, lineHeight: '36px' }} 
              className="text-[#1E2939] flex items-center justify-center font-sans italic"
            >
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>

            <p 
              style={{ width: '586px', height: '56px', fontSize: '18px', fontWeight: 500, lineHeight: '28px', color: '#4A5565' }} 
              className="text-center mx-auto flex items-center justify-center font-sans"
            >
              Join thousands of happy customers who trust FreshCart for their daily grocery needs.
            </p>

            <div className="flex items-center justify-center gap-6 text-[14px] text-[#0aad0a] font-semibold mt-4">
              <div className="flex items-center gap-2">
                <FaTruck /> <span className="text-[#6A7282]">Free Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <MdOutlineSecurity /> <span className="text-[#6A7282]">Secure Payment</span>
              </div>
              <div className="flex items-center gap-2">
                <FaClock /> <span className="text-[#6A7282]">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        <div 
          style={{ 
            width: '616px', 
            minHeight: '853px', 
            background: '#FFFFFF',
            boxShadow: '0px 8px 10px -6px #0000001A, 0px 20px 25px -5px #0000001A'
          }} 
          className="rounded-[16px] p-10 flex flex-col transition-all border border-gray-50"
        >
          <div className="flex flex-col items-center text-center mb-8 w-full">
            <h1 
              style={{ width: '138px', height: '36px', fontSize: '30px', fontWeight: 700 }} 
              className="flex items-center justify-center font-bold text-[#1E2939] mx-auto mb-2"
            >
              <span className="text-[#16A34A]">Fresh</span>Cart
            </h1>
            <h2 className="text-[24px] font-bold text-[#1E2939] mb-1">Welcome Back!</h2>
            <p className="text-[#64748B] text-[14px]">Sign in to continue your shopping</p>
          </div>

          <div className="space-y-3 mb-6">
            <button type="button" suppressHydrationWarning className="w-full flex items-center justify-center gap-3 border border-gray-200 h-12 rounded-lg text-[14px] font-semibold text-gray-600 hover:bg-gray-50">
              <FcGoogle size={20} /> Continue with Google
            </button>
            <button type="button" suppressHydrationWarning className="w-full flex items-center justify-center gap-3 border border-gray-200 h-12 rounded-lg text-[14px] font-semibold text-gray-600 hover:bg-gray-50">
              <FaFacebook size={20} className="text-[#1877F2]" /> Continue with Facebook
            </button>
          </div>

          <div className="relative flex items-center mb-6">
            <div className="grow border-t border-gray-100"></div>
            <span className="mx-3 text-[10px] text-gray-300 font-bold uppercase tracking-widest">or</span>
            <div className="grow border-t border-gray-100"></div>
          </div>

          <form onSubmit={handleSubmit(mySubmit)} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-[12px] font-bold text-gray-700">Email Address</label>
              <Controller name="email" control={control} render={({ field }) => (
                <input {...field} type="email" placeholder="Enter your email" className="w-full h-12 px-4 rounded-lg border border-gray-200 outline-none focus:border-[#0aad0a] transition-all" />
              )} />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[12px] font-bold text-gray-700">Password</label>
                <span onClick={() => router.push('/forget-password')} className="text-[11px] text-[#0aad0a] font-bold cursor-pointer hover:underline">Forgot Password?</span>
              </div>
              <Controller name="password" control={control} render={({ field }) => (
                <input {...field} type="password" placeholder="Enter your password" className="w-full h-12 px-4 rounded-lg border border-gray-200 outline-none focus:border-[#0aad0a] transition-all" />
              )} />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="keep" className="accent-[#0aad0a]" />
              <label htmlFor="keep" className="text-[12px] text-gray-500">Keep me logged in</label>
            </div>

            <button disabled={isLoading} type='submit' className="w-full bg-[#0aad0a] hover:bg-[#099609] text-white h-12 rounded-lg font-bold transition-all flex items-center justify-center gap-2">
              {isLoading ? <AiOutlineLoading3Quarters className="animate-spin" /> : "Sign In"}
            </button>
          </form>

          <div className="flex items-center justify-center mt-8 pt-4 border-t border-gray-50">
            <p className="text-[14px] font-medium text-gray-500">
              New to FreshCart? 
              <span onClick={() => router.push('/register')} className="text-[#0aad0a] font-bold cursor-pointer hover:underline ml-1">
                Create an account
              </span>
            </p>
          </div>

          <div className="mt-auto pt-10 border-t border-gray-100 flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-[13px] text-[#4A5565] font-semibold">
              <FaLock className="text-[#0aad0a]" /> <span>SSL Secured</span>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-[#4A5565] font-semibold">
              <PiUsersThreeDuotone className="text-[#0aad0a]" size={18} /> <span>50K+ Users</span>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-[#4A5565] font-semibold">
              <div className="flex text-[#FBBF24]"><IoStar /></div>
              <span>4.9 Rating</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}