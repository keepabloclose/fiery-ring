import NextAuth from "next-auth"
import { authConfig } from "@/auth.config"
import { NextResponse } from "next/server"

const { auth } = NextAuth(authConfig)

export default auth((req) => {
    // Rutas públicas que no requieren autenticación
    const publicRoutes = ["/api/auth/signin", "/api/auth/callback", "/register"]
    const isPublic = publicRoutes.some(route => req.nextUrl.pathname.startsWith(route)) ||
        req.nextUrl.pathname.startsWith("/api") ||
        req.nextUrl.pathname.startsWith("/_next") ||
        req.nextUrl.pathname.startsWith("/static") ||
        req.nextUrl.pathname.includes(".")

    const isLoggedIn = !!req.auth

    if (!isLoggedIn && !isPublic) {
        return NextResponse.redirect(new URL("/api/auth/signin", req.url))
    }

    if (isLoggedIn && (req.nextUrl.pathname === "/api/auth/signin" || req.nextUrl.pathname === "/register")) {
        return NextResponse.redirect(new URL("/", req.url))
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
}
