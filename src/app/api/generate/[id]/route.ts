import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

// Удаление ТЗ
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

  try {
    await prisma.generation.delete({
      where: { id: params.id, user: { email: session.user.email } } // Удалить может только владелец
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Ошибка удаления" }, { status: 500 });
  }
}

// Переключение закрепления (Pin)
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

  try {
    const generation = await prisma.generation.findUnique({ where: { id: params.id } });
    if (!generation) return NextResponse.json({ error: "Не найдено" }, { status: 404 });

    await prisma.generation.update({
      where: { id: params.id },
      data: { isPinned: !generation.isPinned }
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Ошибка обновления" }, { status: 500 });
  }
}