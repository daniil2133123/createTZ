import { PrismaClient } from "@prisma/client";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import Link from "next/link";
import { Terminal, ArrowLeft } from "lucide-react";

const prisma = new PrismaClient();

export default async function SharePage({ params }: { params: { id: string } }) {
  const generation = await prisma.generation.findUnique({
    where: { id: params.id },
  });

  if (!generation) {
    return notFound();
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-300 p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto mt-8">
        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <Terminal className="text-emerald-500 w-6 h-6" />
            <h1 className="text-xl font-bold text-white">Публичное ТЗ</h1>
          </div>
          <Link href="/" className="text-sm text-zinc-400 hover:text-emerald-400 flex items-center gap-2 transition-colors">
            <ArrowLeft size={16} /> На главную
          </Link>
        </div>

        <div className="bg-[#121214] p-8 md:p-12 rounded-2xl border border-white/10 shadow-2xl">
          <div className="mb-6 pb-4 border-b border-white/5">
            <p className="text-xs text-zinc-500 font-mono mb-1">Запрос:</p>
            <p className="text-sm text-zinc-300">{generation.prompt}</p>
          </div>
          
          <div className="prose prose-invert prose-emerald max-w-none prose-headings:text-white prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-a:text-emerald-400 prose-pre:bg-[#050505] prose-pre:border prose-pre:border-white/5">
            <ReactMarkdown>{generation.result}</ReactMarkdown>
          </div>
        </div>
      </div>
    </div>
  );
}