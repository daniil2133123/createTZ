import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Terminal, FileText, ChevronRight } from "lucide-react";

const prisma = new PrismaClient();

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { generations: { orderBy: { createdAt: "desc" } } }
  });

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-12 pb-20 relative z-10">
      
      {/* Заголовок страницы */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <FileText className="text-emerald-500 w-8 h-8" />
            История генераций
          </h1>
          <p className="text-zinc-400 text-sm">Архив всех ваших технических заданий.</p>
        </div>
        <Link 
          href="/" 
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] flex items-center gap-2"
        >
          <Plus size={18} /> Создать новое ТЗ
        </Link>
      </div>

      {/* Список карточек */}
      <div className="space-y-4">
        {user?.generations.length === 0 && (
          <div className="text-center p-12 bg-[#0c0c0e] rounded-2xl border border-white/5">
            <Terminal className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-400">Вы еще не создали ни одного ТЗ.</p>
            <p className="text-zinc-600 text-sm mt-1">Нажмите «Создать новое ТЗ», чтобы начать.</p>
          </div>
        )}
        
        {user?.generations.map((gen) => (
          <div 
            key={gen.id} 
            className="bg-[#121214] p-6 rounded-2xl border border-white/10 hover:border-emerald-500/30 transition-colors shadow-lg group"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[10px] font-mono text-emerald-500 mb-2 tracking-wider uppercase">
                  {gen.createdAt.toLocaleDateString("ru-RU", { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                </p>
                <p className="font-medium text-zinc-200 text-sm md:text-base">Запрос: {gen.prompt}</p>
              </div>
            </div>
            
            <details className="group/details mt-4">
              <summary className="cursor-pointer text-xs font-mono text-zinc-400 font-medium list-none flex items-center gap-2 select-none hover:text-emerald-400 transition-colors bg-black/40 w-fit px-3 py-1.5 rounded-lg border border-white/5">
                <ChevronRight size={14} className="group-open/details:rotate-90 transition-transform" />
                ~ $ cat generated_spec.md
              </summary>
              <div className="mt-4 p-5 bg-[#050505] rounded-xl border border-white/5 whitespace-pre-wrap text-zinc-400 text-sm leading-relaxed overflow-x-auto shadow-inner">
                {gen.result}
              </div>
            </details>
          </div>
        ))}
      </div>
    </div>
  );
}