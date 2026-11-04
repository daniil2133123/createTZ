import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Plus, Terminal, FileText } from "lucide-react";
import { HistoryList } from "./HistoryList";

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) redirect("/login");

    const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { 
      generations: { 
        orderBy: [
          { isPinned: "desc" }, // Сначала закрепленные
          { createdAt: "desc" } // Потом новые
        ] 
      } 
    }
  });

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pt-12 pb-20 relative z-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
            <FileText className="text-emerald-500 w-8 h-8" />
            История генераций
          </h1>
          <p className="text-zinc-400 text-sm">Архив всех ваших технических заданий.</p>
        </div>
        <Link href="/" className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-lg font-medium transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] flex items-center gap-2">
          <Plus size={18} /> Создать новое ТЗ
        </Link>
      </div>

      <div className="space-y-4">
        {user?.generations.length === 0 && (
          <div className="text-center p-12 bg-[#0c0c0e] rounded-2xl border border-white/5">
            <Terminal className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
            <p className="text-zinc-400">Вы еще не создали ни одного ТЗ.</p>
            <p className="text-zinc-600 text-sm mt-1">Нажмите «Создать новое ТЗ», чтобы начать.</p>
          </div>
        )}
        
        <HistoryList generations={user?.generations || []} />
      </div>
    </div>
  );
}