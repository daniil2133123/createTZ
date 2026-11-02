"use client";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
// Переименовали иконку Settings в SettingsIcon
import { Settings as SettingsIcon, LogOut, ShieldAlert } from "lucide-react"; 

export default function Settings() {
  const { data: session } = useSession();
  const [name, setName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const res = await fetch("/api/user/update", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, newPassword }),
    });
    if (res.ok) { alert("Профиль обновлен!"); setNewPassword(""); }
    else alert("Ошибка");
    setLoading(false);
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-4 pt-16 pb-20 relative z-10">
      
      <div className="mb-10 border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          {/* Используем новое имя иконки здесь */}
          <SettingsIcon className="text-emerald-500 w-8 h-8" /> 
          Настройки профиля
        </h1>
        <p className="text-zinc-400 text-sm mt-2">Управление вашим аккаунтом и балансом.</p>
      </div>

      <div className="bg-[#121214] p-8 rounded-3xl border border-white/10 shadow-2xl space-y-8">
        
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Личные данные</h2>
          <p className="text-sm text-zinc-500 mb-6">Email: <span className="text-zinc-300 font-medium">{session?.user?.email}</span></p>
          
          <form onSubmit={handleUpdate} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">Ваше Имя</label>
              <input 
                type="text" 
                placeholder="Иван Иванов" 
                className="w-full p-4 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-zinc-200 transition-all placeholder:text-zinc-700" 
                onChange={e => setName(e.target.value)} 
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">Новый пароль</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full p-4 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none text-zinc-200 transition-all placeholder:text-zinc-700" 
                onChange={e => setNewPassword(e.target.value)} 
              />
            </div>
            <button 
              type="submit" 
              disabled={loading} 
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] disabled:opacity-50"
            >
              {loading ? "Сохранение..." : "Сохранить изменения"}
            </button>
          </form>
        </div>

        <hr className="border-white/10" />

        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Баланс</h2>
          <div className="bg-[#050505] p-6 rounded-2xl border border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="font-bold text-white text-lg">Пополнение баланса</h3>
              <p className="text-sm text-zinc-500 mt-1">10 ₽ = 1 генерация</p>
            </div>
            <button 
              onClick={() => router.push("/pricing")} 
              className="w-full md:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 font-semibold py-2.5 px-6 rounded-xl transition-all"
            >
              Перейти к тарифам
            </button>
          </div>
        </div>

        <hr className="border-white/10" />

        <div>
          <h2 className="text-sm font-semibold text-red-500 mb-4 uppercase tracking-wider flex items-center gap-2">
            <ShieldAlert size={16} /> Опасная зона
          </h2>
          <button 
            onClick={() => signOut({ callbackUrl: "/login" })} 
            className="w-full md:w-auto bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 font-bold py-3 px-6 rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <LogOut size={18} /> Выйти из аккаунта
          </button>
        </div>
      </div>
    </div>
  );
}