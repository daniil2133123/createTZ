"use client";
import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [formData, setFormData] = useState({ niche: "", goal: "", audience: "", specialRequests: "" });
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  if (status === "loading") return <p className="text-center mt-20 text-xl font-semibold text-gray-900 dark:text-white transition-colors">Загрузка...</p>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.result) setResult(data.result);
      else alert(data.error || "Ошибка");
    } catch (error) {
      alert("Ошибка сети");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-slate-200 font-sans transition-colors duration-300">
      <Header />
      
      <main className="flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-10 w-full max-w-4xl mx-auto">
        {!result ? (
          <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center mb-10">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4 tracking-tight transition-colors">
                Составить техническое задание <br className="hidden md:block"/> на сайт или приложение
              </h1>
              <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl mx-auto transition-colors">
                Опишите задачу — ассистент соберёт техническое задание по структуре: цели, требования, сроки и критерии приёмки.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white dark:bg-[#111111] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden focus-within:border-orange-500/50 transition-colors duration-300">
              <div className="p-6 space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-1 opacity-70">🏢</span>
                  <input placeholder="Сфера бизнеса (например, доставка экотоваров)" className="w-full bg-transparent text-gray-900 dark:text-white text-lg placeholder-gray-400 dark:placeholder-gray-600 transition-colors" onChange={(e) => setFormData({...formData, niche: e.target.value})} required />
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-1 opacity-70">🎯</span>
                  <input placeholder="Главная цель (например, продажи, сбор заявок)" className="w-full bg-transparent text-gray-900 dark:text-white text-lg placeholder-gray-400 dark:placeholder-gray-600 transition-colors" onChange={(e) => setFormData({...formData, goal: e.target.value})} required />
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-1 opacity-70">👥</span>
                  <input placeholder="Целевая аудитория" className="w-full bg-transparent text-gray-900 dark:text-white text-lg placeholder-gray-400 dark:placeholder-gray-600 transition-colors" onChange={(e) => setFormData({...formData, audience: e.target.value})} required />
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-xl mt-1 opacity-70">✨</span>
                  <textarea placeholder="Особые пожелания (необязательно)" className="w-full bg-transparent text-gray-900 dark:text-white text-lg placeholder-gray-400 dark:placeholder-gray-600 resize-none h-20 transition-colors" onChange={(e) => setFormData({...formData, specialRequests: e.target.value})} />
                </div>
              </div>
              <div className="bg-gray-50 dark:bg-[#0a0a0a] px-6 py-4 border-t border-gray-200 dark:border-white/5 flex justify-between items-center transition-colors">
                <div className="text-xs text-gray-500 flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> GigaChat AI готов</div>
                <button type="submit" disabled={loading} className="bg-orange-600 hover:bg-orange-500 text-white font-semibold px-6 py-2.5 rounded-lg shadow-[0_0_20px_rgba(234,88,12,0.3)] transition-all disabled:opacity-50 flex items-center gap-2">
                  {loading ? "Генерация..." : "Отправить"} {!loading && <span>→</span>}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="w-full bg-white dark:bg-[#111111] border border-gray-200 dark:border-white/10 rounded-2xl shadow-2xl overflow-hidden transition-colors">
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 dark:border-white/5 bg-gray-50 dark:bg-black/20 transition-colors">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center gap-2"><span className="text-green-500">✓</span> ТЗ готово</h2>
              <button onClick={() => setResult("")} className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors">Создать новое</button>
            </div>
            <div className="p-8 prose dark:prose-invert prose-orange max-w-none text-gray-800 dark:text-gray-300 transition-colors"><ReactMarkdown>{result}</ReactMarkdown></div>
          </div>
        )}
      </main>
    </div>
  );
}