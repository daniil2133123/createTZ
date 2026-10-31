import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // Ищем все заявки, у которых статус PENDING (ожидают)
    const requests = await prisma.paymentRequest.findMany({
      where: { 
        status: "PENDING" 
      },
      include: { 
        user: { 
          select: { email: true } // Подтягиваем email юзера, чтобы показать в админке
        } 
      },
      orderBy: { 
        createdAt: "desc" // Сначала самые новые
      }
    });

    // Отдаем список админке
    return NextResponse.json(requests);

  } catch (error: any) {
    console.error("❌ ОШИБКА ПРИ ЗАГРУЗКЕ ЗАЯВОК:", error);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}