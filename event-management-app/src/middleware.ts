import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import * as jwt from "jsonwebtoken";

const protectedRoutes = ["/api/events"];
const adminRoutes = ["/dashboard/admin"];

export function middleware(req: NextRequest) {
  const accessToken = req.cookies.get("accessToken")?.value;
  const url = req.nextUrl.pathname;

  // Only check protected routes
  if (![...protectedRoutes, ...adminRoutes].some(r => url.startsWith(r))) {
    return NextResponse.next();
  }

  if (!accessToken) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  try {
    const decoded = jwt.verify(accessToken, process.env.JWT_SECRET!) as { role: string };

    // Role-based check
    if (adminRoutes.some(r => url.startsWith(r)) && decoded.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }

    return NextResponse.next();
  } catch (error) {
    // Token expired → redirect to refresh API
    const refreshUrl = new URL("/api/auth/refresh", req.url);
    return NextResponse.redirect(refreshUrl);
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/api/events/:path*"],
};
