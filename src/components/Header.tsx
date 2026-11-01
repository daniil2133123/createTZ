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

  return (
    <header className="w-full flex justify-between items-center px-3 md:px-8 py-3 border-b border-gray-200 dark:border-white/5 bg-white/80 dark:bg-black/40 backdrop-blur-md sticky top-0 z-50 transition-colors">
      
      {/* ЛЕВАЯ ЧАСТЬ: Логотип и Баланс */}
      <div className="flex items-center gap-2 md:gap-6">
        <Link href="/" className="text-xl md:text-2xl font-bold tracking-tight text-gray-900 dark:text-white flex items-center gap-1.5 transition-colors">
          <span className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-orange-500 block shadow-[0_0_15px_rgba(234,88,12,0.6)]"></span> 
          <span className="hidden sm:block">AI PM</span> 
        </Link>

        {/* ПЛАШКА БАЛАНСА */}
        <div className="flex items-center">
          <span className="flex items-center gap-1 px-2 py-1 md:px-3 md:py-1.5 bg-orange-500/10 text-orange-500 dark:text-orange-400 rounded-full border border-orange-500/20 text-xs md:text-sm font-semibold transition-colors whitespace-nowrap">
            <span>👑</span> 
            <span>{role === "ADMIN" ? "∞" : (credits !== null ? credits : "...")}</span>
          </span>
        </div>
      </div>

      {/* ПРАВАЯ ЧАСТЬ: Навигация */}
      <nav className="flex items-center gap-1 md:gap-5">
        
        {/* Иконки для мобильных */}
        <div className="flex items-center gap-0.5 md:hidden">
          <Link href="/dashboard" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-lg p-1.5" title="Мои ТЗ">📄</Link>
          <Link href="/settings" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-lg p-1.5" title="Настройки">⚙️</Link>
          
          {/* ВОТ ОНА - ИКОНКА АДМИНКИ ДЛЯ ТЕЛЕФОНА */}
          {role === "ADMIN" && (
            <Link href="/admin/payments" className="text-red-400 hover:text-red-300 text-lg p-1.5" title="Админка">🛡️</Link>
          )}
        </div>

        {/* Ссылки для ПК */}
        <Link href="/settings" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden md:block text-sm font-medium">Настройки</Link>
        <Link href="/dashboard" className="text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden md:block text-sm font-medium">Мои ТЗ</Link>
        {role === "ADMIN" && (
          <Link href="/admin/payments" className="text-red-400 hover:text-red-300 transition-colors hidden md:block text-sm font-medium">Админка</Link>
        )}

        <div className="ml-1">
          <ThemeToggle />
        </div>
        
        <Link href="/pricing" className="bg-orange-600 hover:bg-orange-500 text-white px-3 py-1.5 md:px-5 md:py-2 rounded-lg transition-all font-semibold shadow-[0_0_15px_rgba(234,88,12,0.4)] text-xs md:text-sm whitespace-nowrap">
          Тарифы
        </Link>
      </nav>
    </header>
  );
}