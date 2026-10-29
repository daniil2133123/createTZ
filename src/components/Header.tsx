"use client";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export function Header() {
  const { data: session } = useSession();
  const [credits, setCredits] = useState<number | null>(null);
  const [role, setRole] = useState<string>("USER");

  useEffect(() => {
    if (session?.user) {
      fetch("/api/user/me").then(res => res.json()).then(data => {
        if (data.credits !== undefined) {
          setCredits(data.credits);
          setRole(data.role);
        }
      });
    }
  }, [session]);

  return (
    <header className="w-full flex justify-between items-center px-8 py-5 border-b border-gray-200 dark:border-white/5 bg-white/80 dark:bg-black/40 backdrop-blur-md sticky top-0 z-50 transition-colors">
      <div className="flex items-center gap-6">
        <Link href="/" className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-2 transition-colors">
          <span className="w-6 h-6 rounded-full bg-orange-500 block shadow-[0_0_15px_rgba(234,88,12,0.6)]"></span> AI PM
        </Link>
        <div className="hidden md:flex items-center gap-4 text-sm">
          <span className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-white/5 rounded-full border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-400 transition-colors">
            👑 {role === "ADMIN" ? "Безлимит" : `${credits !== null ? credits : "..."} ген.`}
          </span>
        </div>
      </div>

            <nav className="flex items-center gap-3 md:gap-6 text-sm font-medium">
        {/* Кнопка админки (только для админа) */}
        {role === "ADMIN" && (
          <Link href="/admin/payments" className="text-red-400 hover:text-red-300 transition-colors hidden md:block">
            Админка
          </Link>
        )}
        
        {/* Ссылки для ПК */}
        <Link href="/settings" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden md:block">Настройки</Link>
        <Link href="/dashboard" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden md:block">Мои ТЗ</Link>

        {/* Иконки для мобильных */}
        <div className="flex md:hidden items-center gap-3">
          <Link href="/dashboard" className="text-gray-400 hover:text-white transition-colors text-xl" title="Мои ТЗ">
            📄
          </Link>
          <Link href="/settings" className="text-gray-400 hover:text-white transition-colors text-xl" title="Настройки">
            ⚙️
          </Link>
          {role === "ADMIN" && (
             <Link href="/admin/payments" className="text-red-400 hover:text-red-300 transition-colors text-xl" title="Админка">
               🛡️
             </Link>
          )}
        </div>

        <ThemeToggle />
        
        <Link href="/pricing" className="bg-orange-600 hover:bg-orange-500 text-white px-4 py-2 md:px-5 md:py-2 rounded-lg transition-all font-semibold shadow-[0_0_15px_rgba(234,88,12,0.4)] text-sm md:text-base">
          Тарифы
        </Link>
      </nav>
    </header>
  );
}