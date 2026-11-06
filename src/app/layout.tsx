import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google"; // Добавили JetBrains_Mono
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/Header";
import { NeuralBackground } from "@/components/NeuralBackground";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" }); // Настраиваем моношрифт

export const metadata: Metadata = {
  title: "AI Project Architect | ИИ-Генератор ТЗ",
  metadataBase: new URL('https://createtz-production.up.railway.app'),
  description: "Создайте профессиональное техническое задание за 2 минуты с помощью GigaChat.",
  // Вот эти строчки отвечают за иконки
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png", // <--- Сюда мы прописываем нашу новую иконку для iPhone
  },
  openGraph: {
    title: "AI Project Architect",
    description: "Создайте идеальное ТЗ за 2 минуты.",
    url: "https://createtz-production.up.railway.app",
    siteName: "AI Project Architect",
    locale: "ru_RU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      {/* Добавляем обе переменные в body */}
      <body className={`${inter.variable} ${jetbrains.variable} font-sans bg-[#09090b] text-zinc-300 antialiased relative min-h-screen flex flex-col`}>
        
        <NeuralBackground />
        
        <Providers>
          <div className="relative z-10 flex flex-col flex-1">
            <Header />
            <div className="flex-1">{children}</div>
            
            <footer className="w-full bg-[#121214] border-t border-white/5 px-4 py-1.5 flex justify-between items-center text-[10px] text-zinc-500 font-mono select-none">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  SYSTEM ONLINE
                </span>
                <span className="hidden sm:block">AI_MODEL: GIGACHAT_MAX</span>
              </div>
              <div className="flex items-center gap-4">
                <span>NODE: PRODUCTION</span>
              </div>
            </footer>
          </div>
        </Providers>
      </body>
    </html>
  );
}