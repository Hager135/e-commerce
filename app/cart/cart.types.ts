import { Product, Category, Brand } from "../products/page";
export interface cartData{
    cartOwner:string,
    createdAt:string,
    products:products[],
    totalCartPrice:number,
    updatedAt:string,
    __v:number,
    _id:string
}

interface products{
    count:number,
    price:number,
    _id:string,
    product:Product
}