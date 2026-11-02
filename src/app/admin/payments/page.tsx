"use client";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ShieldCheck, CheckCircle2, Loader2, Inbox, CreditCard } from "lucide-react";

export default function AdminPayments() {
  const { status } = useSession();
  const router = useRouter();
  
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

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
      
      <div className="mb-10 border-b border-white/10 pb-6 flex items-center gap-3">
        <ShieldCheck className="text-emerald-500 w-8 h-8" />
        <div>
          <h1 className="text-3xl font-bold text-white">Админ-панель</h1>
          <p className="text-zinc-400 text-sm mt-1">Подтверждение ручных платежей по СБП.</p>
        </div>
      </div>

      {requests.length === 0 ? (
        <div className="text-center p-16 bg-[#121214] rounded-3xl border border-white/5 shadow-2xl">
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