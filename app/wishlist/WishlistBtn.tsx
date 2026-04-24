"use client"
import React, { ReactNode } from 'react'
import { AddProductToWishlist } from './wishlist.actions'
import { toast } from 'sonner'
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useApp } from '@/app/context/AppContext';

export default function AddButton({classes,word,id}:{classes:string,word:ReactNode , id:string}) {

    const [isLoading, setIsLoading] = React.useState(false)
    const { refreshWishlist } = useApp();

    async function AddProduct(){
        setIsLoading(true);
        console.log("add")
        const res= await AddProductToWishlist(id)
        if(res.status==="success"){
            toast.success(res.message,{position:'top-right', duration:2000});
            await refreshWishlist();
        }
        else{
            toast.error(res.message,{position:'top-right', duration:2000})
        }
        setIsLoading(false);
    }

    return (
        <button
        disabled={isLoading}
        onClick={(e)=>{e.preventDefault(); AddProduct()}} className={classes}>
            {isLoading ? <AiOutlineLoading3Quarters className="animate-spin" size={16} /> : word}
        </button> 
    )
}