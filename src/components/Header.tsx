"use client";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export function Header() {
  const { data: session } = useSession();
  const [credits, setCredits] = useState<number | null>(null);
  const [role, setRole] = useState<string>("USER");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (session?.user) {
      fetch("/api/user/me")
        .then(res => res.json())
        .then(data => {
          if (data.credits !== undefined) {
            setCredits(data.credits);
            setRole(data.role);
          }
        })
        .catch(err => console.error("Ошибка баланса:", err));
    }
  }, [session]);

  if (!mounted) return null;

  return (
    <header className="w-full flex justify-between items-center px-2 md:px-8 py-3 md:py-4 border-b border-gray-200 dark:border-white/5 bg-white/80 dark:bg-black/40 backdrop-blur-md sticky top-0 z-50 transition-colors">
      
      {/* Левая часть: Лого и Баланс */}
      <div className="flex items-center gap-2 md:gap-6 flex-shrink-0">
        <Link href="/" className="text-lg md:text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5 transition-colors">
          <span className="w-4 h-4 md:w-6 md:h-6 rounded-full bg-orange-500 block shadow-[0_0_15px_rgba(234,88,12,0.6)]"></span> 
          <span className="hidden sm:block">AI PM</span>
        </Link>
        
        {/* Плашка баланса */}
        {session && (
          <div className="flex items-center">
            <span className="flex items-center gap-1 px-1.5 py-1 md:px-3 md:py-1.5 bg-gray-100 dark:bg-white/5 rounded-full border border-gray-200 dark:border-white/10 text-gray-700 dark:text-gray-400 text-[10px] md:text-sm transition-colors whitespace-nowrap">
              👑 <span className="font-medium">{role === "ADMIN" ? "∞" : `${credits !== null ? credits : "..."}`}</span>
            </span>
          </div>
        )}
      </div>

      {/* Правая часть: Кнопки */}
      <nav className="flex items-center gap-1.5 md:gap-6 text-sm font-medium flex-shrink-0">
        
        {/* Иконки для мобильных */}
        <Link href="/dashboard" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white md:hidden text-base p-1" title="Мои ТЗ">📄</Link>
        <Link href="/settings" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white md:hidden text-base p-1" title="Настройки">⚙️</Link>
        {role === "ADMIN" && (
          <Link href="/admin/payments" className="text-red-400 hover:text-red-300 md:hidden text-base p-1" title="Админка">🛡️</Link>
        )}

        {/* Ссылки для ПК */}
        <Link href="/settings" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden md:block">Настройки</Link>
        <Link href="/dashboard" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden md:block">Мои ТЗ</Link>
        {role === "ADMIN" && (
          <Link href="/admin/payments" className="text-red-400 hover:text-red-300 transition-colors hidden md:block">Админка</Link>
        )}

        <div className="scale-75 md:scale-100 origin-right">
          <ThemeToggle />
        </div>
        
        <Link href="/pricing" className="bg-orange-600 hover:bg-orange-500 text-white px-2 py-1.5 md:px-5 md:py-2 rounded-lg transition-all font-semibold shadow-[0_0_15px_rgba(234,88,12,0.4)] text-xs md:text-base whitespace-nowrap">
          Тарифы
        </Link>
      </nav>
    </header>
  );
}