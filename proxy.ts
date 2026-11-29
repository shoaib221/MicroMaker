// proxy.ts
import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import type { NextRequest } from "next/server";
import { envVar } from "./config/env";

const privateRoutes = ["/dashboard", "/profile", "/job"];

const UnauthorizedRoutes = ["/register",  "/login" ];

export async function proxy(req: NextRequest) {
    const token = await getToken({
        req,
        secret: envVar.nextAuth.secret,
    });

    console.log("cookies:", req.cookies.getAll(), envVar.nextAuth.url);

    if(!token) {
        console.log("No token found.");
        
    } else {
        console.log("Token found ", token);
    }

    const { pathname } = req.nextUrl;

    // Protect these routes
    if (privateRoutes.some((route) => pathname.startsWith(route)) && !token) {
        return NextResponse.redirect(new URL("/register", req.url));
    }

    if (UnauthorizedRoutes.some((route) => pathname.startsWith(route)) && token) {
        return NextResponse.redirect(new URL("/profile", req.url));
    }

    return NextResponse.next();
}


export const config = {
    matcher: ["/dashboard/:path*", "/profile/:path*", "/register/:path*",  "/login/:path*", "/job/:path*" ],
};

