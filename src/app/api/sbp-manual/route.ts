import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { amount, userEmail } = await req.json();
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (token && chatId) {
      const text = `💸 ЗАЯВКА НА ОПЛАТУ (СБП)\n\n👤 Пользователь: ${userEmail}\n💰 Сумма: ${amount} ₽\n\nПроверьте банк и начислите баланс в админке!`;
      
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text: text })
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка' }, { status: 500 });
  }
}