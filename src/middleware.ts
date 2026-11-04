import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login", // Кидать сюда, если не авторизован
  },
});

export const config = {
  // Защищаем всё, КРОМЕ страниц входа, регистрации и API
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|login|register).*)",
  ],
};