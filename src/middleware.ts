import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { authKey, roleKey } from "./lib";



const authRoutes = [
  "/sign-in",
  "/sign-up",
  "/forgot-password",
  "/reset-password",
  "/varify-otp-password",
];

const publicRoutes = [
  "/",
  "/blogs",
  "/promotions",
  "/about-us",
  "/terms",
  "/privacy",
  "/onside-account",
  "/contract",
];

const userRoutes = ["/dashboard", "/like-videos", "/history"];

const adminRoutes = ["/admin"];

/* ---------------- HELPERS ---------------- */

const matchRoute = (routes: string[], pathname: string) =>
  routes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const cookieStore = await cookies();

  const token = cookieStore.get(authKey)?.value;
  const role = cookieStore.get(roleKey)?.value;

  // == route matching ==
  const isAuth = matchRoute(authRoutes, pathname);
  const isPublic = matchRoute(publicRoutes, pathname);
  const isUser = matchRoute(userRoutes, pathname);
  const isAdmin = matchRoute(adminRoutes, pathname);

  if (!token) {
    cookieStore.delete(authKey);
    cookieStore.delete(roleKey);
    if (isUser || isAdmin) {
      return NextResponse.redirect(new URL("/", request.url));
    } else {
      return NextResponse.next();
    }
  }


  if (isAuth) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  

  if (role === "USER") {
    if (isAdmin) {
      return NextResponse.redirect(new URL("/", request.url));
    }
    return NextResponse.next();
  }

  if (role === "ADMIN") {
    if (isPublic) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    if (isUser) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  return NextResponse.redirect(new URL("/sign-in", request.url));
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
