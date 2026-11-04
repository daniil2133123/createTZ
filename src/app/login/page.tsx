"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Terminal, Loader2, ArrowRight, Github } from "lucide-react";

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
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] p-4 font-sans relative overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md bg-[#121214] border border-white/10 p-8 rounded-2xl shadow-2xl relative z-10">
        
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#050505] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10 shadow-inner">
            <Terminal className="text-emerald-500 w-8 h-8" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Вход в систему</h1>
          <p className="text-zinc-500 text-sm mt-2">Авторизуйтесь для доступа к проектам</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full p-4 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-white transition-all text-sm" 
              onChange={e => setEmail(e.target.value)} required 
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Пароль" 
              className="w-full p-4 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-white transition-all text-sm" 
              onChange={e => setPassword(e.target.value)} required 
            />
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl mt-2 transition-all flex justify-center items-center gap-2 shadow-[0_0_15px_rgba(16,185,129,0.2)] disabled:opacity-50"
          >
            {loading ? <Loader2 className="animate-spin w-5 h-5" /> : <><span>Войти</span> <ArrowRight size={18} /></>}
          </button>
        </form>

        <div className="relative flex items-center justify-center mb-6">
          <div className="absolute border-t border-white/10 w-full"></div>
          <span className="bg-[#121214] px-4 text-xs text-zinc-500 uppercase relative z-10">Или через</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button onClick={() => signIn("yandex", { callbackUrl: "/" })} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#FC3F1D] hover:bg-[#E03717] text-white font-medium transition-all text-sm">
            Яндекс
          </button>
          <button onClick={() => signIn("vk", { callbackUrl: "/" })} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#0077FF] hover:bg-[#0066DD] text-white font-medium transition-all text-sm">
            ВКонтакте
          </button>
          <button onClick={() => signIn("google", { callbackUrl: "/" })} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white hover:bg-gray-100 text-black font-medium transition-all text-sm">
            Google
          </button>
          <button onClick={() => signIn("github", { callbackUrl: "/" })} className="flex items-center justify-center gap-2 py-3 rounded-xl bg-[#24292e] hover:bg-[#1b1f23] text-white font-medium transition-all text-sm">
            <Github size={18} /> GitHub
          </button>
        </div>
        
        <p className="text-center text-sm text-zinc-500 mt-8">
          Нет аккаунта? <Link href="/register" className="text-emerald-500 hover:text-emerald-400 font-medium">Создать</Link>
        </p>
      </div>
    </div>
  );
}