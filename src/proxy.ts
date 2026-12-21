import { NextResponse, type NextRequest } from "next/server";
import { COOKIE, verifyToken } from "@/features/auth/token";

export async function proxy(request: NextRequest) {
  if (await verifyToken(request.cookies.get(COOKIE)?.value)) return NextResponse.next();
  return NextResponse.redirect(new URL("/login", request.url));
}

export const config = { matcher: ["/dashboard/:path*"] };
