"use client"
import EmptyCart from './EmptyCart'
import CartItemsList from './CartItemsList'
import { ClearUserCart, getLoggedUserCart, RemoveProductFromCart, UpdateCartProductQuantity } from '../AddButton.tsx/cart.actions';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { cartData } from './cart.types';

export default function Cart() {
  const [productDetails, setproductDetails] = useState < null |cartData> (null);
  const [dissabledUpdate, setdissabledUpdate] = useState(false)
  const [updateLoading, setupdateLoading] = useState(false)
  const [removeLoading, setremoveLoading] = useState(false)
  const [currentId, setcurrentId] = useState <null|string> (null)
  const [loading, setLoading] = useState(true); 

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      console.log(res);
      if (res.status === "success") {
        setproductDetails(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
    }
  }

  async function updateProduct(id:string , newCount:number){
    try {
      setcurrentId(id)
      setdissabledUpdate(true)
      setupdateLoading(true)
      const res =await UpdateCartProductQuantity(id,newCount)
      console.log(res);
      if (res.status === "success") {
        toast.success(res.message , {position:"top-center" , duration:2000})
        setproductDetails(res.data);
      }
      else{
        toast.error(res.message , {position:"top-center" , duration:2000})
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
      setdissabledUpdate(false)
      setupdateLoading(false)
    }
  }

  async function removeProduct(id:string ){
    try {
      setremoveLoading(true)
      const res =await RemoveProductFromCart(id)
      console.log(res);
      if (res.status === "success") {
        toast.success(res.message , {position:"top-center" , duration:2000})
        setproductDetails(res.data);
      }
      else{
        toast.error(res.message , {position:"top-center" , duration:2000})
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
      setremoveLoading(false)
    }
  }

  async function clearProduct(){
    try {
      setremoveLoading(true)
      const res =await ClearUserCart()
      console.log(res);
      if (res.status === "success") {
        toast.success(res.message , {position:"top-center" , duration:2000})
        setproductDetails(res.data);
      }
      else{
        toast.error(res.message , {position:"top-center" , duration:2000})
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    } finally {
      setLoading(false);
      setremoveLoading(false)
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <main className="bg-[#fcfcfc] py-10">
      <div className="container mx-auto px-4 lg:px-12">
        {productDetails && productDetails.products.length > 0 ? (
          <CartItemsList data={productDetails} updateProduct={updateProduct} disabled={dissabledUpdate} updateLoading={updateLoading} currentId={currentId} removeProduct={removeProduct}  removeLoading={removeLoading} clearProduct={clearProduct} />
        ) : (
          <EmptyCart />
        )}
      </div>
    </main>
  );
}
