import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { contactSchema } from '@/lib/validators';

function getResendClient() {
  if (!process.env.RESEND_API_KEY) {
    return null;
  }

  return new Resend(process.env.RESEND_API_KEY);
}

const limiter = new Map<string, { count: number; lastRequest: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 6;

async function rateLimit(ip: string) {
  const now = Date.now();
  const record = limiter.get(ip);

  if (!record) {
    limiter.set(ip, { count: 1, lastRequest: now });
    return true;
  }

  if (now - record.lastRequest > WINDOW_MS) {
    limiter.set(ip, { count: 1, lastRequest: now });
    return true;
  }

  if (record.count >= MAX_REQUESTS) {
    return false;
  }

  limiter.set(ip, { count: record.count + 1, lastRequest: now });
  return true;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') ?? request.headers.get('x-real-ip') ?? 'unknown';
  const allowed = await rateLimit(ip);
  if (!allowed) {
    return NextResponse.json({ error: 'Too many requests. Please wait a moment and try again.' }, { status: 429 });
  }

  const json = await request.json();
  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors.map((error) => error.message).join(' ') }, { status: 400 });
  }

  const { name, email, message } = parsed.data;

  try {
    const resend = getResendClient();
    if (!resend) {
      return NextResponse.json(
        { error: 'Email service is not configured. Please set RESEND_API_KEY.' },
        { status: 500 }
      );
    }

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL ?? 'hello@abhinav.in',
      to: [process.env.CONTACT_RECEIVER_EMAIL ?? 'hello@abhinav.in'],
      subject: `New message from ${name}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Unable to send your message at this time.' }, { status: 500 });
  }
}
