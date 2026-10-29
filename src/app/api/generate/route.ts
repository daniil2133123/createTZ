import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'crypto';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

const prisma = new PrismaClient();

async function getAccessToken() {
  const response = await fetch('https://ngw.devices.sberbank.ru:9443/api/v2/oauth', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Accept': 'application/json',
      'RqUID': randomUUID(),
      'Authorization': `Basic ${process.env.GIGACHAT_AUTH_KEY}`,
    },
    body: 'scope=GIGACHAT_API_PERS',
  });
  const data = await response.json();
  return data.access_token;
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Необходима авторизация' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (!user) return NextResponse.json({ error: 'Пользователь не найден' }, { status: 404 });

    // ПРОВЕРКА ЛИМИТОВ
    if (user.role !== "ADMIN" && user.credits <= 0) {
      return NextResponse.json({ error: 'Лимит бесплатных генераций исчерпан. Оформите подписку!' }, { status: 403 });
    }

    const { niche, goal, audience, specialRequests } = await req.json();
    const userPrompt = `Ниша: ${niche}. Цель: ${goal}. ЦА: ${audience}. Пожелания: ${specialRequests}`;

    const accessToken = await getAccessToken();
    const openai = new OpenAI({ apiKey: accessToken, baseURL: "https://api.giga.chat/v1" });

    const response = await openai.chat.completions.create({
      model: "GigaChat-2-Max", 
      messages: [
        { role: "system", content: "Ты опытный Project Manager. Напиши профессиональное ТЗ на сайт в формате Markdown." },
        { role: "user", content: userPrompt }
      ],
      temperature: 0.5,
    });

    const resultText = response.choices[0].message.content || "";

    // СПИСАНИЕ КРЕДИТА (если не админ)
    if (user.role !== "ADMIN") {
      await prisma.user.update({
        where: { id: user.id },
        data: { credits: { decrement: 1 } }
      });
    }

        await prisma.generation.create({
      data: { prompt: userPrompt, result: resultText, userId: user.id }
    });

    // Получаем обновленный баланс
    const updatedUser = await prisma.user.findUnique({ where: { id: user.id } });

    return NextResponse.json({ 
      result: resultText, 
      newCredits: updatedUser?.credits,
      role: updatedUser?.role
    });
  } catch (error: any) {
    console.error("🔥 Ошибка GigaChat:", error.message);
    return NextResponse.json({ error: 'Ошибка генерации' }, { status: 500 });
  }
}