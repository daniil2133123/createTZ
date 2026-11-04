"use client";

export const dynamic = 'force-dynamic';

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserPlus, Loader2, ArrowRight, Terminal, ShieldCheck, ShieldAlert, Shield } from "lucide-react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState("AWAITING_INPUT...");
  const [errorMessage, setErrorMessage] = useState("");
  const router = useRouter();

  const getPasswordStrength = () => {
    if (!password) return { label: "Ожидание", color: "bg-zinc-700", width: "w-0", icon: null };
    if (password.length < 6) return { label: "Слабый", color: "bg-red-500", width: "w-1/3", icon: <ShieldAlert size={12} className="text-red-500" /> };
    if (password.length < 10) return { label: "Средний", color: "bg-yellow-500", width: "w-2/3", icon: <Shield size={12} className="text-yellow-500" /> };
    return { label: "Надежный", color: "bg-emerald-500", width: "w-full", icon: <ShieldCheck size={12} className="text-emerald-500" /> };
  };

  const strength = getPasswordStrength();

  useEffect(() => {
    if (loading) setStatusText("ENCRYPTING_DATA...");
    else if (password) setStatusText("VALIDATING_CREDENTIALS...");
    else if (email) setStatusText("AWAITING_PASSWORD...");
    else setStatusText("AWAITING_INPUT...");
  }, [email, password, loading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
    
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: { "Content-Type": "application/json" }
    });
    
    if (res.ok) {
      router.push("/login");
    } else {
      const data = await res.json();
      setErrorMessage(data.error || "Ошибка регистрации");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090b] px-4 py-8 font-sans relative overflow-hidden">
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-[420px] bg-[#0c0c0e] border border-white/10 rounded-2xl shadow-2xl relative z-10 overflow-hidden flex flex-col">
        
        {errorMessage && (
          <div className="bg-red-500/10 border-b border-red-500/20 px-4 py-3 text-red-400 text-xs text-center font-medium">
            {errorMessage}
          </div>
        )}

        <div className="bg-[#121214] px-4 py-3 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80"></div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <Terminal size={12} className="text-emerald-500" /> new_user_setup
          </div>
          <div className="w-10"></div>
        </div>

        <div className="p-8 pb-4">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-[#050505] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/10 shadow-inner">
              <UserPlus className="text-emerald-500 w-6 h-6" />
            </div>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 tracking-tight">
              Создать аккаунт
            </h1>
            <p className="text-zinc-500 text-sm mt-2">Присоединяйтесь к системе</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-mono text-sm group-focus-within:text-emerald-500 transition-colors">{`>`}</span>
              <input 
                type="email" 
                placeholder="Введите ваш email" 
                className="w-full p-3.5 pl-10 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-white transition-all text-sm font-mono placeholder:text-zinc-700" 
                onChange={e => setEmail(e.target.value)} required 
              />
            </div>

            <div>
              <div className="relative group">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600 font-mono text-sm group-focus-within:text-emerald-500 transition-colors">{`>`}</span>
                <input 
                  type="password" 
                  placeholder="Придумайте пароль" 
                  className="w-full p-3.5 pl-10 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-white transition-all text-sm font-mono placeholder:text-zinc-700" 
                  onChange={e => setPassword(e.target.value)} required 
                />
              </div>
              
              <div className="mt-2 flex items-center justify-between px-1">
                <div className="flex items-center gap-1.5">
                  {strength.icon}
                  <span className={`text-[10px] font-mono uppercase tracking-wider ${password ? 'text-zinc-400' : 'text-transparent'}`}>
                    {strength.label}
                  </span>
                </div>
                <div className="w-24 h-1 bg-zinc-800 rounded-full overflow-hidden">
                  <div className={`h-full transition-all duration-300 ${strength.color} ${strength.width}`}></div>
                </div>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 rounded-xl mt-4 transition-all flex justify-center items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.25)] disabled:opacity-50 text-sm"
            >
              {loading ? <Loader2 className="animate-spin w-4 h-4" /> : <><span>Зарегистрироваться</span> <ArrowRight size={16} /></>}
            </button>
          </form>
          
          <p className="text-center text-xs text-zinc-500 mt-6">
            Уже есть аккаунт? <Link href="/login" className="text-emerald-500 hover:text-emerald-400 font-medium transition-colors">Войти в систему</Link>
          </p>
        </div>

        <div className="bg-[#121214] px-4 py-2 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-zinc-600">
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${loading ? 'bg-yellow-500 animate-pulse' : 'bg-emerald-500'}`}></span>
            {statusText}
          </div>
          <div className="flex items-center gap-2">
            <span>AES-256</span>
          </div>
        </div>
      </div>
    </div>
  );
}