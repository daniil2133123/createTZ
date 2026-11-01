"use client";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";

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
    if (res.ok) { 
      alert("Профиль обновлен!"); 
      setNewPassword(""); 
    } else {
      alert("Ошибка");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-slate-200 font-sans transition-colors">
      <Header />
      <main className="flex-1 w-full max-w-2xl mx-auto px-4 pt-12 pb-10">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8 transition-colors">Настройки профиля</h1>

        <div className="bg-white dark:bg-[#111111] p-8 rounded-3xl border border-gray-200 dark:border-white/5 space-y-8 transition-colors shadow-xl">
          
          {/* Блок личных данных */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Личные данные</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Email: <span className="text-gray-900 dark:text-gray-200 font-medium">{session?.user?.email}</span></p>
            
            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">Ваше Имя</label>
                <input 
                  type="text" 
                  placeholder="Иван Иванов" 
                  className="w-full p-4 bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 dark:text-white transition-all placeholder-gray-400 dark:placeholder-gray-600" 
                  onChange={e => setName(e.target.value)} 
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-wider">Новый пароль</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full p-4 bg-gray-50 dark:bg-[#050505] border border-gray-200 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 dark:text-white transition-all placeholder-gray-400 dark:placeholder-gray-600" 
                  onChange={e => setNewPassword(e.target.value)} 
                />
              </div>
              <button 
                type="submit" 
                disabled={loading} 
                className="mt-2 bg-orange-600 hover:bg-orange-500 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)] disabled:opacity-50"
              >
                {loading ? "Сохранение..." : "Сохранить изменения"}
              </button>
            </form>
          </div>

          <hr className="border-gray-200 dark:border-white/5" />

          {/* Блок баланса */}
          <div>
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Баланс</h2>
            <div className="bg-gray-50 dark:bg-[#050505] p-6 rounded-2xl border border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 transition-colors">
              <div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">Пополнение баланса</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">10 ₽ = 1 генерация</p>
              </div>
              <button 
                onClick={() => router.push("/pricing")} 
                className="w-full md:w-auto bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 text-gray-900 dark:text-white border border-gray-300 dark:border-white/10 font-semibold py-2.5 px-6 rounded-xl transition-all"
              >
                Перейти к тарифам
              </button>
            </div>
          </div>

          <hr className="border-gray-200 dark:border-white/5" />

          {/* Опасная зона (Кнопка выхода) */}
          <div>
            <h2 className="text-sm font-semibold text-red-500 mb-4 uppercase tracking-wider">Опасная зона</h2>
            <button 
              onClick={() => signOut({ callbackUrl: `${window.location.origin}/login` })} 
              className="w-full bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white border border-red-500/20 font-bold py-4 rounded-xl transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.1)] hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] flex justify-center items-center gap-2"
             >
              Выйти из аккаунта
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}