import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

  const admin = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (admin?.role !== "ADMIN") return NextResponse.json({ error: "Доступ запрещен" }, { status: 403 });

  const { requestId } = await req.json();

  const request = await prisma.paymentRequest.findUnique({ where: { id: requestId } });
  if (!request || request.status !== "PENDING") {
    return NextResponse.json({ error: "Заявка не найдена или уже обработана" }, { status: 400 });
  }

  // Используем транзакцию, чтобы изменения применились гарантированно вместе
  await prisma.$transaction([
    prisma.user.update({
      where: { id: request.userId },
      data: { credits: { increment: request.creditsToAdd } }
    }),
    prisma.paymentRequest.update({
      where: { id: requestId },
      data: { status: "APPROVED" }
    })
  ]);

  return NextResponse.json({ success: true });
}