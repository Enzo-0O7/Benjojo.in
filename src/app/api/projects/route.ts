import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticateApi } from '@/lib/admin';

export async function POST(request: Request) {
  const user = await authenticateApi();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }
  const formData = await request.formData();
  const title = formData.get('title')?.toString() ?? '';
  const description = formData.get('description')?.toString() ?? '';
  const category = formData.get('category')?.toString() ?? '';
  const status = formData.get('status')?.toString() ?? 'Live';
  const github = formData.get('github')?.toString() ?? '';
  const demo = formData.get('demo')?.toString() ?? '';
  const technologies = formData.get('technologies')?.toString()?.split(',').map((item) => item.trim()).filter(Boolean) ?? [];

  const project = await prisma.project.create({
    data: { title, description, category, status, github, demo, technologies }
  });

  return NextResponse.redirect(new URL(`/dashboard/projects/${project.id}`, request.url));
}
