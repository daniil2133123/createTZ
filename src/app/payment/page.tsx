"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CreditCard, CheckCircle2, ChevronLeft, ShieldCheck, Loader2, Hourglass } from "lucide-react";

// Функция для правильного склонения слова "генерация"
function getCreditsText(num: number) {
  const lastDigit = num % 10;
  const lastTwoDigits = num % 100;
  
  if (lastTwoDigits >= 11 && lastTwoDigits <= 14) return `${num} генераций`;
  if (lastDigit === 1) return `${num} генерация`;
  if (lastDigit >= 2 && lastDigit <= 4) return `${num} генерации`;
  return `${num} генераций`;
}

function PaymentContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialAmount = Number(searchParams.get("amount")) || 500;
  const [amount, setAmount] = useState<number>(initialAmount);
  const [loading, setLoading] = useState(false);
  const [isPaid, setIsPaid] = useState(false); // Состояние успешной заявки

  const credits = Math.floor(amount / 10);

  const handleConfirm = async () => {
    if (amount < 10) return alert("Минимальная сумма 10 рублей");
    setLoading(true);
    try {
      await fetch("/api/payment/request", { 
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, credits })
      });
      setIsPaid(true); // Показываем экран успеха
    } catch (error) {
      alert("Ошибка сети");
    } finally {
      setLoading(false);
    }
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    if (rawValue === "") {
      setAmount(0);
    } else {
      const cleanValue = parseInt(rawValue, 10);
      setAmount(cleanValue);
    }
  };

  return (
    <main className="w-full max-w-lg mx-auto px-4 pt-12 pb-20 relative z-10">
      
      {!isPaid && (
        <Link href="/pricing" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-8 text-sm font-medium">
          <ChevronLeft size={16} /> Вернуться к тарифам
        </Link>
      )}

      <div className="bg-[#121214] p-8 rounded-3xl shadow-2xl border border-white/10 relative overflow-hidden">
        
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-emerald-500/10 blur-[80px] rounded-full pointer-events-none"></div>

        {!isPaid ? (
          <>
            <div className="text-center mb-8 relative z-10">
              <div className="w-16 h-16 bg-[#050505] border border-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
                <CreditCard className="text-emerald-500 w-8 h-8" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Пополнение баланса</h1>
              <p className="text-sm text-zinc-400">1 генерация = 10 ₽</p>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="grid grid-cols-3 gap-3">
                {[100, 500, 1500].map((val) => (
                  <button 
                    key={val}
                    onClick={() => setAmount(val)}
                    className={`p-3 rounded-xl border transition-all duration-200 ${
                      amount === val 
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.15)]' 
                        : 'bg-[#050505] border-white/10 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    <div className="font-bold text-sm">{val} ₽</div>
                    <div className="text-[10px] opacity-70 mt-1">{Math.floor(val/10)} ген.</div>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-500 mb-2 uppercase tracking-wider">Или введите свою сумму (₽)</label>
                <div className="relative">
                  <input 
                    type="number" 
                    value={amount === 0 ? "" : amount}
                    onChange={handleAmountChange}
                    className="w-full p-4 bg-[#050505] border border-white/10 rounded-xl focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-white text-lg font-bold transition-all placeholder:text-zinc-700"
                    min="10" step="10"
                    placeholder="Введите сумму..."
                  />
                </div>
                <p className="text-right text-sm mt-2 text-emerald-500 font-medium">
                  Вы получите {getCreditsText(credits)}
                </p>
              </div>

              <div className="bg-[#050505] p-6 rounded-2xl border border-white/5 flex flex-col items-center text-center">
                <div className="bg-white p-3 rounded-2xl mb-4 shadow-lg">
                  <img src="/image.png" alt="QR-код" className="w-40 h-40 object-contain" />
                </div>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Отсканируйте QR-код в приложении банка или переведите<br/>
                  <b className="text-white text-lg mt-1 inline-block">{amount} ₽</b> на номер:<br/>
                  <span className="font-bold text-white text-base tracking-wider mt-1 inline-block">+7 918 039-79-64</span><br/>
                  <span className="text-xs text-zinc-500">(Т-Банк, Даниил Л.)</span>
                </p>
              </div>

              <button 
                onClick={handleConfirm}
                disabled={loading || amount < 10}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(16,185,129,0.2)] flex justify-center items-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={18} /> : <><CheckCircle2 size={18} /> Я перевел(а) {amount} ₽</>}
              </button>
              
              <div className="flex items-center justify-center gap-2 text-[10px] text-zinc-500 mt-4">
                <ShieldCheck size={12} /> Безопасная ручная проверка платежей
              </div>
            </div>
          </>
        ) : (
          /* ЭКРАН УСПЕХА - ТЕПЕРЬ В ТЕМНОЙ ТЕМЕ */
          <div className="py-10 text-center relative z-10 animate-in fade-in zoom-in duration-300">
            <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_30px_rgba(16,185,129,0.2)]">
              <Hourglass className="text-emerald-400 w-10 h-10 animate-pulse" />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-3">Заявка отправлена!</h2>
            <p className="text-zinc-400 mb-8 text-sm leading-relaxed max-w-sm mx-auto">
              Администратор проверит поступление <b className="text-white">{amount} ₽</b> и начислит вам <b className="text-white">{getCreditsText(credits)}</b> в течение 15 минут.
            </p>
            
            <Link 
              href="/" 
              className="bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold py-3 px-8 rounded-xl transition-all inline-flex items-center gap-2"
            >
              Вернуться на главную
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default function Payment() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-[#09090b] text-emerald-500 font-mono text-sm">
        <Loader2 className="animate-spin mr-2" size={16} /> ЗАГРУЗКА_МОДУЛЯ_ОПЛАТЫ...
      </div>
    }>
      <PaymentContent />
    </Suspense>
  );
}