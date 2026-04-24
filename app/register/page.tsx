"use client";
import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as zod from 'zod';
import { Button, Input } from '@base-ui/react';
import { Field, FieldLabel } from "@/components/ui/field";
import { useRouter } from 'next/navigation';
import { toast } from "sonner";
import { registerUserAction } from "./actions";


import { FaRegStar, FaFacebook } from "react-icons/fa";
import { CiDeliveryTruck } from "react-icons/ci";
import { MdOutlineSecurity } from "react-icons/md";
import { IoStar } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { AiOutlineLoading3Quarters } from "react-icons/ai";


const mySchema = zod.object({
  name: zod.string().min(3, "Name is required"),
  email: zod.string().email("Invalid email address"),
  password: zod.string().min(6, "Password is too short"),
  rePassword: zod.string(),
  phone: zod.string().regex(/^01[0125][0-9]{8}$/, "Invalid phone number"),
}).refine((data) => data.password === data.rePassword, {
  message: "Passwords don't match",
  path: ["rePassword"],
});

type RegisterSchemaType = zod.infer<typeof mySchema>;

export default function Register() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const { control, handleSubmit, reset } = useForm<RegisterSchemaType>({
    resolver: zodResolver(mySchema),
    defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "" }
  });

  async function mySubmit(data: RegisterSchemaType) {
    console.log(data)
    setIsLoading(true);
    try {
      const result = await registerUserAction(data);

      if (result.success) {
        toast.success("You Registered Successfully", { duration: 3000, position: "top-right" });
        reset(); 
        setTimeout(() => {
          router.push("/login");
        }, 1000);
      } else {
        toast.error(result.message, { duration: 3000, position: "top-right" });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  const inputClasses = "w-full h-[38px] px-3 rounded-md border border-gray-200 focus:border-[#0aad0a] focus:ring-1 focus:ring-[#0aad0a] outline-none text-[13px] placeholder:text-gray-300 transition-all shadow-sm";

  return (
    <section className="min-h-screen flex items-center justify-center bg-white p-4 font-exo">
      <div className="max-w-275 w-full flex flex-col md:flex-row gap-16 items-start border border-gray-100 rounded-xl p-4 md:p-10">
        
        <div className="w-full md:w-[45%] space-y-8">
          <div>
            <h2 className="text-[32px] font-bold text-gray-900 mb-2">
              Welcome to <span className="text-[#0aad0a]">FreshCart</span>
            </h2>
            <p className="text-[#6c757d] text-[15px] leading-relaxed">
              Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
            </p>
          </div>
          
          <div className="space-y-7">
            {[
              { title: "Premium Quality", desc: "Premium quality products sourced from trusted suppliers.", icon: <FaRegStar className="text-[#0aad0a] text-xl" /> },
              { title: "Fast Delivery", desc: "Same-day delivery available in most areas.", icon: <CiDeliveryTruck className="text-[#0aad0a] text-xl" /> },
              { title: "Secure Shopping", desc: "Your data and payments are completely secure.", icon: <MdOutlineSecurity className="text-[#0aad0a] text-xl" /> }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-4 items-center">
                <div className="w-12 h-12 flex items-center justify-center bg-[#f0fdf4] shrink-0 rounded-full">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-[15px]">{item.title}</h4>
                  <p className="text-[13px] text-gray-500 leading-snug">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-gray-100">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 overflow-hidden shrink-0">
                <img src="/avatar.webp" className="w-full h-full object-cover" alt="Sarah Johnson" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-gray-900 leading-none mb-1">Sarah Johnson</p>
                <div className="flex text-yellow-400 text-[10px] gap-0.5">
                  <IoStar /><IoStar /><IoStar /><IoStar /><IoStar />
                </div>
              </div>
            </div>
            <p className="text-[16px] text-[#4A5565] italic leading-relaxed">
              "FreshCart has transformed my shopping experience. The quality is outstanding!"
            </p>
          </div>
        </div>

        <div className="w-full md:w-[55%] bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
          <div className="mb-8 flex flex-col items-center w-full">
            <h1 className="text-[30px] leading-9 font-semibold text-center text-gray-900 mb-1">
              Create Your Account
            </h1>
            <p className="w-70.75 text-[14px] text-gray-400 text-center">
              Start your fresh journey with us today
            </p>
          </div>

          <div className="flex gap-3 mb-6">
            <button type="button" className="flex-1 flex items-center justify-center gap-2 border border-gray-200 py-2 rounded-lg text-[13px] font-semibold hover:bg-gray-50 transition-all">
              <FcGoogle size={18} /> Google
            </button>
            <button type="button" className="flex-1 flex items-center justify-center gap-2 border border-gray-200 py-2 rounded-lg text-[13px] font-semibold hover:bg-gray-50 transition-all">
              <FaFacebook size={18} className="text-[#1877F2]" /> Facebook
            </button>
          </div>

          <div className="relative flex items-center mb-6">
            <div className="grow border-t border-gray-100"></div>
            <span className="mx-3 text-[10px] text-gray-300 font-bold uppercase tracking-widest">or</span>
            <div className="grow border-t border-gray-100"></div>
          </div>

          <form onSubmit={handleSubmit(mySubmit)} className="space-y-4">
            <Controller name="name" control={control} render={({ field }) => (
              <Field className="space-y-1">
                <FieldLabel className="text-[11px] font-bold text-gray-700 uppercase">Name*</FieldLabel>
                <Input {...field} className={inputClasses} placeholder="Ali" />
              </Field>
            )} />

            <Controller name="email" control={control} render={({ field }) => (
              <Field className="space-y-1">
                <FieldLabel className="text-[11px] font-bold text-gray-700 uppercase">Email*</FieldLabel>
                <Input {...field} type="email" className={inputClasses} placeholder="ali@example.com" />
              </Field>
            )} />

            <Controller name="password" control={control} render={({ field }) => (
              <Field className="space-y-1">
                <FieldLabel className="text-[11px] font-bold text-gray-700 uppercase">Password*</FieldLabel>
                <Input {...field} type="password" className={inputClasses} placeholder="create a strong password" />
              </Field>
            )} />

            <Controller name="rePassword" control={control} render={({ field }) => (
              <Field className="space-y-1">
                <FieldLabel className="text-[11px] font-bold text-gray-700 uppercase">Confirm Password*</FieldLabel>
                <Input {...field} type="password" className={inputClasses} placeholder="confirm your password" />
              </Field>
            )} />

            <Controller name="phone" control={control} render={({ field }) => (
              <Field className="space-y-1">
                <FieldLabel className="text-[11px] font-bold text-gray-700 uppercase">Phone Number*</FieldLabel>
                <Input {...field} className={inputClasses} placeholder="+1 234 567 8900" />
              </Field>
            )} />

            <div className="flex items-center gap-2 pt-2">
              <input type="checkbox" id="terms" className="accent-[#0aad0a] size-3.5 cursor-pointer" />
              <label htmlFor="terms" className="text-[11px] text-gray-500">
                I agree to the <span className="text-[#0aad0a] font-bold">Terms of Service</span> and <span className="text-[#0aad0a] font-bold">Privacy Policy</span>*
              </label>
            </div>

            <Button disabled={isLoading} type='submit' className="w-full bg-[#0aad0a] hover:bg-[#099609] text-white h-11.25 rounded-lg font-bold text-[14px] transition-all flex items-center justify-center gap-2 mt-4 shadow-sm">
              {isLoading ? <AiOutlineLoading3Quarters className="animate-spin" /> : "Create My Account"}
            </Button>

            <p className="text-center text-[12px] text-gray-500 mt-6">
              Already have an account? <span onClick={() => router.push('/login')} className="text-[#0aad0a] font-bold cursor-pointer hover:underline">Sign In</span>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}