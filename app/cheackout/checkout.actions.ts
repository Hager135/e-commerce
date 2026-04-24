"use server";

import { getMyToken } from "@/utilites";

type ShippingAddress = {
  details: string;
  phone: string;
  city: string;
  postalCode?: string; 
};

export async function payOnlineSession(cartId: string, shippingAddress: ShippingAddress, redirectUrl: string) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please login first");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(redirectUrl)}`, {
    method: "POST",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shippingAddress }),
    cache: 'no-store'
  });
  const data = await res.json();
  return data;
}

export async function payCashOrder(cartId: string, shippingAddress: ShippingAddress) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("please login first");
  }

  const res = await fetch(`https://ecommerce.routemisr.com/api/v2/orders/${cartId}`, {
    method: "POST",
    headers: {
      token: token as string,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ shippingAddress }),
    cache: 'no-store'
  });
  const data = await res.json();
  return data;
}

export async function getUserAddresses() {
  const token = await getMyToken();

  if (!token) {
    return { status: "error", message: "Not authenticated" };
  }

  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/addresses`, {
      headers: {
        token: token as string,
      },
      cache: 'no-store'
    });
    const data = await res.json();
    return data;
  } catch (error) {
    return { status: "error", message: "Failed to fetch addresses" };
  }
}
