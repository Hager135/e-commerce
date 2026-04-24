"use server";

import { getMyToken } from "@/utilites";

export async function addToCart(productId:string){

    const token = await getMyToken()

    if(!token){
        return { status: "fail", message: "please login first" };
    }

    const res= await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
        method:"POST",
        headers:{
            token: token as string,
            "Content-Type":"application/json"
        },
        body:JSON.stringify({productId:productId})
    });
    const data = await res.json();
    return data

}

export async function getLoggedUserCart(){

    const token = await getMyToken()

    if(!token){
        return { status: "fail", message: "please login first" };
    }

    const res= await fetch(`https://ecommerce.routemisr.com/api/v2/cart`,{
        method:"GET",
        headers:{
            token: token as string,
            "Content-Type":"application/json"
        },
        cache: 'no-store'
    });
    const data = await res.json();
    return data

}

export async function UpdateCartProductQuantity (productId:string , count:number){

    const token = await getMyToken()

    if(!token){
        return { status: "fail", message: "please login first" };
    }

    const res= await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`,{
        method:"PUT",
        headers:{
            token: token as string,
            "Content-Type":"application/json"
        },
        body:JSON.stringify({count:count})
    });
    const data = await res.json();
    return data

}

export async function RemoveProductFromCart (productId:string ){

    const token = await getMyToken()

    if(!token){
        return { status: "fail", message: "please login first" };
    }

    const res= await fetch(`https://ecommerce.routemisr.com/api/v2/cart/${productId}`,{
        method:"DELETE",
        headers:{
            token: token as string,
            "Content-Type":"application/json"
        },
    });
    const data = await res.json();
    return data

}

export async function ClearUserCart (){

    const token = await getMyToken()

    if(!token){
        return { status: "fail", message: "please login first" };
    }

    const res= await fetch(`https://ecommerce.routemisr.com/api/v2/cart`,{
        method:"DELETE",
        headers:{
            token: token as string,
            "Content-Type":"application/json"
        },
    });
    const data = await res.json();
    return data

}