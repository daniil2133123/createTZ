import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ИИ-Генератор ТЗ",
  description: "Создайте идеальное ТЗ за 2 минуты",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      {/* Добавили цвета сюда, чтобы фон менялся на всех страницах */}
      <body className={`${inter.className} bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-200`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}