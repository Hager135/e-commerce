"use server";

import { getMyToken } from "@/utilites";
import { jwtDecode } from "jwt-decode";

export async function getUserOrders() {
  const token = await getMyToken();

  if (!token) {
    return { status: "error", message: "Not authenticated" };
  }

  try {
    const decoded: any = jwtDecode(token);
    const userId = decoded.id; 

    if (!userId) {
      return { status: "error", message: "Invalid payload in token" };
    }

    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/user/${userId}`, {
      method: "GET",
      headers: {
        token: token as string,
        "Content-Type": "application/json",
      },
      cache: 'no-store'
    });
    
    const data = await res.json();
    return data;
  } catch (error) {
    return { status: "error", message: "Failed to fetch orders" };
  }
}
