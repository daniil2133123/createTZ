"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ShieldCheck, CheckCircle2, Loader2, Inbox, CreditCard, Users, FileText, Banknote } from "lucide-react";

export default function AdminPayments() {
  const { status } = useSession();
  const router = useRouter();
  
  const [requests, setRequests] = useState<any[]>([]);
  const [stats, setStats] = useState({ users: 0, generations: 0, revenue: 0 });
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      const resRequests = await fetch("/api/payment/pending");
      if (resRequests.ok) {
        const data = await resRequests.json();
        setRequests(data);
      }

      const resStats = await fetch("/api/admin/stats");
      if (resStats.ok) {
        const statsData = await resStats.json();
        setStats(statsData);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
    if (status === "authenticated") fetchData();
  }, [status, router]);

  const handleApprove = async (id: string) => {
    setProcessing(id);
    try {
      const res = await fetch("/api/payment/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: id }),
      });
      if (res.ok) {
        setRequests(requests.filter((r) => r.id !== id));
        fetchData(); // Обновляем статистику
      } else {
        alert("Ошибка при подтверждении");
      }
    } catch (e) {
      alert("Ошибка сети");
    } finally {
      setProcessing(null);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-[#09090b] flex items-center justify-center text-emerald-500">
      <Loader2 className="animate-spin w-8 h-8" />
    </div>
  );

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-12 pb-20 relative z-10">
      
      <div className="mb-8 border-b border-white/10 pb-6 flex items-center gap-3">
        <ShieldCheck className="text-emerald-500 w-8 h-8" />
        <div>
          <h1 className="text-3xl font-bold text-white">Админ-панель</h1>
          <p className="text-zinc-400 text-sm mt-1">Управление пользователями и платежами.</p>
        </div>
      </div>

      {/* РЕАЛЬНАЯ СТАТИСТИКА */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-[#121214] border border-white/10 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Пользователи</p>
            <p className="text-2xl font-bold text-white">{stats.users}</p>
          </div>
        </div>

        <div className="bg-[#121214] border border-white/10 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <FileText size={24} />
          </div>
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Сгенерировано ТЗ</p>
            <p className="text-2xl font-bold text-emerald-400">{stats.generations}</p>
          </div>
        </div>

        <div className="bg-[#121214] border border-white/10 p-6 rounded-2xl flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-400">
            <Banknote size={24} />
          </div>
          <div>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Выручка</p>
            <p className="text-2xl font-bold text-white">{stats.revenue} ₽</p>
          </div>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Новые заявки на оплату</h2>

      {requests.length === 0 ? (
        <div className="text-center p-16 bg-[#121214] rounded-2xl border border-white/5 shadow-2xl">
          <Inbox className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">Нет новых заявок</h2>
          <p className="text-zinc-500 text-sm">Все платежи обработаны. Ожидайте поступления новых.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {requests.map((req) => (
            <div key={req.id} className="bg-[#121214] p-6 rounded-2xl border border-emerald-500/20 shadow-[0_0_20px_rgba(16,185,129,0.05)] flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-all hover:border-emerald-500/40">
              <div>
                <p className="text-[10px] font-mono text-emerald-500 mb-2 tracking-wider uppercase">
                  {new Date(req.createdAt).toLocaleString("ru-RU")}
                </p>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <CreditCard size={18} className="text-zinc-400" /> 
                  {req.amount} ₽ 
                  <span className="text-sm font-normal text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">+{req.creditsToAdd} генераций</span>
                </h3>
                <p className="text-sm text-zinc-400 mt-2">Email: <span className="text-zinc-200">{req.user.email}</span></p>
              </div>
              
              <button
                onClick={() => handleApprove(req.id)}
                disabled={processing === req.id}
                className="w-full md:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {processing === req.id ? (
                  <><Loader2 className="animate-spin" size={18} /> Зачисление...</>
                ) : (
                  <><CheckCircle2 size={18} /> Подтвердить оплату</>
                )}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}