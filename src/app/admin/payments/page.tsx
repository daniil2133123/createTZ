"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";

export default function AdminPayments() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  // Загружаем заявки
  const fetchRequests = async () => {
    try {
      const res = await fetch("/api/payment/pending");
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") fetchRequests();
  }, [status, router]);

  // Подтверждаем оплату
  const handleApprove = async (id: string) => {
    setProcessing(id);
    try {
      const res = await fetch("/api/payment/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: id }),
      });
      if (res.ok) {
        // Убираем заявку из списка
        setRequests(requests.filter((r) => r.id !== id));
      } else {
        alert("Ошибка при подтверждении");
      }
    } catch (e) {
      alert("Ошибка сети");
    } finally {
      setProcessing(null);
    }
  };

  if (loading) return <div className="min-h-screen bg-[#050505] flex items-center justify-center text-white">Загрузка...</div>;

  return (
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-slate-200 font-sans transition-colors">
      <Header />
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-12 pb-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Админ-панель: Заявки на оплату</h1>
          <p className="text-gray-500 dark:text-gray-400">Здесь появляются все, кто нажал «Я перевел(а)».</p>
        </div>

        {requests.length === 0 ? (
          <div className="text-center p-10 bg-white dark:bg-[#111111] rounded-2xl border border-gray-200 dark:border-white/5">
            <p className="text-gray-500 dark:text-gray-400">Нет новых заявок на оплату.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map((req) => (
              <div key={req.id} className="bg-white dark:bg-[#111111] p-6 rounded-2xl border border-gray-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors">
                <div>
                  <p className="text-xs text-orange-500 font-medium mb-1 uppercase tracking-wider">
                    {new Date(req.createdAt).toLocaleString("ru-RU")}
                  </p>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                    {req.amount} ₽ <span className="text-sm font-normal text-gray-500">({req.creditsToAdd} генераций)</span>
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email: {req.user.email}</p>
                </div>
                
                <button
                  onClick={() => handleApprove(req.id)}
                  disabled={processing === req.id}
                  className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-6 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.3)] disabled:opacity-50"
                >
                  {processing === req.id ? "Зачисление..." : "Подтвердить оплату"}
                </button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
} 