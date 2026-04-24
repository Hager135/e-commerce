"use server";

import { cookies } from "next/headers";

export async function loginUserAction(data: any) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "content-type": "application/json" },
    });

    const result = await res.json();
    console.log("API Response:", result);

    if (res.ok) {
        const cookie = await cookies();
        cookie.set("userToken",result.token,{
          httpOnly : true
        })
      return { success: true, data: result }; 
    } else {
      return { success: false, message: result.message || "Login failed", errorDetails: result };
    }
  } catch (error) {
    console.error("Fetch Error:", error);
    return { success: false, message: "Network error occurred" };
  }
}