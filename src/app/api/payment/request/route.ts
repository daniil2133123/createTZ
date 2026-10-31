import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    // 1. Проверяем сессию (авторизован ли юзер)
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: "Не авторизован" }, { status: 401 });
    }

    // 2. Ищем юзера в базе
    const user = await prisma.user.findUnique({ 
      where: { email: session.user.email } 
    });
    if (!user) {
      return NextResponse.json({ error: "Пользователь не найден" }, { status: 404 });
    }

    // 3. Получаем данные из формы
    const { amount, credits } = await req.json();
    if (!amount || !credits) {
      return NextResponse.json({ error: "Не переданы сумма или кредиты" }, { status: 400 });
    }

    // 4. Записываем заявку в базу со статусом PENDING (ожидает)
    const newRequest = await prisma.paymentRequest.create({
      data: {
        userId: user.id,
        amount: Number(amount),
        creditsToAdd: Number(credits),
        status: "PENDING", 
      }
    });

    console.log("✅ ЗАЯВКА УСПЕШНО СОЗДАНА В БАЗЕ:", newRequest);

    return NextResponse.json({ success: true, data: newRequest });

  } catch (error: any) {
    console.error("❌ ОШИБКА ПРИ СОЗДАНИИ ЗАЯВКИ:", error);
    return NextResponse.json({ error: "Ошибка сервера", details: error.message }, { status: 500 });
  }
}