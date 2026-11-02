import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "@/lib/prisma"; // Используем наш глобальный prisma
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) throw new Error("Неверные данные");
        
        const user = await prisma.user.findUnique({ where: { email: credentials.email } });
        if (!user || !user.password) throw new Error("Пользователь не найден");

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) throw new Error("Неверный пароль");

        return user;
      }
    })
  ],
  session: { strategy: "jwt" },
  
  // ЭТИ ДВЕ СТРОЧКИ ИСПРАВЛЯЮТ СБРОС СЕССИИ
  secret: process.env.NEXTAUTH_SECRET || "my_super_secret_key_12345",
  // @ts-ignore
  trustHost: true, 
};