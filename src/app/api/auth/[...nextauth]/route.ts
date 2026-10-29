import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth"; // <-- Здесь должен быть импорт authOptions

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };