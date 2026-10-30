"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ email, password }),
      headers: { "Content-Type": "application/json" }
    });
    
    const data = await res.json();

    if (res.ok) {
      router.push("/login");
    } else {
      alert(`Ошибка: ${data.error}`); // Теперь мы увидим реальную причину
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050505] p-4">
      <form onSubmit={handleSubmit} className="bg-[#111111] border border-white/10 p-10 rounded-3xl shadow-2xl w-full max-w-md space-y-6">
        
        {/* Логотип и заголовок */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center justify-center gap-2 mb-2">
            <span className="w-5 h-5 rounded-full bg-orange-500 block shadow-[0_0_15px_rgba(234,88,12,0.6)]"></span> AI PM
          </h1>
          <p className="text-gray-400 text-sm">Создайте новый аккаунт</p>
        </div>
        
        {/* Поля ввода */}
        <div className="space-y-4">
          <input 
            type="email" 
            placeholder="Email" 
            className="w-full p-4 bg-transparent border-b border-white/10 focus:border-orange-500 outline-none text-white transition-colors placeholder-gray-600" 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
          <input 
            type="password" 
            placeholder="Пароль" 
            className="w-full p-4 bg-transparent border-b border-white/10 focus:border-orange-500 outline-none text-white transition-colors placeholder-gray-600" 
            onChange={e => setPassword(e.target.value)} 
            required 
          />
        </div>
        
        {/* Кнопка */}
        <button 
          type="submit" 
          className="w-full bg-orange-600 hover:bg-orange-500 text-white py-4 rounded-xl font-bold transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)] mt-2"
        >
          Зарегистрироваться
        </button>
        
        {/* Ссылка на вход */}
        <p className="text-center text-sm text-gray-500">
          Уже есть аккаунт? <Link href="/login" className="text-orange-500 hover:text-orange-400 font-medium transition-colors">Войти</Link>
        </p>
        
      </form>
    </div>
  );
}