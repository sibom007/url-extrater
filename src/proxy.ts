import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const publicRoutes = ["/", "/login", "/signUp"];
const authBlockedRoutes = ["/login", "/signUp"];
const privatePrefixes = ["/dashboard"];

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1️⃣ Always allow public routes first
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }

  // 2️⃣ Get session ONLY when needed
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  

  const isLoggedIn =
    !!session?.user?.email &&
    !!session?.session?.expiresAt &&
    new Date(session.session.expiresAt) > new Date();

  // 3️⃣ Block auth pages when logged in
  if (isLoggedIn && authBlockedRoutes.includes(pathname)) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // 4️⃣ Protect private routes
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
