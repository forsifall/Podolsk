import { NextResponse } from 'next/server';

const rateLimit = new Map();

export async function POST(req) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0] ||
    req.headers.get('x-real-ip') ||
    'unknown';

  const now = Date.now();
  const windowMs = 60 * 1000; 
  const maxRequests = 3;

  const entry = rateLimit.get(ip) || { count: 0, start: now };

  if (now - entry.start > windowMs) {
    entry.count = 0;
    entry.start = now;
  }

  entry.count += 1;
  rateLimit.set(ip, entry);

  if (entry.count > maxRequests) {
    return NextResponse.json(
      { ok: false, error: 'Слишком много заявок, подожди минуту' },
      { status: 429 }
    );
  }

  const { phone,message,name } = await req.json();

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  const text = `Новая заявка:\nТелефон: ${phone} ${name ? `\nИмя: ${name}` : ""} ${message ? `\nСообщение: ${message}` : ""}`;

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e.message },
      { status: 500 }
    );
  }
}