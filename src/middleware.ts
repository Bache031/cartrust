// Middleware disabled temporarily — auth protection handled client-side via useAuth()
// Re-enable when deploying to production

import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: [],
};
