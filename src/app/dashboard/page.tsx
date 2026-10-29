import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/Header";

const prisma = new PrismaClient();

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: { generations: { orderBy: { createdAt: "desc" } } }
  });

  return (
    <div className="min-h-screen flex flex-col text-gray-900 dark:text-slate-200 font-sans transition-colors">
      <Header />
      
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-12 pb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 transition-colors">История генераций</h1>
            <p className="text-gray-500 dark:text-gray-400">Все ваши сохраненные Технические Задания</p>
          </div>
          <Link 
            href="/" 
            className="bg-orange-600 hover:bg-orange-500 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)]"
          >
            + Создать новое ТЗ
          </Link>
        </div>

        <div className="space-y-4">
          {user?.generations.length === 0 && (
            <div className="text-center p-10 bg-white dark:bg-[#111111] rounded-2xl border border-gray-200 dark:border-white/5 transition-colors">
              <p className="text-gray-500 dark:text-gray-400">Вы еще не создали ни одного ТЗ.</p>
            </div>
          )}
          
          {user?.generations.map((gen) => (
            <div 
              key={gen.id} 
              className="bg-white dark:bg-[#111111] p-6 rounded-2xl border border-gray-200 dark:border-white/5 hover:border-orange-500/30 transition-colors shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs text-orange-500 font-medium mb-2 uppercase tracking-wider">
                    {gen.createdAt.toLocaleDateString("ru-RU", { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                  <p className="font-medium text-gray-800 dark:text-gray-200">Запрос: {gen.prompt}</p>
                </div>
              </div>
              
              <details className="group mt-4">
                <summary className="cursor-pointer text-sm text-gray-500 dark:text-gray-400 font-medium list-none flex items-center gap-2 select-none hover:text-orange-500 dark:hover:text-orange-400 transition">
                  <span className="bg-gray-100 dark:bg-white/5 p-1.5 rounded group-open:rotate-90 transition-transform text-xs">▶</span>
                  Показать сгенерированное ТЗ
                </summary>
                <div className="mt-4 p-6 bg-gray-50 dark:bg-[#050505] rounded-xl border border-gray-200 dark:border-white/5 whitespace-pre-wrap text-gray-700 dark:text-gray-300 text-sm leading-relaxed overflow-x-auto transition-colors">
                  {gen.result}
                </div>
              </details>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}