import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { amountUSD } = await req.json();
    const token = process.env.CRYPTOBOT_TOKEN;

    if (!token) {
      return NextResponse.json({ error: 'Токен CryptoBot не найден' }, { status: 500 });
    }

    // Прямой запрос к API CryptoBot (без библиотеки)
    const response = await fetch('https://pay.crypt.bot/api/createInvoice', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Crypto-Pay-API-Token': token,
      },
      body: JSON.stringify({
        currency_type: 'fiat',
        fiat: 'USD',
        amount: amountUSD.toString(),
        description: 'Пополнение баланса TZ-Generator',
        // Для фиата (USD) поле asset не нужно, API сам разберется
      }),
    });

    const data = await response.json();

    if (!data.ok) {
      console.error('Ошибка от CryptoBot:', data);
      return NextResponse.json({ error: data.description || 'Ошибка создания счёта' }, { status: 500 });
    }

    // Возвращаем ссылку на оплату
    return NextResponse.json({ payUrl: data.result.bot_invoice_url });

  } catch (error) {
    console.error('Ошибка сервера:', error);
    return NextResponse.json({ error: 'Внутренняя ошибка сервера' }, { status: 500 });
  }
}