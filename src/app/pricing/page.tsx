"use client";
import { Header } from "@/components/Header";
import { useRouter } from "next/navigation";

export default function Pricing() {
  const router = useRouter();

  const plans = [
    { title: "Старт", credits: 10, price: 100, desc: "Для небольших тестов" },
    { title: "Профи", credits: 50, price: 500, desc: "Для фрилансеров", popular: true },
    { title: "Бизнес", credits: 150, price: 1500, desc: "Для веб-студий" },
  ];

  return (
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-slate-200 font-sans transition-colors">
      <Header />
      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pt-20 pb-10 text-center">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 transition-colors">Выберите подходящий тариф</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-12">Оплата происходит вручную по СБП или карте. Кредиты начисляются в течение 15 минут.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div key={plan.title} className={`bg-white dark:bg-[#111111] p-8 rounded-3xl border ${plan.popular ? 'border-orange-500 shadow-[0_0_30px_rgba(234,88,12,0.15)] relative' : 'border-gray-200 dark:border-white/10'} flex flex-col transition-colors`}>
              {plan.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">ПОПУЛЯРНЫЙ</span>}
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{plan.title}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">{plan.desc}</p>
              
              <div className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                {plan.price} ₽
              </div>
              
              <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-3 mb-8 flex-1 text-left">
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> {plan.credits} генераций ТЗ</li>
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> Экспорт в Markdown</li>
                <li className="flex items-center gap-2"><span className="text-orange-500">✓</span> История запросов</li>
              </ul>

              <button 
                onClick={() => router.push(`/payment?amount=${plan.price}&credits=${plan.credits}`)}
                className={`w-full py-3 rounded-xl font-bold transition-all ${plan.popular ? 'bg-orange-600 hover:bg-orange-500 text-white shadow-[0_0_15px_rgba(234,88,12,0.4)]' : 'bg-gray-100 dark:bg-white/5 hover:bg-gray-200 dark:hover:bg-white/10 text-gray-900 dark:text-white border border-gray-200 dark:border-white/10'}`}
              >
                Купить
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}