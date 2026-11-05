"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Crown, Terminal, FileText, Settings, ShieldAlert } from "lucide-react";
import { usePathname } from "next/navigation"; // <--- ДОБАВИЛИ ИМПОРТ

export function Header() {
  const { data: session } = useSession();
  const [credits, setCredits] = useState<number | null>(null);
  const [role, setRole] = useState<string>("USER");
  const pathname = usePathname(); // <--- ПОЛУЧАЕМ ТЕКУЩИЙ ПУТЬ

  useEffect(() => {
    if (session?.user) {
      fetch("/api/user/me").then(res => res.json()).then(data => {
        if (data.credits !== undefined) { setCredits(data.credits); setRole(data.role); }
      }).catch(err => console.error(err));
    }
  }, [session]);

  // Если мы на странице входа или регистрации - НЕ ПОКАЗЫВАЕМ ШАПКУ
  if (pathname === "/login" || pathname === "/register") {
    return null;
  }

  return (
    <header className="w-full flex justify-between items-center px-3 md:px-8 py-3 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-50">
      
      <div className="flex items-center gap-3 md:gap-6">
        <Link href="/" className="text-lg font-bold text-white flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
          <Terminal size={18} className="text-emerald-500" /> 
          <span className="hidden sm:block">AI PM</span>
        </Link>

        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400">
          <Crown size={12} />
          <span>{role === "ADMIN" ? "∞" : `${credits !== null ? credits : "..."}`}</span>
        </div>
      </div>

      <nav className="flex items-center gap-2 md:gap-6 text-sm font-medium">
        <div className="flex items-center gap-1 md:hidden">
          <Link href="/dashboard" className="text-zinc-400 hover:text-white p-1.5" title="История">
            <FileText size={20} />
          </Link>
          <Link href="/settings" className="text-zinc-400 hover:text-white p-1.5" title="Настройки">
            <Settings size={20} />
          </Link>
          {role === "ADMIN" && (
            <Link href="/admin/payments" className="text-red-400 hover:text-red-300 p-1.5" title="Админка">
              <ShieldAlert size={20} />
            </Link>
          )}
        </div>

        <Link href="/dashboard" className="text-zinc-400 hover:text-white transition-colors hidden md:block">История</Link>
        <Link href="/settings" className="text-zinc-400 hover:text-white transition-colors hidden md:block">Настройки</Link>
        {role === "ADMIN" && <Link href="/admin/payments" className="text-red-400 hover:text-red-300 transition-colors hidden md:block">Админка</Link>}
        
        <Link href="/pricing" className="bg-white text-black hover:bg-zinc-200 px-3 py-1.5 md:px-4 rounded-lg transition-colors font-semibold shadow-[0_0_15px_rgba(255,255,255,0.1)] text-xs md:text-sm ml-1">
          Тарифы
        </Link>
      </nav>
    </header>
  );
} 