"use client";
import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Terminal, Loader2, Play, Maximize2, Minimize2, Cpu, Settings2, Activity, Sparkles, ChevronRight, CheckCircle2, FastForward } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [skipAnimation, setSkipAnimation] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const [formData, setFormData] = useState({ niche: "", goal: "", audience: "", specialRequests: "" });
  const { status } = useSession();
  const router = useRouter();
  const terminalRef = useRef<HTMLDivElement>(null);
  const expandedTerminalRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);
  
  useEffect(() => {
    if (!result) { setDisplayedText(""); return; }
    if (skipAnimation) { setDisplayedText(result); setIsTyping(false); return; }
    
    let currentIndex = 0;
    setDisplayedText("");
    setIsTyping(true);

    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + result[currentIndex]);
      currentIndex++;
      if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      if (expandedTerminalRef.current) expandedTerminalRef.current.scrollTop = expandedTerminalRef.current.scrollHeight;
      
      if (currentIndex >= result.length) { clearInterval(interval); setIsTyping(false); }
    }, 10);

    return () => clearInterval(interval);
  }, [result, skipAnimation]);

  if (status === "loading") return <div className="min-h-screen flex items-center justify-center text-emerald-500 bg-[#09090b]"><Loader2 className="animate-spin w-10 h-10" /></div>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setResult(""); setSkipAnimation(false);
    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(formData) });
      const data = await res.json();
      if (data.result) setResult(data.result);
      else alert(data.error || "Ошибка");
    } catch (error) { alert("Ошибка сети"); } finally { setLoading(false); }
  };

  const handleTerminalClick = () => {
    // На мобильных (ширина < 1024) модалка не открывается при клике
    if (window.innerWidth < 1024) return;
    
    if (isTyping) { setSkipAnimation(true); return; }
    const selection = window.getSelection()?.toString();
    if (selection) { window.getSelection()?.removeAllRanges(); return; }
    if (displayedText) { setIsExpanded(true); }
  };

  return (
    <main className="min-h-screen p-4 md:p-8 font-sans relative z-10 flex flex-col justify-center bg-[#09090b] overflow-hidden">
      
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-emerald-500/5 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1400px] w-full mx-auto relative z-10">
        
        {/* Заголовок */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              <Sparkles className="text-emerald-500 w-8 h-8" />
              AI Project Architect
            </h1>
            <p className="text-zinc-400 text-sm mt-2">Интеллектуальное проектирование технических заданий.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
            <Activity size={14} className="animate-pulse" /> Система готова
          </div>
        </div>

        {/* Split Screen */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:h-[calc(100vh-200px)] lg:min-h-[600px]">
          
          {/* ЛЕВАЯ ПАНЕЛЬ (Форма) */}
          <div className="relative bg-[#0c0c0e] border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            
            <div className="bg-[#121214] px-6 py-3.5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings2 size={16} className="text-emerald-500" />
                <span className="text-sm font-semibold text-zinc-200">Параметры проекта</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono">
                <CheckCircle2 size={12} className="text-emerald-500" /> READY
              </div>
            </div>
            
            <div className="p-5 md:p-6 flex-1 flex flex-col lg:overflow-y-auto custom-scrollbar">
              <form onSubmit={handleSubmit} className="h-full flex flex-col">
                
                <div className="space-y-4 flex-1">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">01. Сфера бизнеса</label>
                    <input 
                      placeholder="Например: SaaS, E-commerce..." 
                      className="w-full p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600" 
                      onChange={(e) => setFormData({...formData, niche: e.target.value})} required 
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">02. Главная цель</label>
                    <input 
                      placeholder="Например: Увеличение конверсии..." 
                      className="w-full p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600" 
                      onChange={(e) => setFormData({...formData, goal: e.target.value})} required 
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">03. Целевая аудитория</label>
                    <input 
                      placeholder="Например: B2B, Enterprise..." 
                      className="w-full p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600" 
                      onChange={(e) => setFormData({...formData, audience: e.target.value})} required 
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">04. Особые требования <span className="text-zinc-600 font-normal lowercase">(опционально)</span></label>
                    <textarea 
                      placeholder="Например: Интеграция с 1С..." 
                      className="w-full h-24 p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600 resize-none" 
                      onChange={(e) => setFormData({...formData, specialRequests: e.target.value})} 
                    />
                  </div>
                </div>

                <div className="pt-5 mt-auto border-t border-white/5">
                  <button 
                    type="submit" 
                    disabled={loading || isTyping} 
                    className="w-full relative group overflow-hidden rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-semibold py-3.5 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)]"
                  >
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    {loading ? <><Loader2 className="animate-spin" size={18} /> Генерация...</> : <><Play size={18} /> Сгенерировать ТЗ</>}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* ПРАВАЯ ПАНЕЛЬ (Терминал) */}
          <div 
            onClick={handleTerminalClick}
            className={`relative bg-[#050505] border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-300 
            ${displayedText && !isTyping ? 'md:cursor-pointer md:hover:ring-2 md:hover:ring-emerald-500/50' : ''}`}
          >
            <div className="bg-[#121214] px-6 py-3.5 border-b border-white/5 flex items-center justify-between relative z-30">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-emerald-500" />
                <span className="text-sm font-semibold text-zinc-200">Результат</span>
              </div>
              <div className="flex items-center gap-2">
                {/* Кнопка пропуска генерации - теперь большая и заметная на мобилке */}
                {isTyping && (
                  <button 
                    onClick={() => setSkipAnimation(true)}
                    className="text-xs flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/30 hover:bg-emerald-500/30 transition-all"
                  >
                    <FastForward size={14} /> Пропустить
                  </button>
                )}
                {isTyping && <span className="text-[10px] text-emerald-500 font-mono animate-pulse tracking-wider hidden sm:block">WRITING...</span>}
                {displayedText && !isTyping && <span className="text-[10px] text-emerald-500 font-mono bg-emerald-500/10 px-2 py-0.5 rounded">DONE</span>}
              </div>
            </div>
            
            <div ref={terminalRef} className="flex-1 p-5 md:p-6 lg:overflow-y-auto font-mono text-[13px] leading-relaxed text-zinc-300 scroll-smooth relative custom-scrollbar min-h-[300px]">
              
              {!displayedText && !loading && (
                <div className="h-full flex flex-col font-mono text-xs space-y-1.5 text-zinc-500 select-none">
                  <p className="text-emerald-500/60 mb-2">Last login: {new Date().toLocaleString()} on ttys001</p>
                  <p>root@ai-architect:~# ./init_system.sh</p>
                  <p>Loading AI modules.................. [ OK ]</p>
                  <p>Connecting to GigaChat API........... [ OK ]</p>
                  <p>Checking memory allocation........... [ OK ]</p>
                  <p>Establishing secure tunnel........... [ OK ]</p>
                  <p className="text-emerald-400 mt-4">System is ready and awaiting input.</p>
                  <p className="flex items-center gap-2 mt-2 text-zinc-300">
                    root@ai-architect:~# <span className="w-2.5 h-4 bg-emerald-500 animate-pulse inline-block"></span>
                  </p>
                </div>
              )}
              
              {loading && !displayedText && (
                <div className="text-emerald-500/80 animate-pulse text-xs space-y-2 mt-4">
                  <p className="flex items-center gap-2"><Loader2 size={12} className="animate-spin"/> Отправка параметров...</p>
                  <p className="flex items-center gap-2"><Loader2 size={12} className="animate-spin"/> Формирование структуры...</p>
                  <p className="flex items-center gap-2"><Loader2 size={12} className="animate-spin"/> Генерация текста...</p>
                </div>
              )}

              {displayedText && (
                <div className="prose prose-invert prose-emerald max-w-none text-zinc-300 prose-headings:text-white prose-headings:font-semibold prose-sm">
                  <div className="text-emerald-500/40 mb-4 border-b border-white/10 pb-2">~ $ cat generated_spec.md</div>
                  <ReactMarkdown>{displayedText}</ReactMarkdown>
                  {isTyping && <span className="inline-block w-2 h-4 bg-emerald-500 animate-pulse ml-1 align-middle"></span>}
                </div>
              )}
            </div>

            <div className="bg-[#0c0c0e] px-4 py-1.5 border-t border-white/5 flex justify-between items-center text-[10px] text-zinc-600 font-mono">
              <span className="flex items-center gap-1.5"><Cpu size={12} /> GIGACHAT_MAX</span>
              <span className={isTyping ? "text-emerald-400" : ""}>{isTyping ? "STREAMING" : "IDLE"}</span>
            </div>
            
            {/* Подсказка на весь экран - ТОЛЬКО ДЛЯ ПК (hidden lg:flex) */}
            {displayedText && !isTyping && (
             <div className="hidden lg:flex absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity duration-300 items-center justify-center z-20">
                <div className="bg-[#121214] border border-emerald-500/30 text-emerald-400 px-6 py-3 rounded-lg flex items-center gap-2 shadow-lg text-sm font-medium">
                  <Maximize2 size={18} /> Открыть на весь экран
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Модалка - ТОЛЬКО ДЛЯ ПК (скрыта на мобилке) */}
      {isExpanded && (
        <div className="hidden lg:flex fixed inset-0 z-[100] items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-10 animate-in fade-in duration-300">
          <div className="bg-[#09090b] border border-emerald-500/30 w-full max-w-5xl h-full rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
            <div className="bg-[#121214] px-6 py-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Terminal size={18} className="text-emerald-500" />
                <h2 className="text-white font-semibold text-lg">Сгенерированное ТЗ</h2>
              </div>
              <button onClick={() => setIsExpanded(false)} className="text-zinc-400 hover:text-white bg-white/5 hover:bg-red-500/20 px-4 py-2 rounded-lg transition-all flex items-center gap-2 text-sm font-medium border border-white/5 hover:border-red-500/30">
                <Minimize2 size={16} /> Закрыть
              </button>
            </div>
            <div ref={expandedTerminalRef} className="flex-1 p-8 md:p-12 overflow-y-auto font-sans text-base leading-relaxed text-zinc-300 scroll-smooth custom-scrollbar">
              <div className="prose prose-invert prose-emerald max-w-none prose-headings:text-white prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-a:text-emerald-400 prose-pre:bg-[#121214] prose-pre:border prose-pre:border-white/10">
                <ReactMarkdown>{displayedText}</ReactMarkdown>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}