"use client"

import * as React from "react"
import Link from "next/link"
import Image from 'next/image'
import { useEffect, useState } from 'react';
import { 
  FaRegHeart, FaShoppingCart, 
  FaUserAlt, FaSearch, FaChevronDown, FaBars 
} from "react-icons/fa";
import { FaHeadset } from "react-icons/fa6";
import { 
  Sheet, 
  SheetContent, 
  SheetTrigger,
  SheetHeader,
  SheetTitle 
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { signOut, useSession } from "next-auth/react";
import { PiPackageDuotone } from "react-icons/pi"; 
import { IoHeartOutline } from "react-icons/io5"; 
import { MdOutlineLocationOn, MdLogout } from "react-icons/md"; 
import { IoSettingsOutline } from "react-icons/io5";
import { useApp } from '@/app/context/AppContext';
import { getAllCategory } from "@/app/_components/HomeCategory/HomeCategory";
import { Category } from '@/app/products/page';


const logoPath = "/freshcart-logo.49f1b44d.svg"; 

export default function Navbar() {

  const { cartCount, wishlistCount } = useApp();
  const {data:mySessionData , status} =useSession();
  const [categories, setCategories] = useState<Category[]>([]);


  function mySignOut (){
    signOut({redirect:true , callbackUrl:"/login"})
  }

  useEffect(() => {
  async function getData() {
    const data = await getAllCategory(); 
    setCategories(data?.slice(0, 5) || []); 
  }
  getData();
}, [])

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-50 font-sans">
      <div className="max-w-350 mx-auto px-4 py-4 flex items-center justify-between gap-4">

        <Link href="/" className="shrink-0">
          <Image src={logoPath} alt="FreshCart" width={160} height={38} priority className="w-32.5 md:w-40" />
        </Link>

        <div className="grow max-w-lg relative hidden lg:flex">
          <Input 
            placeholder="Search for products,brands and more..." 
            className="w-full bg-[#f0f3f2] border-none focus-visible:ring-1 focus-visible:ring-[#0aad0a] h-11 rounded-lg text-sm pl-4 pr-12"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#0aad0a] p-2 rounded-full text-white">
            <FaSearch className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          
          <nav className="hidden xl:flex items-center gap-6 text-[15px] font-semibold text-gray-700">
            <Link href="/" className="text-[#0aad0a]">Home</Link>
            <Link href="/shop">Shop</Link>
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 outline-none">
                Categories <FaChevronDown className="h-2.5 w-2.5 opacity-60" />
              </DropdownMenuTrigger>

              <DropdownMenuContent className="w-52 p-2">
                <DropdownMenuItem className="cursor-pointer py-2 px-3 rounded-lg transition-colors focus:bg-[#F0FDF4] focus:text-[#0aad0a]">
                  <Link href="/categoires" className="w-full font-semibold">
                    All Categories
                  </Link>
                </DropdownMenuItem>

                <div className="h-px bg-gray-100 my-1" />

                {categories && categories.length > 0 ? (
                categories.map((cat) => {
                console.log("Category ID:", cat._id, "Name:", cat.name);
      
                  return (
                    <DropdownMenuItem 
                      key={cat._id} 
                      className="cursor-pointer py-2 px-3 rounded-lg transition-colors focus:bg-[#F0FDF4] focus:text-[#0aad0a]"
                    >
                    <Link 
                      href={`/categoires/${cat._id}?view=products`} 
                      className="w-full block"
                    >
                      {cat.name}
                    </Link>
                    </DropdownMenuItem>
                  );
                  })
                ) : (
                  <div className="py-2 text-center text-gray-400 text-sm">
                    Loading categories...
                  </div>
                )}
              </DropdownMenuContent>

            </DropdownMenu>
            <Link href="/brands" className="hover:text-[#0aad0a]">Brands</Link>
            <div className="hidden lg:flex items-center gap-3 border-r pr-4">
              <div className="bg-[#e2f3e2] p-2 rounded-full">
                <FaHeadset  className="h-5 w-5 text-[#0aad0a]" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 leading-none">Support</span>
                <span className="text-[12px] font-bold text-gray-700 leading-none">24/7 Help</span>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-4 text-gray-600">

            <Link href="/wishlist" className="hover:text-[#0aad0a] transition-colors relative">
                <FaRegHeart className="h-6 w-6 text-gray-700" />
                {wishlistCount > 0 && (
                    <span suppressHydrationWarning className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                        {wishlistCount}
                    </span>
                )}
            </Link>

            <Link href="/cart" className="hover:text-[#0aad0a] transition-colors relative">
                <FaShoppingCart className="h-6 w-6 text-gray-700" />
                {cartCount > 0 && (
                    <span suppressHydrationWarning className="absolute -top-2 -right-2 bg-[#0aad0a] text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                        {cartCount}
                    </span>
                )}
            </Link>

            {status === "unauthenticated" ? (
              <Link href="/login" className="hidden sm:block">
                <Button className="bg-[#0aad0a] hover:bg-[#088a08] h-9 px-4 rounded-full text-sm font-bold flex gap-2">
                  <FaUserAlt className="h-3 w-3" /> <span className="hidden md:inline">Sign In</span>
                </Button>
              </Link>
            ) : status === "authenticated" ? (
              <div className="relative group">
                <div className="flex items-center gap-2 cursor-pointer p-1 hover:bg-gray-50 rounded-lg transition-all">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center border hover:text-[#0aad0a]">
                    <FaUserAlt className=" text-xs" />
                  </div>
                </div>

                <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-100 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50 p-2">
                  <div className="flex items-center gap-2 cursor-pointer p-1 hover:bg-gray-50 rounded-lg transition-all">
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center border border-green-200">
                      <FaUserAlt className="text-[#0aad0a] text-xs" />
                    </div>

                    <div className="hidden lg:block text-left">
                      <p className="text-[12px] font-bold text-gray-900 leading-none">{mySessionData?.user?.name || "Guest"}</p>
                      <p className="text-[10px] text-gray-400 truncate w-24">{mySessionData?.user?.email}</p>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Link href="/profile" className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-[#1CA64F] hover:bg-[#F0FDF4] rounded-lg transition-colors">
                      <FaUserAlt className="text-gray-400" size={14} /> My Profile
                    </Link>

                    <Link href="/allorders" className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-[#1CA64F] hover:bg-[#F0FDF4]rounded-lg transition-colors">
                      <PiPackageDuotone className="text-gray-400" size={18} /> My Orders
                    </Link>

                    <Link href="/wishlist" className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600hover:text-[#1CA64F] hover:bg-[#F0FDF4] rounded-lg transition-colors">
                      <IoHeartOutline className="text-gray-400" size={18} /> My Wishlist
                    </Link>

                    <Link href="/profile/addresses" className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-[#1CA64F] hover:bg-[#F0FDF4] rounded-lg transition-colors">
                      <MdOutlineLocationOn className="text-gray-400" size={18} /> Addresses
                    </Link>

                    <Link href="/profile/settings" className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-600 hover:text-[#1CA64F] hover:bg-[#F0FDF4] rounded-lg transition-colors">
                      <IoSettingsOutline className="text-gray-400" size={18} /> Settings
                    </Link>

                    <button onClick={mySignOut} className="w-full flex items-center gap-3 px-3 py-2 text-md text-[#FB2C36] hover:bg-[#FEF2F2] rounded-lg transition-colors border-t border-gray-50 mt-1 pt-2" >
                      <MdLogout size={18} /> Sign Out
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

          </div>

          <div className="xl:hidden border-l pl-3">
            <Sheet>
              <SheetTrigger 
                render={
                  <Button variant="ghost" size="icon" className="hover:bg-transparent">
                    <FaBars className="h-6 w-6 text-gray-700" />
                  </Button>
                }
              />
              <SheetContent side="right" className="w-75 p-0 flex flex-col">
                <div className="p-4 border-b flex justify-between items-center">
                  <Image src={logoPath} alt="Logo" width={140} height={30} />
                </div>

                <div className="p-4 relative">
                  <Input 
                    placeholder="Search products..." 
                    className="w-full bg-gray-50 border-gray-200 h-11 rounded-lg pr-10" 
                  />
                  <button className="absolute right-7 top-1/2 -translate-y-1/2 bg-[#0aad0a] p-1.5 rounded-md text-white">
                    <FaSearch className="h-3 w-3" />
                  </button>
                </div>

                <nav className="flex flex-col px-6 gap-6 text-[16px] font-medium text-gray-700 mt-4">
                  <Link href="/" className="hover:text-[#0aad0a]">Home</Link>
                  <Link href="/shop" className="hover:text-[#0aad0a]">Shop</Link>
                  <Link href="/categories" className="hover:text-[#0aad0a]">Categories</Link>
                  <Link href="/brands" className="hover:text-[#0aad0a]">Brands</Link>
                </nav>

                <hr className="my-6 border-gray-100 mx-6" />

                <div className="flex flex-col px-6 gap-6 text-[15px]">
                  <Link href="/wishlist" className="flex items-center gap-3 text-gray-600 hover:text-[#0aad0a]">
                    <FaRegHeart className="text-red-400" /> Wishlist
                  </Link>
                  <Link href="/cart" className="flex items-center gap-3 text-gray-600 hover:text-[#0aad0a]">
                    <FaShoppingCart className="text-[#0aad0a]" /> Cart
                  </Link>
                </div>

                <div className="mt-auto p-6 grid grid-cols-2 gap-3 border-t">
                  <Link href="/login" className="w-full">
                    <Button className="w-full bg-[#0aad0a] hover:bg-[#088a08] rounded-lg h-11 font-bold">
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register" className="w-full">
                    <Button variant="outline" className="w-full border-[#0aad0a] text-[#0aad0a] hover:bg-[#f0fdf4] rounded-lg h-11 font-bold">
                      Sign Up
                    </Button>
                  </Link>
                </div>

                <div className="p-6 bg-gray-50 flex items-center gap-3">
                  <div className="bg-white p-2 rounded-full border border-green-100">
                    <FaHeadset className="text-[#0aad0a]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[11px] text-gray-400">Need Help?</span>
                    <span className="text-[13px] font-bold text-gray-700">Contact Support</span>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  )
}