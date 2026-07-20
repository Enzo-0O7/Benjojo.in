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
  const summary = formData.get('summary')?.toString() ?? '';
  const content = formData.get('content')?.toString() ?? '';
  const published = formData.get('published')?.toString() === 'on';
  const slug = formData.get('slug')?.toString() ?? title.toLowerCase().replace(/\s+/g, '-');

  const post = await prisma.blogPost.create({
    data: { title, summary, content, published, slug, publishedAt: published ? new Date() : null }
  });

  return NextResponse.redirect(new URL(`/dashboard/blog/${post.id}`, request.url));
}
