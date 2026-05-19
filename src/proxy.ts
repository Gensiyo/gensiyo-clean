// src/middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  
  // Get user from cookie/session
  // Phase 1: Check localStorage via client-side (see protected route components)
  // Phase 2: Replace with real session management
  
  // Public routes
  const publicRoutes = ["/", "/anmelden", "/abmelden"];
  if (publicRoutes.includes(pathname)) {
    return NextResponse.next();
  }
  
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};

