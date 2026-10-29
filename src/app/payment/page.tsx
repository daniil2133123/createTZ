"use client";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Header } from "@/components/Header";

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
  
  const [isPaid, setIsPaid] = useState(false);
  const [loading, setLoading] = useState(false);

  const credits = Math.floor(amount / 10);

  const handleConfirm = async () => {
    if (amount < 10) return alert("Минимальная сумма 10 рублей");
    setLoading(true);
    await fetch("/api/payment/request", { 
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount, credits })
    });
    setIsPaid(true);
    setLoading(false);
  };

  // Обработка ввода: убираем буквы и не даем вводить нули в начале
  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, ""); // Оставляем только цифры
    if (rawValue === "") {
      setAmount(0);
    } else {
      const cleanValue = parseInt(rawValue, 10); // Превращаем 010 в 10
      setAmount(cleanValue);
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center p-6">
      <div className="bg-white dark:bg-[#111111] p-8 rounded-3xl shadow-2xl border border-gray-200 dark:border-white/10 w-full max-w-md text-center transition-colors">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Пополнение баланса</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6">10 ₽ = 1 генерация ТЗ</p>

        {!isPaid ? (
          <>
            <div className="grid grid-cols-3 gap-2 mb-6">
              {[100, 500, 1500].map((val) => (
                <button 
                  key={val}
                  onClick={() => setAmount(val)}
                  className={`p-3 rounded-xl border ${amount === val ? 'bg-orange-50 border-orange-500 dark:bg-slate-700 dark:border-orange-500 text-orange-600 dark:text-white' : 'bg-gray-50 border-gray-200 dark:bg-[#050505] dark:border-white/5 dark:text-gray-400'} transition-all`}
                >
                  <div className="font-bold">{val} ₽</div>
                  <div className="text-xs opacity-70">{Math.floor(val/10)} ген.</div>
                </button>
              ))}
            </div>

            <div className="mb-6 text-left">
              <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Или введите свою сумму (₽)</label>
              <input 
                type="number" 
                value={amount === 0 ? "" : amount} // Если 0, показываем пустую строку, а не "0"
                onChange={handleAmountChange}
                className="w-full p-4 bg-gray-50 dark:bg-[#050505] border border-gray-300 dark:border-white/10 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none text-gray-900 dark:text-white text-lg font-bold transition-colors"
                min="10" step="10"
                placeholder="Введите сумму..."
              />
              <p className="text-right text-sm mt-2 text-orange-500 font-semibold">
                Вы получите {getCreditsText(credits)}
              </p>
            </div>

            <div className="bg-gray-50 dark:bg-[#050505] p-4 rounded-xl mb-6 border border-gray-200 dark:border-white/5 transition-colors">
              <img 
                src="/image.png" 
                alt="QR-код" 
                className="w-40 h-40 object-contain mx-auto mb-3 rounded-lg bg-white p-2" 
              />
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Переведите <b className="text-gray-900 dark:text-white">{amount} ₽</b> по QR-коду или на номер:<br/>
                <span className="font-bold text-gray-900 dark:text-white text-base">+7 918 039-79-64</span><br/>
                <span className="text-xs opacity-70">(Т-Банк)</span>
              </p>
            </div>

            <button 
              onClick={handleConfirm}
              disabled={loading || amount < 10}
              className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 shadow-[0_0_20px_rgba(234,88,12,0.3)]"
            >
              {loading ? "Отправка..." : `Я перевел(а) ${amount} ₽`}
            </button>
            <Link href="/pricing" className="block mt-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white text-sm transition-colors">
              Отмена
            </Link>
          </>
        ) : (
          <div className="py-10">
            <div className="text-5xl mb-4">⏳</div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Заявка отправлена!</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6 text-sm">
              Администратор проверит поступление {amount} ₽ и начислит вам {getCreditsText(credits)}.
            </p>
            <Link href="/" className="bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-900 dark:text-white font-bold py-3 px-6 rounded-xl transition-all inline-block">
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
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-slate-200 font-sans transition-colors">
      <Header />
      <Suspense fallback={<div className="flex-1 flex items-center justify-center text-gray-500">Загрузка...</div>}>
        <PaymentContent />
      </Suspense>
    </div>
  );
}