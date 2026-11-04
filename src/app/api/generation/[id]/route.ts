import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

// Удаление ТЗ
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });

    const generation = await prisma.generation.findUnique({ where: { id: params.id } });
    if (!generation || generation.userId !== user.id) {
      return NextResponse.json({ error: "ТЗ не найдено или нет прав" }, { status: 404 });
    }

    await prisma.generation.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Ошибка удаления:", error.message);
    return NextResponse.json({ error: "Ошибка удаления" }, { status: 500 });
  }
}

// Переключение закрепления (Pin)
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });

    const generation = await prisma.generation.findUnique({ where: { id: params.id } });
    if (!generation || generation.userId !== user.id) {
      return NextResponse.json({ error: "ТЗ не найдено или нет прав" }, { status: 404 });
    }

    await prisma.generation.update({
      where: { id: params.id },
      data: { isPinned: !generation.isPinned }
    });
    
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Ошибка закрепления:", error.message);
    return NextResponse.json({ error: "Ошибка обновления" }, { status: 500 });
  }
}