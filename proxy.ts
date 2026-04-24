import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(request: NextRequest) {
    const protectedRoutes = ["/cart", "/wishlist", "/checkout", "/allorders", "/profile"];
    const authRoutes = ["/login", "/register"];
    
    const myPath = request.nextUrl.pathname;

    const myToken = await getToken({
        req: request,
        secret: process.env.NEXTAUTH_SECRET,
    });

    const token = !!myToken;

    if (token && authRoutes.some((path) => myPath.startsWith(path))) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    if (!token && protectedRoutes.some((path) => myPath.startsWith(path))) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: ["/login", "/register", "/cart/:path*", "/wishlist/:path*", "/checkout/:path*", "/allorders/:path*", "/profile/:path*"],
};