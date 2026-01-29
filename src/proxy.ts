import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

const publicRoutes = ["/", "/login", "/signUp"];
const authBlockedRoutes = ["/login", "/signUp"]; // block when logged in
const privatePrefixes = ["/dashboard"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const isLoggedIn = !!session?.user?.email;

  // 1️⃣ Logged-in users should NOT access login/signup
  if (isLoggedIn && authBlockedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 2️⃣ Allow public routes
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // 3️⃣ Protect private routes
  const isPrivateRoute = privatePrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (isPrivateRoute && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
