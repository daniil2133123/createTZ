"use client";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Crown, Terminal } from "lucide-react";

export function Header() {
  const { data: session } = useSession();
  const [credits, setCredits] = useState<number | null>(null);
  const [role, setRole] = useState<string>("USER");

  useEffect(() => {
    if (session?.user) {
      fetch("/api/user/me").then(res => res.json()).then(data => {
        if (data.credits !== undefined) { setCredits(data.credits); setRole(data.role); }
      }).catch(err => console.error(err));
    }
  }, [session]);

  return (
    <header className="w-full flex justify-between items-center px-4 md:px-8 py-3 border-b border-white/10 bg-[#09090b]/80 backdrop-blur-md sticky top-0 z-50">
      
      <div className="flex items-center gap-6">
        <Link href="/" className="text-lg font-bold text-white flex items-center gap-2 hover:text-emerald-400 transition-colors">
          <Terminal size={20} className="text-emerald-500" /> AI PM
        </Link>

        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-xs font-medium text-emerald-400">
          <Crown size={12} />
          {role === "ADMIN" ? "Безлимит" : `${credits !== null ? credits : "..."} ген.`}
        </div>
      </div>

      <nav className="flex items-center gap-4 md:gap-6 text-sm font-medium">
        <Link href="/dashboard" className="text-zinc-400 hover:text-white transition-colors hidden md:block">История</Link>
        <Link href="/settings" className="text-zinc-400 hover:text-white transition-colors hidden md:block">Настройки</Link>
        {role === "ADMIN" && <Link href="/admin/payments" className="text-red-400 hover:text-red-300 transition-colors hidden md:block">Админка</Link>}
        
        <Link href="/pricing" className="bg-white text-black hover:bg-zinc-200 px-4 py-1.5 rounded-lg transition-colors font-semibold shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          Тарифы
        </Link>
      </nav>
    </header>
  );
}