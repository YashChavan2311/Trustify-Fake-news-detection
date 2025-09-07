import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const session = request.cookies.get('session')
  const { pathname } = request.nextUrl

  // Public routes that don't require authentication
  const publicRoutes = ['/', '/login'];

  const isPublicRoute = publicRoutes.includes(pathname);

  // If the user is logged in and trying to access a public-only route like login, redirect them.
  if (session && pathname.startsWith('/login')) {
      return NextResponse.redirect(new URL('/analyzer', request.url))
  }
  
  // If the route is public, let them through.
  if(isPublicRoute) {
    return NextResponse.next()
  }

  // If the user is not logged in and trying to access a protected route, redirect to login.
  if (!session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }
 
  return NextResponse.next()
}
 
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
