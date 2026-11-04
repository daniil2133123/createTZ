"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronRight, Copy, Check, Download, Printer, Share2, Trash2, Pin } from "lucide-react";

export function HistoryList({ generations }: { generations: any[] }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const router = useRouter();

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleDownload = (id: string, text: string) => {
    const blob = new Blob([text], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `specification_${id}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleShare = (id: string) => {
    const url = `${window.location.origin}/share/${id}`;
    navigator.clipboard.writeText(url);
    alert("Ссылка на ТЗ скопирована! Теперь её можно отправить клиенту.");
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Вы уверены, что хотите удалить это ТЗ?")) return;
    setIsDeleting(id);
    try {
      const res = await fetch(`/api/generation/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.refresh();
      } else {
        alert("Ошибка удаления");
      }
    } catch (e) {
      alert("Ошибка сети");
    } finally {
      setIsDeleting(null);
    }
  };

  const handlePin = async (id: string) => {
    try {
      const res = await fetch(`/api/generation/${id}`, { method: "PATCH" });
      if (res.ok) {
        router.refresh();
      } else {
        alert("Ошибка закрепления");
      }
    } catch (e) {
      alert("Ошибка сети");
    }
  };

  return (
    <>
      {generations.map((gen) => (
        <div key={gen.id} className={`bg-[#121214] p-6 rounded-2xl border transition-colors shadow-lg group ${gen.isPinned ? 'border-emerald-500/50' : 'border-white/10 hover:border-emerald-500/30'}`}>
          
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-mono text-emerald-500 mb-2 tracking-wider uppercase flex items-center gap-2">
                {new Date(gen.createdAt).toLocaleDateString("ru-RU", { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                {gen.isPinned && <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[9px]">ЗАКРЕПЛЕНО</span>}
              </p>
              <p className="font-medium text-zinc-200 text-sm md:text-base pr-10">Запрос: {gen.prompt}</p>
            </div>
            
            <div className="flex items-center gap-1 opacity-50 group-hover:opacity-100 transition-opacity">
              <button onClick={() => handlePin(gen.id)} className={`p-2 rounded-lg transition-colors ${gen.isPinned ? 'text-emerald-500 bg-emerald-500/10' : 'text-zinc-500 hover:text-emerald-400 hover:bg-white/5'}`} title={gen.isPinned ? "Открепить" : "Закрепить"}>
                <Pin size={16} className={gen.isPinned ? "fill-emerald-500" : ""} />
              </button>
              <button onClick={() => handleDelete(gen.id)} disabled={isDeleting === gen.id} className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50" title="Удалить">
                <Trash2 size={16} />
              </button>
            </div>
          </div>
          
          <details className="group/details mt-4">
            <summary className="cursor-pointer text-xs font-mono text-zinc-400 font-medium list-none flex items-center gap-2 select-none hover:text-emerald-400 transition-colors bg-black/40 w-fit px-3 py-1.5 rounded-lg border border-white/5">
              <ChevronRight size={14} className="group-open/details:rotate-90 transition-transform" />
              ~ $ cat generated_spec.md
            </summary>
            
            <div className="mt-4">
              <div className="flex items-center gap-2 mb-3 flex-wrap">
                <button onClick={() => handleCopy(gen.id, gen.result)} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2 text-xs font-medium border border-white/5">
                  {copiedId === gen.id ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />} Копировать
                </button>
                <button onClick={() => handleDownload(gen.id, gen.result)} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2 text-xs font-medium border border-white/5">
                  <Download size={14} /> .MD
                </button>
                <button onClick={() => window.print()} className="text-zinc-400 hover:text-emerald-400 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2 text-xs font-medium border border-white/5">
                  <Printer size={14} /> PDF
                </button>
                <button onClick={() => handleShare(gen.id)} className="text-zinc-400 hover:text-white bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2 text-xs font-medium border border-emerald-500/20">
                  <Share2 size={14} /> Поделиться
                </button>
              </div>

              <div className="p-5 bg-[#050505] rounded-xl border border-white/5 whitespace-pre-wrap text-zinc-400 text-sm leading-relaxed overflow-x-auto shadow-inner">
                {gen.result}
              </div>
            </div>
          </details>
        </div>
      ))}
    </>
  );
}