"use server";

export async function registerUserAction(data: any) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signup`, {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "content-type": "application/json" },
    });

    const result = await res.json();

    if (res.ok) {
      return { success: true, data: result };
    } else {
      return { success: false, message: result.message || "Registration failed" };
    }
  } catch (error) {
    return { success: false, message: "Network error occurred" };
  }
}