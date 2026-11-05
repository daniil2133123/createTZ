"use client";
import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import { Terminal, Loader2, Play, Maximize2, Minimize2, Cpu, Settings2, Activity, Sparkles, CheckCircle2, FastForward, Copy, Check, Download, LayoutTemplate, Printer, FileText, Share2, ClipboardPaste, Mic, MicOff } from "lucide-react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [skipAnimation, setSkipAnimation] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Состояния для ввода
  const [inputMode, setInputMode] = useState<"structured" | "free">("structured");
  const [formData, setFormData] = useState({ niche: "", goal: "", audience: "", specialRequests: "" });
  const [freeText, setFreeText] = useState("");
  
  // Состояние для микрофона
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const { status } = useSession();
  const router = useRouter();
  const terminalRef = useRef<HTMLDivElement>(null);
  const expandedTerminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  // Инициализация распознавания голоса
  useEffect(() => {
    if (typeof window !== "undefined") {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = 'ru-RU';

                recognitionRef.current.onresult = (event: any) => {
          let finalTranscript = "";
          for (let i = event.resultIndex; i < event.results.length; i++) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript + " ";
            }
          }
          if (finalTranscript) {
            setFreeText((prev) => prev + finalTranscript);
          }
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Ошибка микрофона:", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.start();
        setIsListening(true);
      } else {
        alert("Ваш браузер не поддерживает голосовой ввод. Используйте Chrome или Safari.");
      }
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        if (!loading && !isTyping) {
          const form = document.querySelector('form');
          if (form) form.requestSubmit();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [loading, isTyping]);

  useEffect(() => {
    if (!result) { setDisplayedText(""); return; }

    const triggerConfetti = () => {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#10b981', '#34d399', '#059669'],
        scalar: 0.7,
        gravity: 1.2,
        ticks: 100
      });
    };

    if (skipAnimation) { 
      setDisplayedText(result); 
      setIsTyping(false); 
      triggerConfetti(); 
      return; 
    }
    
    let currentIndex = 0;
    setDisplayedText("");
    setIsTyping(true);

    const interval = setInterval(() => {
      setDisplayedText((prev) => prev + result[currentIndex]);
      currentIndex++;
      if (terminalRef.current) terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      if (expandedTerminalRef.current) expandedTerminalRef.current.scrollTop = expandedTerminalRef.current.scrollHeight;
      
      if (currentIndex >= result.length) { 
        clearInterval(interval); 
        setIsTyping(false); 
        triggerConfetti(); 
      }
    }, 10);

    return () => clearInterval(interval);
  }, [result, skipAnimation]);

  if (status === "loading") return <div className="min-h-screen flex items-center justify-center text-emerald-500 bg-[#09090b]"><Loader2 className="animate-spin w-10 h-10" /></div>;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setResult(""); setSkipAnimation(false);
    
    const payload = inputMode === "structured" 
      ? formData 
      : { rawInput: freeText };

    try {
      const res = await fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      if (data.result) setResult(data.result);
      else alert(data.error || "Ошибка");
    } catch (error) { alert("Ошибка сети"); } finally { setLoading(false); }
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(displayedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    const blob = new Blob([displayedText], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `specification_${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const applyTemplate = (type: string) => {
    setInputMode("structured");
    if (type === "ecom") {
      setFormData({ niche: "E-commerce / Интернет-магазин", goal: "Увеличение конверсии и среднего чека", audience: "B2C клиенты, покупатели товаров онлайн", specialRequests: "Интеграция с CRM, корзина, онлайн-оплата" });
    } else if (type === "saas") {
      setFormData({ niche: "SaaS платформа / Веб-сервис", goal: "Привлечение B2B клиентов и подписок", audience: "B2B компании, IT-директора", specialRequests: "Личный кабинет, тарифные планы, API" });
    } else if (type === "app") {
      setFormData({ niche: "Мобильное приложение", goal: "Удержание пользователей и монетизация", audience: "Пользователи iOS и Android", specialRequests: "Push-уведомления, геолокация, авторизация" });
    }
  };

  const handleTerminalClick = () => {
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
        
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center gap-3">
              <Sparkles className="text-emerald-500 w-8 h-8" />
              {process.env.NEXT_PUBLIC_APP_NAME || "AI Project"} Architect
            </h1>
            <p className="text-zinc-400 text-sm mt-2">Интеллектуальное проектирование технических заданий.</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
            <Activity size={14} className="animate-pulse" /> Система готова
          </div>
        </div>

        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-zinc-500 flex items-center gap-1 mr-2"><LayoutTemplate size={14}/> Шаблоны:</span>
          <button onClick={() => applyTemplate("ecom")} className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors">🛒 Интернет-магазин</button>
          <button onClick={() => applyTemplate("saas")} className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors">💻 SaaS-платформа</button>
          <button onClick={() => applyTemplate("app")} className="text-xs bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-300 px-3 py-1.5 rounded-lg transition-colors">📱 Мобильное приложение</button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:h-[calc(100vh-250px)] lg:min-h-[580px]">
          
          {/* ЛЕВАЯ ПАНЕЛЬ */}
          <div className="relative bg-[#0c0c0e] border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
            
            <div className="flex bg-[#121214] border-b border-white/5">
              <button 
                onClick={() => setInputMode("structured")} 
                className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border-b-2 ${inputMode === "structured" ? "text-emerald-400 border-emerald-500 bg-white/5" : "text-zinc-500 border-transparent hover:text-zinc-300"}`}
              >
                <Settings2 size={14} /> Параметры
              </button>
              <button 
                onClick={() => setInputMode("free")} 
                className={`flex-1 py-3 text-xs font-semibold flex items-center justify-center gap-2 transition-colors border-b-2 ${inputMode === "free" ? "text-emerald-400 border-emerald-500 bg-white/5" : "text-zinc-500 border-transparent hover:text-zinc-300"}`}
              >
                <ClipboardPaste size={14} /> Свободный ввод
              </button>
            </div>
            
            <div className="p-5 md:p-6 flex-1 flex flex-col lg:overflow-y-auto custom-scrollbar">
              <form onSubmit={handleSubmit} className="h-full flex flex-col">
                
                <div className="space-y-4 flex-1">
                  {inputMode === "structured" ? (
                    <>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">01. Сфера бизнеса</label>
                        <input value={formData.niche} placeholder="Например: SaaS, E-commerce..." className="w-full p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600" onChange={(e) => setFormData({...formData, niche: e.target.value})} required />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">02. Главная цель</label>
                        <input value={formData.goal} placeholder="Например: Увеличение конверсии..." className="w-full p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600" onChange={(e) => setFormData({...formData, goal: e.target.value})} required />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">03. Целевая аудитория</label>
                        <input value={formData.audience} placeholder="Например: B2B, Enterprise..." className="w-full p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600" onChange={(e) => setFormData({...formData, audience: e.target.value})} required />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">04. Особые требования <span className="text-zinc-600 font-normal lowercase">(опционально)</span></label>
                        <textarea value={formData.specialRequests} placeholder="Например: Интеграция с 1С..." className="w-full h-24 p-3.5 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600 resize-none" onChange={(e) => setFormData({...formData, specialRequests: e.target.value})} />
                      </div>
                    </>
                  ) : (
                    <div className="flex-1 flex flex-col relative">
                      <label className="block text-[11px] font-bold text-zinc-400 mb-1.5 uppercase tracking-wider">Вставьте ваш бриф или описание</label>
                      <div className="relative flex-1 flex flex-col">
                        <textarea 
                          value={freeText} 
                          placeholder="Просто скопируйте текст от клиента и вставьте сюда. Или нажмите на микрофон и надиктуйте задачу." 
                          className="w-full flex-1 min-h-[300px] p-4 pb-14 rounded-lg text-sm bg-[#121214] border border-white/10 focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 outline-none transition-all text-white placeholder:text-zinc-600 resize-none font-mono" 
                          onChange={(e) => setFreeText(e.target.value)} 
                          required
                        />
                        {/* Кнопка микрофона */}
                        <button
                          type="button"
                          onClick={toggleListening}
                          className={`absolute bottom-3 right-3 p-3 rounded-full transition-all shadow-lg flex items-center justify-center ${
                            isListening 
                              ? "bg-red-500/20 text-red-500 border border-red-500/50 animate-pulse" 
                              : "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/20"
                          }`}
                          title={isListening ? "Остановить запись" : "Начать голосовой ввод"}
                        >
                          {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                        </button>
                      </div>
                      {isListening && <p className="text-xs text-emerald-500 mt-2 animate-pulse text-right">Слушаю вас...</p>}
                    </div>
                  )}
                </div>

                <div className="pt-5 mt-auto border-t border-white/5">
                  <button type="submit" disabled={loading || isTyping} className="w-full relative group overflow-hidden rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-semibold py-3.5 transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                    {loading ? <><Loader2 className="animate-spin" size={18} /> Генерация...</> : <><Play size={18} /> Сгенерировать ТЗ <span className="hidden md:inline-block absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 px-2 py-0.5 rounded text-[10px] font-mono text-white/70 border border-white/10">Ctrl + Enter</span></>}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* ПРАВАЯ ПАНЕЛЬ (Терминал) */}
          <div onClick={handleTerminalClick} className={`relative bg-[#050505] border border-white/10 rounded-2xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all duration-300 ${displayedText && !isTyping ? 'md:cursor-pointer md:hover:ring-2 md:hover:ring-emerald-500/50' : ''}`}>
            
            <div className="bg-[#121214] px-6 py-3.5 border-b border-white/5 flex items-center justify-between relative z-30">
              <div className="flex items-center gap-2">
                <Terminal size={16} className="text-emerald-500" />
                <span className="text-sm font-semibold text-zinc-200">Результат</span>
              </div>
              <div className="flex items-center gap-2">
                {displayedText && !isTyping && (
                  <div className="flex items-center gap-1 mr-2">
                    <button onClick={handleCopy} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition-colors" title="Копировать">
                      {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />}
                    </button>
                    <button onClick={handleDownload} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition-colors" title="Скачать .md">
                      <Download size={16} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); window.print(); }} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 p-1.5 rounded-lg transition-colors" title="Скачать PDF">
                      <Printer size={16} />
                    </button>
                  </div>
                )}
                {isTyping && (
                  <button onClick={(e) => { e.stopPropagation(); setSkipAnimation(true); }} className="text-xs flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-lg border border-emerald-500/30 hover:bg-emerald-500/30 transition-all">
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
                  <p>root@{(process.env.NEXT_PUBLIC_APP_NAME || "ai-architect").toLowerCase().replace(/\s+/g, '-')}:~# ./init_system.sh</p>
                  <p>Loading AI modules.................. [ OK ]</p>
                  <p>Connecting to GigaChat API........... [ OK ]</p>
                  <p>Checking memory allocation........... [ OK ]</p>
                  <p>Establishing secure tunnel........... [ OK ]</p>
                  <p className="text-emerald-400 mt-4">System is ready and awaiting input.</p>
                  <p className="flex items-center gap-2 mt-2 text-zinc-300">
                    root@{(process.env.NEXT_PUBLIC_APP_NAME || "ai-architect").toLowerCase().replace(/\s+/g, '-')}:~# <span className="w-2.5 h-4 bg-emerald-500 animate-pulse inline-block"></span>
                  </p>
                </div>
              )}
              
              {loading && !displayedText && (
                <div className="space-y-4 mt-4 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-3/4"></div>
                  <div className="h-4 bg-white/5 rounded w-1/2"></div>
                  <div className="h-4 bg-white/10 rounded w-5/6"></div>
                  <div className="h-4 bg-white/5 rounded w-2/3"></div>
                  <div className="h-4 bg-white/10 rounded w-4/5"></div>
                  <div className="mt-8 h-4 bg-white/5 rounded w-1/3"></div>
                  <div className="h-4 bg-white/10 rounded w-full"></div>
                </div>
              )}

              {displayedText && (
                /* ДОБАВИЛИ ОТСТУПЫ ДЛЯ ТЕКСТА */
                <div className="prose prose-invert prose-emerald max-w-none text-zinc-300 prose-headings:text-white prose-headings:font-semibold prose-sm prose-p:my-3 prose-li:my-1.5 prose-headings:mt-6 prose-headings:mb-3">
                  <div className="text-emerald-500/40 mb-4 border-b border-white/10 pb-2">~ $ cat generated_spec.md</div>
                  <ReactMarkdown>{displayedText}</ReactMarkdown>
                  {isTyping && <span className="inline-block w-2 h-4 bg-emerald-500 animate-pulse ml-1 align-middle"></span>}
                </div>
              )}
            </div>

            <div className="bg-[#0c0c0e] px-4 py-1.5 border-t border-white/5 flex justify-between items-center text-[10px] text-zinc-600 font-mono relative z-30">
              <span className="flex items-center gap-1.5"><Cpu size={12} /> GIGACHAT_MAX</span>
              <span className={isTyping ? "text-emerald-400" : ""}>{isTyping ? "STREAMING" : "IDLE"}</span>
            </div>
          </div>

        </div>

        {/* Блок преимуществ */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#0c0c0e] p-6 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-4 text-emerald-500">
              <Activity size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">Экономит 3 часа</h3>
            <p className="text-sm text-zinc-500">Забудьте про долгие созвоны и ручное написание брифов. ИИ сделает всё за секунды.</p>
          </div>
          <div className="bg-[#0c0c0e] p-6 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 text-blue-500">
              <FileText size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">Смета и сроки</h3>
            <p className="text-sm text-zinc-500">В каждом ТЗ есть таблица с бюджетом и этапами. Готовый документ для инвестора или заказчика.</p>
          </div>
          <div className="bg-[#0c0c0e] p-6 rounded-2xl border border-white/5 hover:border-emerald-500/30 transition-colors">
            <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-4 text-purple-500">
              <Share2 size={24} />
            </div>
            <h3 className="text-white font-bold mb-2">Легкий экспорт</h3>
            <p className="text-sm text-zinc-500">Скачивайте в PDF, Markdown или отправляйте публичную ссылку клиенту в один клик.</p>
          </div>
        </div>

      </div>

      {/* Модалка */}
      {isExpanded && (
        <div className="hidden lg:flex fixed inset-0 z-[100] items-center justify-center bg-black/80 backdrop-blur-md p-4 md:p-10 animate-in fade-in duration-300">
          <div className="bg-[#09090b] border border-emerald-500/30 w-full max-w-5xl h-full rounded-2xl flex flex-col overflow-hidden shadow-2xl relative">
            <div className="bg-[#121214] px-6 py-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <Terminal size={18} className="text-emerald-500" />
                <h2 className="text-white font-semibold text-lg">Сгенерированное ТЗ</h2>
              </div>
              <div className="flex items-center gap-2">
                 <button onClick={handleCopy} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-all flex items-center gap-2 text-sm font-medium border border-white/5">
                    {copied ? <Check size={16} className="text-emerald-500" /> : <Copy size={16} />} Копировать
                  </button>
                  <button onClick={handleDownload} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-all flex items-center gap-2 text-sm font-medium border border-white/5">
                    <Download size={16} /> .MD
                  </button>
                  <button onClick={() => window.print()} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-lg transition-all flex items-center gap-2 text-sm font-medium border border-white/5">
                    <Printer size={16} /> PDF
                  </button>
                  <button onClick={() => setIsExpanded(false)} className="text-zinc-400 hover:text-white bg-white/5 hover:bg-red-500/20 px-4 py-2 rounded-lg transition-all flex items-center gap-2 text-sm font-medium border border-white/5 hover:border-red-500/30 ml-4">
                    <Minimize2 size={16} /> Закрыть
                  </button>
              </div>
            </div>
            <div ref={expandedTerminalRef} className="flex-1 p-8 md:p-12 overflow-y-auto font-sans text-base leading-relaxed text-zinc-300 scroll-smooth custom-scrollbar">
              <div className="prose prose-invert prose-emerald max-w-none prose-headings:text-white prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-a:text-emerald-400 prose-pre:bg-[#121214] prose-pre:border prose-pre:border-white/10 prose-li:my-2 prose-p:my-4">
                <ReactMarkdown>{displayedText}</ReactMarkdown>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}