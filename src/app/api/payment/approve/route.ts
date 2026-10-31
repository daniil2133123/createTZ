import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const requestId = body.requestId || body.id; 

    if (!requestId) {
      return NextResponse.json({ error: "Не передан ID заявки" }, { status: 400 });
    }

    const request = await prisma.paymentRequest.findUnique({
      where: { id: requestId }
    });

    if (!request) {
      return NextResponse.json({ error: "Заявка не найдена" }, { status: 404 });
    }

    await prisma.$transaction([
      prisma.paymentRequest.update({
        where: { id: requestId },
        data: { status: "APPROVED" }
      }),
      prisma.user.update({
        where: { id: request.userId },
        data: {
          credits: { increment: Number(request.creditsToAdd) } 
        }
      })
    ]);

    console.log("✅ ЗАЯВКА ОДОБРЕНА И КРЕДИТЫ НАЧИСЛЕНЫ. ID:", requestId);
    return NextResponse.json({ success: true });

  } catch (error: any) {
    console.error("❌ ОШИБКА ПРИ ОДОБРЕНИИ ЗАЯВКИ:", error);
    return NextResponse.json({ error: "Ошибка сервера", details: error.message }, { status: 500 });
  }
}