import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'crypto';
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

export const dynamic = 'force-dynamic';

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

    if (user.role !== "ADMIN" && user.credits <= 0) {
      return NextResponse.json({ error: 'Лимит бесплатных генераций исчерпан. Оформите подписку!' }, { status: 403 });
    }

    // Принимаем как структурированные данные, так и свободный текст
    const body = await req.json();
    let userPrompt = "";

    if (body.rawInput) {
      userPrompt = `Создай ТЗ на основе следующего описания от клиента:\n\n${body.rawInput}`;
    } else {
      const { niche, goal, audience, specialRequests } = body;
      userPrompt = `Ниша: ${niche}. Цель: ${goal}. ЦА: ${audience}. Пожелания: ${specialRequests}`;
    }

    const accessToken = await getAccessToken();
    const openai = new OpenAI({ apiKey: accessToken, baseURL: "https://api.giga.chat/v1" });

    const systemPrompt = `Ты — Senior Product Manager и ведущий системный аналитик с 15-летним опытом работы в топовых IT-компаниях. Твоя задача — составить безупречное, строгое и детализированное Техническое Задание (ТЗ) и коммерческую оценку проекта на основе краткого брифа клиента.

Твое ТЗ должны читать инвесторы, CTO и разработчики. Оно должно быть настолько профессиональным, чтобы не возникло ни одного вопроса.

СТРУКТУРА ОТВЕТА (строго обязательна, используй Markdown):

# Техническое задание: [Придумай четкое название проекта]

## 1. Общая информация
- **Бизнес-контекст:** (Опиши, для чего нужен продукт).
- **Ключевые бизнес-цели (KPI):** (Конверсия, удержание, выручка).
- **Целевая аудитория (User Personas):** (Опиши 2-3 портрета).

## 2. Функциональные требования (Scope of Work)
Разбей проект на логические модули (например: Авторизация, Каталог, Оплата).
Для КАЖДОГО модуля напиши:
- **User Story:** "Как [роль], я хочу [действие], чтобы [цель]".
- **Критерии приемки (Acceptance Criteria):** По методологии Gherkin (*Дано, Когда, Тогда*).

## 3. Нефункциональные требования (NFR)
- **Производительность:** (Время отклика, нагрузка).
- **Безопасность:** (Шифрование, защита).
- **Адаптивность:** (Mobile-first).
- **SEO и аналитика:** 

## 4. Интеграции и Технический стек
- **Рекомендуемый стек:** (Frontend, Backend, База данных).
- **Сторонние сервисы:** (Платежи, CRM, API).

## 5. Предварительная оценка (Project Estimation)
Сделай таблицу Markdown с разбивкой по этапам:
| Этап | Задачи | Длительность (недели) | Команда | Бюджет (руб.) |
|---|---|---|---|---|
| Discovery | ... | ... | ... | ... |
| Разработка | ... | ... | ... | ... |
**Итого:** Примерный срок (X недель) и Бюджет (Y рублей).

## 6. Риски и рекомендации
Опиши 3 главных риска и план их митигации.

ПРАВИЛА: Никакой воды. Сухой деловой язык. Максимальная конкретика. Используй таблицы.`;

    const response = await openai.chat.completions.create({
      model: "GigaChat-2-Max", 
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt }
      ],
    });

    const resultText = response.choices[0].message.content || "";

    if (user.role !== "ADMIN") {
      await prisma.user.update({
        where: { id: user.id },
        data: { credits: { decrement: 1 } }
      });
    }

    await prisma.generation.create({
      data: { prompt: userPrompt, result: resultText, userId: user.id }
    });

    return NextResponse.json({ result: resultText });
  } catch (error: any) {
    console.error("🔥 Ошибка GigaChat:", error.message);
    return NextResponse.json({ error: 'Ошибка генерации' }, { status: 500 });
  }
}