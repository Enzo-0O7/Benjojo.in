import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticateApi } from '@/lib/admin';

interface Params {
  params: Promise<{ id: string }>;
}

export async function POST(request: Request, { params }: Params) {
  const { id } = await params;
  const user = await authenticateApi();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  const formData = await request.formData();
  const method = formData.get('_method')?.toString() ?? 'patch';

  if (method === 'delete') {
    await prisma.project.delete({ where: { id } });
    return NextResponse.redirect(new URL('/dashboard/projects', request.url));
  }

  const title = formData.get('title')?.toString() ?? '';
  const description = formData.get('description')?.toString() ?? '';
  const category = formData.get('category')?.toString() ?? '';
  const status = formData.get('status')?.toString() ?? 'Live';
  const github = formData.get('github')?.toString() ?? '';
  const demo = formData.get('demo')?.toString() ?? '';
  const technologies = formData.get('technologies')?.toString()?.split(',').map((item) => item.trim()).filter(Boolean) ?? [];

  await prisma.project.update({
    where: { id },
    data: { title, description, category, status, github, demo, technologies }
  });

  return NextResponse.redirect(new URL(`/dashboard/projects/${id}`, request.url));
}
