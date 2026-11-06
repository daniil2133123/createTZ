import Link from "next/link";
import { Terminal, ArrowRight, Sparkles, FileText, CheckCircle2, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-slate-200 font-sans relative overflow-hidden flex flex-col items-center">
      
      {/* Декоративное свечение на фоне */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-teal-500/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Уменьшили отступы для мобильных (px-4) и оставили px-6 для компа */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center pt-16 sm:pt-24 pb-16 sm:pb-20 w-full">
        
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 backdrop-blur-md">
            <Sparkles className="text-emerald-400 w-3 h-3 sm:w-4 sm:h-4" />
            <span className="text-xs sm:text-sm font-medium text-emerald-300">AI-Powered Tech Spec Generator</span>
          </div>
        </div>

        {/* Адаптивный заголовок: text-4xl на телефоне, text-7xl на компе. 
            <br className="hidden sm:block" /> убирает жесткий перенос строки на мобилках */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight break-words">
          Создай профессиональное <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">
            Техническое Задание
          </span> за 2 минуты
        </h1>

        {/* Текст на телефоне text-base, на компе text-xl */}
        <p className="text-base sm:text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto px-2">
          Забудь про долгие созвоны. Наш ИИ напишет ТЗ с User Story, критериями приемки и точной сметой. Готовый документ, который не стыдно отправить клиенту или инвестору.
        </p>

        {/* Кнопка на телефоне на всю ширину (w-full), на компе авто (sm:w-auto) */}
        <Link 
          href="/generate" 
          className="inline-flex items-center justify-center w-full sm:w-auto gap-2 sm:gap-3 bg-emerald-600 hover:bg-emerald-500 text-white px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)] hover:scale-105"
        >
          <Terminal size={20} className="sm:w-6 sm:h-6" /> 
          Перейти к генератору 
          <ArrowRight size={18} className="sm:w-5 sm:h-5" />
        </Link>

        {/* Блок преимуществ: mt-16 на мобилке, mt-32 на компе */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-16 sm:mt-32 text-left">
          <div className="bg-white/5 backdrop-blur-lg p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 border border-emerald-500/20">
              <Zap className="text-emerald-400 w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Смета и сроки</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">ИИ не просто пишет текст, он рассчитывает бюджет проекта и разбивает работу на этапы.</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-teal-500/10 rounded-2xl flex items-center justify-center mb-6 border border-teal-500/20">
              <FileText className="text-teal-400 w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">User Story & Gherkin</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">Строгая структура по методологиям. ИИ расписывает критерии приемки для каждого модуля.</p>
          </div>

          <div className="bg-white/5 backdrop-blur-lg p-6 sm:p-8 rounded-3xl border border-white/10 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 border border-blue-500/20">
              <CheckCircle2 className="text-blue-400 w-6 h-6" />
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white mb-2 sm:mb-3">Легкий экспорт</h3>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">Копируй текст, скачивай в Markdown или экспортируй в PDF в один клик.</p>
          </div>
        </div>

      </div>
    </main>
  );
}