"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Terminal, Loader2, ArrowRight } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", { email, password, redirect: false });
    
    if (res?.error) {
      alert("ОШИБКА ДОСТУПА: Неверный email или пароль");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh(); // <--- ВОТ ЭТА СТРОЧКА ЗАСТАВИТ NEXT.JS ОБНОВИТЬ СЕССИЮ И СНЯТЬ ЗАВИСАНИЕ
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] p-4 font-mono relative overflow-hidden">
      {/* Декоративные элементы фона */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <form onSubmit={handleSubmit} className="w-full max-w-md bg-[#121214] border border-emerald-500/20 p-8 rounded-2xl shadow-[0_0_50px_rgba(16,185,129,0.1)] relative z-10">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/30">
            <Terminal className="text-emerald-500 w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-widest">SYSTEM_LOGIN</h1>
          <p className="text-emerald-500/60 text-xs mt-2">Ожидание авторизации...</p>
        </div>

        <div className="space-y-5">
          <div>
            <label className="block text-xs text-emerald-500/80 mb-2 uppercase tracking-wider">Email_Address</label>
            <input 
              type="email" 
              placeholder="admin@system.local" 
              className="w-full p-4 bg-[#09090b] border border-white/10 rounded-lg focus:border-emerald-500 outline-none text-white transition-all text-sm" 
              onChange={e => setEmail(e.target.value)} required 
            />
          </div>
          <div>
            <label className="block text-xs text-emerald-500/80 mb-2 uppercase tracking-wider">Password_Hash</label>
            <input 
              type="password" 
              placeholder="••••••••••••" 
              className="w-full p-4 bg-[#09090b] border border-white/10 rounded-lg focus:border-emerald-500 outline-none text-white transition-all text-sm" 
              onChange={e => setPassword(e.target.value)} required 
            />
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg mt-8 transition-all flex justify-center items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50"
        >
          {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><span>ВОЙТИ В СИСТЕМУ</span> <ArrowRight size={18} /></>}
        </button>
        
        <div className="mt-6 text-center text-xs text-slate-500">
          Нет доступа? <Link href="/register" className="text-emerald-400 hover:text-emerald-300 transition-colors">Запросить аккаунт</Link>
        </div>
      </form>
    </div>
  );
}