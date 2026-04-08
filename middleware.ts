import { auth } from "./auth";

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { nextUrl } = req;
  const isOnAdmin = nextUrl.pathname.startsWith('/admin');
  const isLoginPage = nextUrl.pathname === '/admin/login';

  if (isOnAdmin && !isLoggedIn && !isLoginPage) {
    return Response.redirect(new URL('/admin/login', nextUrl));
  }
});

export const config = {
  matcher: ['/admin/:path*'],
};
