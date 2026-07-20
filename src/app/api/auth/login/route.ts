import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';
import { loginSchema } from '@/lib/validators';
import { prisma } from '@/lib/prisma';
import { createAuthToken } from '@/lib/auth';

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.errors.map((item) => item.message).join(' ') }, { status: 400 });
  }

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) {
    return NextResponse.json({ error: 'Invalid credentials.' }, { status: 401 });
  }

  const token = createAuthToken({ userId: user.id, email: user.email });
  const response = NextResponse.json({ success: true });
  response.cookies.set({
    name: 'portfolio-auth',
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
    sameSite: 'lax'
  });

  return response;
}
