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
    await prisma.blogPost.delete({ where: { id } });
    return NextResponse.redirect(new URL('/dashboard/blog', request.url));
  }

  const title = formData.get('title')?.toString() ?? '';
  const summary = formData.get('summary')?.toString() ?? '';
  const content = formData.get('content')?.toString() ?? '';
  const published = formData.get('published')?.toString() === 'on';
  const slug = formData.get('slug')?.toString() ?? title.toLowerCase().replace(/\s+/g, '-');

  await prisma.blogPost.update({
    where: { id },
    data: { title, summary, content, published, slug, publishedAt: published ? new Date() : null }
  });

  return NextResponse.redirect(new URL(`/dashboard/blog/${id}`, request.url));
}
