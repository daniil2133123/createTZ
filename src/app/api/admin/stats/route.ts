import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

  const admin = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (admin?.role !== "ADMIN") return NextResponse.json({ error: "Доступ запрещен" }, { status: 403 });

  try {
    const totalUsers = await prisma.user.count();
    const totalGenerations = await prisma.generation.count();
    const revenueAgg = await prisma.paymentRequest.aggregate({
      _sum: { amount: true },
      where: { status: "APPROVED" }
    });

    return NextResponse.json({
      users: totalUsers,
      generations: totalGenerations,
      revenue: revenueAgg._sum.amount || 0
    });
  } catch (error) {
    return NextResponse.json({ error: "Ошибка получения статистики" }, { status: 500 });
  }
}