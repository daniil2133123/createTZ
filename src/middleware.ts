import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  // Защищаем только эти страницы (генератор и кабинет)
  matcher: [
    "/generate/:path*", 
    "/dashboard/:path*", 
    "/settings/:path*", 
    "/admin/:path*"
  ],
};