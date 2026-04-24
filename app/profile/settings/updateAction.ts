"use server";
import { cookies } from "next/headers";

export async function updateUserAction(formData: { name: string; email: string; phone: string }) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("userToken")?.value;

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/users/updateMe/", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "token": token || "", 
      },
      body: JSON.stringify(formData),
    });

    const result = await res.json();

    if (res.ok) {
      return { success: true, data: result.user };
    } 

    let errorMessage = result.message || "Update failed";
    if (result.errors) errorMessage = result.errors[0].msg;

    return { success: false, message: errorMessage };
    
  } catch (error) {
    return { success: false, message: "Network error occurred" };
  }
}

export async function updatePasswordAction(passwords: any) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("userToken")?.value;

    const res = await fetch("https://ecommerce.routemisr.com/api/v1/users/changeMyPassword", {
      method: "PUT",
      headers: { 
        "Content-Type": "application/json", 
        "token": token || "" 
      },
      body: JSON.stringify(passwords),
    });

    const result = await res.json();
    if (res.ok) return { success: true };

    return { success: false, message: result.message || "Password update failed" };
  } catch (error) {
    return { success: false, message: "Network error occurred" };
  }
}