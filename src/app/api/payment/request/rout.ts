import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session || !session.user?.email) return NextResponse.json({ error: "Не авторизован" }, { status: 401 });

  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "Нет юзера" }, { status: 404 });

  const { amount, credits } = await req.json();

  await prisma.paymentRequest.create({
    data: { 
      userId: user.id, 
      amount: amount,
      creditsToAdd: credits
    }
  });

  return NextResponse.json({ success: true });
}