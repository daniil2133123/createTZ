"use client";

export const dynamic = 'force-dynamic';

import { signIn } from "next-auth/react";
import { useState, Suspense } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Terminal, Loader2, ArrowRight } from "lucide-react";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) {
      alert("ОШИБКА: Неверный email или пароль");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 py-8 font-sans relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[420px] bg-[#0c0c0e] border border-white/10 rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col">
        
        <div className="bg-[#121214] px-4 py-3.5 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <Terminal size={12} className="text-emerald-500" /> auth_terminal
          </div>
          <div className="w-10"></div>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 tracking-tight">
              Вход в систему
            </h1>
            <p className="text-zinc-500 text-sm mt-2">Авторизуйтесь для доступа</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 mb-8">
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-mono text-sm group-focus-within:text-emerald-500 transition-colors">{`>`}</span>
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full p-3.5 pl-10 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-white transition-all text-sm font-mono placeholder:text-zinc-700" 
                onChange={e => setEmail(e.target.value)} required 
              />
            </div>
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-mono text-sm group-focus-within:text-emerald-500 transition-colors">{`>`}</span>
              <input 
                type="password" 
                placeholder="Пароль" 
                className="w-full p-3.5 pl-10 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-white transition-all text-sm font-mono placeholder:text-zinc-700" 
                onChange={e => setPassword(e.target.value)} required 
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl mt-2 transition-all flex justify-center items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)] disabled:opacity-50 text-sm"
            >
              {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <><span>Войти</span> <ArrowRight size={16} /></>}
            </button>
          </form>
          
          <p className="text-center text-xs text-zinc-500 mt-6 border-t border-white/5 pt-6">
            Нет аккаунта? <Link href="/register" className="text-emerald-500 hover:text-emerald-400 font-medium transition-colors">Создать</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#09090b] text-emerald-500"><Loader2 className="animate-spin w-8 h-8" /></div>}>
      <LoginForm />
    </Suspense>
  );
}