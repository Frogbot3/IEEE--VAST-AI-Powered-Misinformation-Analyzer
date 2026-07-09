import { NextResponse } from "next/server";
import type { NextRequest } from "next/request";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Protect admin dashboard from unauthenticated users
  if (pathname.startsWith("/admin/dashboard")) {
    const adminToken = request.cookies.get("admin_token")?.value;

    if (!adminToken) {
      // Redirect to login page if no token exists
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  // Prevent logged-in admins from navigating back to login page
  if (pathname === "/admin/login") {
    const adminToken = request.cookies.get("admin_token")?.value;

    if (adminToken) {
      // Redirect directly to dashboard if token exists
      const dashboardUrl = new URL("/admin/dashboard", request.url);
      return NextResponse.redirect(dashboardUrl);
    }
  }

  return NextResponse.next();
}

// Config to specify matching routes
export const config = {
  matcher: ["/admin/:path*"],
};
