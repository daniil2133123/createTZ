"use client";
import { useRouter } from "next/navigation";
import { Check, Zap, Rocket, Building } from "lucide-react";

export default function Pricing() {
  const router = useRouter();

  const plans = [
    { 
      title: "Старт", 
      credits: 25, 
      price: 199, 
      desc: "Для быстрой проверки гипотез", 
      icon: <Zap size={24} className="text-zinc-400 mb-4" />,
      features: ["25 генераций ТЗ", "Экспорт в Markdown", "История запросов"] 
    },
    { 
      title: "Профи", 
      credits: 100, 
      price: 499, 
      desc: "Для фрилансеров и небольших команд", 
      popular: true,
      icon: <Rocket size={24} className="text-emerald-400 mb-4" />,
      features: ["100 генераций ТЗ", "Приоритетная очередь", "История без ограничений"] 
    },
    { 
      title: "Бизнес", 
      credits: 250, 
      price: 990, 
      desc: "Для веб-студий и агентств", 
      icon: <Building size={24} className="text-zinc-400 mb-4" />,
      features: ["250 генераций ТЗ", "Доступ для команды", "Генерация сложных архитектур"] 
    },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-16 pb-20 relative z-10">
      
      <div className="text-center mb-16">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Выберите <span className="text-emerald-500">мощность</span>
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Масштабируйте разработку с помощью ИИ. Оплата по СБП, кредиты начисляются моментально.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {plans.map((plan) => (
          <div 
            key={plan.title} 
            className={`bg-[#121214] p-8 rounded-3xl border flex flex-col relative transition-all duration-300 hover:-translate-y-2 ${
              plan.popular 
                ? 'border-emerald-500/50 shadow-[0_0_40px_rgba(16,185,129,0.15)] ring-1 ring-emerald-500/50' 
                : 'border-white/10 hover:border-white/20'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-[#09090b] text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                ВЫБОР ПРОФЕССИОНАЛОВ
              </div>
            )}
            
            {plan.icon}
            <h3 className="text-xl font-bold text-white mb-1">{plan.title}</h3>
            <p className="text-sm text-zinc-500 mb-6">{plan.desc}</p>
            
            <div className="text-5xl font-bold text-white mb-2">
              {plan.price} <span className="text-2xl text-zinc-500 font-normal">₽</span>
            </div>
            <p className="text-emerald-500/80 text-sm font-medium mb-8">
              за {plan.credits} генераций
            </p>
            
            <ul className="space-y-4 mb-8 flex-1">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-zinc-300">
                  <Check size={18} className="text-emerald-500 shrink-0 mt-0.5" /> 
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button 
              onClick={() => router.push(`/payment?amount=${plan.price}&credits=${plan.credits}`)}
              className={`w-full py-4 rounded-xl font-bold transition-all text-base ${
                plan.popular 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]' 
                  : 'bg-[#09090b] hover:bg-white/5 text-white border border-white/10'
              }`}
            >
              Активировать
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}