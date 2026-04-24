"use server";

export async function forgotPasswordAction(email: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
      cache: "no-store",
    });
    
    const data = await res.json();
    return { status: res.ok ? "success" : "error", data };
  } catch (error: any) {
    return { status: "error", message: error?.message || "Failed to send reset code" };
  }
}

export async function verifyResetCodeAction(resetCode: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ resetCode }),
      cache: "no-store",
    });
    
    const data = await res.json();
    return { status: res.ok ? "success" : "error", data };
  } catch (error: any) {
    return { status: "error", message: error?.message || "Failed to verify code" };
  }
}

export async function resetPasswordAction(email: string, newPassword: string) {
  try {
    const res = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, newPassword }),
      cache: "no-store",
    });
    
    const data = await res.json();
    return { status: res.ok ? "success" : "error", data };
  } catch (error: any) {
    return { status: "error", message: error?.message || "Failed to reset password" };
  }
}
