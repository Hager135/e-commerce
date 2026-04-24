"use client"
import React from 'react'
import Link from 'next/link';
import { FaTruck } from "react-icons/fa";
import { GiPresent } from "react-icons/gi";
import { FaPhone } from "react-icons/fa6";
import { HiOutlineMail } from "react-icons/hi";
import { FaUser } from "react-icons/fa";
import { FaUserPlus } from "react-icons/fa";
import { signOut, useSession } from "next-auth/react";
import {  MdLogout } from "react-icons/md"; 

export default function FirstNav() {
  const {data:mySessionData , status} =useSession();
    function mySignOut (){
      signOut({redirect:true , callbackUrl:"/login"})
    }
  return (
    <>
    <div className="bg-[#ffff] py-2 hidden lg:block border-b border-gray-200/50 ">
        <div className="max-w-350 mx-auto px-4 flex justify-between items-center text-[14px] text-gray-500">
          <div className="flex gap-4">
            <span className='flex gap-2 items-center'><FaTruck className='text-[#0aad0a]' /> Free Shipping on Orders 500 EGP</span>
            <span className='flex gap-2 items-center'><GiPresent  className='text-[#0aad0a]' /> New Arrivals Daily</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1 font-medium hover:text-[#0aad0a]"><FaPhone /> +1 (800) 123-4567</span>
            <span className="flex items-center gap-1 font-medium hover:text-[#0aad0a]"><HiOutlineMail />support@freshcart.com</span>
            <span className="text-gray-300">|</span>
            {status ==="unauthenticated"?
            (<>
            <Link href="/login" className="hover:text-[#0aad0a] flex gap-2 items-center"> <FaUser /> Sign In</Link>
            <Link href="/register" className="hover:text-[#0aad0a] flex gap-2 items-center"><FaUserPlus />Sign Up</Link>
            </>
            ):status === "authenticated" ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <span className="text-gray-600 flex items-center gap-1 hover:text-[#0aad0a]">
                  <FaUser className="text-[10px]" />{mySessionData?.user?.name || "Guest"}
                </span>
                <span className="text-gray-300">|</span>

                <button onClick={mySignOut} className="hover:text-red-600 transition-colors flex items-center gap-1">
                  <MdLogout/> Sign Out
                </button>
              </div>
            </div>
            ) : null}
          </div>
        </div>
    </div>
    </>
  )
}
