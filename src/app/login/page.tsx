"use client";

export const dynamic = 'force-dynamic';

import { signIn } from "next-auth/react";
import { useState, Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  
  // Стейт для хранения ошибки, чтобы она не пропадала при очистке URL
  const [displayError, setDisplayError] = useState<string | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  // Логика очистки URL от ошибки
  useEffect(() => {
    if (error) {
      setDisplayError(error); // Запоминаем ошибку для показа
      router.replace("/login"); // Мгновенно очищаем URL от ?error=...
    }
  }, [error, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setDisplayError(null); // Убираем старую ошибку перед новым входом
    
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) {
      setDisplayError("ОШИБКА ДОСТУПА: Неверный email или пароль");
      setLoading(false);
    } else {
      router.push("/");
      router.refresh();
    }
  };

  // Универсальная функция для кнопок OAuth
  const handleOAuth = (provider: string) => {
    setDisplayError(null); // Убираем ошибку с экрана перед новым входом
    signIn(provider, { callbackUrl: "/" });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 py-8 font-sans relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[420px] bg-[#0c0c0e] border border-white/10 rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col">
        
        {displayError && (
          <div className="bg-red-500/10 border-b border-red-500/20 px-4 py-3 text-red-400 text-xs text-center font-medium animate-in fade-in slide-in-from-top-2">
            {displayError === "OAuthAccountNotLinked" 
              ? "Этот email уже зарегистрирован другим способом. Войдите через пароль." 
              : displayError === "EmailNotVerified"
              ? "Пожалуйста, подтвердите вашу почту."
              : displayError}
          </div>
        )}

        <div className="bg-[#121214] px-4 py-3.5 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <span className="text-emerald-500">{`>_`}</span> auth_terminal
          </div>
          <div className="w-10"></div>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 tracking-tight">
              Вход в систему
            </h1>
            <p className="text-zinc-500 text-sm mt-2">Авторизуйтесь для доступа к проектам</p>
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
              {loading ? "Загрузка..." : "Войти в систему"}
            </button>
          </form>

          <div className="relative flex items-center justify-center mb-6">
            <div className="absolute border-t border-white/5 w-full"></div>
            <span className="bg-[#0c0c0e] px-3 text-[10px] font-mono text-zinc-600 uppercase relative z-10">Или через</span>
          </div>

          <div className="flex flex-col gap-3">
            <button onClick={() => handleOAuth("yandex")} className="flex items-center justify-center gap-3 py-3 rounded-xl bg-[#121214] hover:bg-white/5 border border-white/5 text-zinc-200 font-medium transition-all text-sm w-full">
              <span className="text-[#FC3F1D] font-bold text-lg">Я</span> Продолжить с Яндекс
            </button>
            <button onClick={() => handleOAuth("google")} className="flex items-center justify-center gap-3 py-3 rounded-xl bg-[#121214] hover:bg-white/5 border border-white/5 text-zinc-200 font-medium transition-all text-sm w-full">
               <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Продолжить с Google
            </button>
            <button onClick={() => handleOAuth("github")} className="flex items-center justify-center gap-3 py-3 rounded-xl bg-[#121214] hover:bg-white/5 border border-white/5 text-zinc-200 font-medium transition-all text-sm w-full">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              Продолжить с GitHub
            </button>
          </div>
          
          <p className="text-center text-xs text-zinc-500 mt-8 border-t border-white/5 pt-6">
            Нет аккаунта? <Link href="/register" className="text-emerald-500 hover:text-emerald-400 font-medium transition-colors">Создать</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#09090b] text-emerald-500">Загрузка...</div>}>
      <LoginForm />
    </Suspense>
  );
}