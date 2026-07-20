import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticateApi } from '@/lib/admin';

export async function POST(request: Request) {
  const user = await authenticateApi();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get('file');
  const type = formData.get('type')?.toString() ?? 'upload';

  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: 'A valid file upload is required.' }, { status: 400 });
  }

  const upload = await prisma.upload.create({
    data: {
      fileName: file.name,
      url: `/uploads/${file.name}`,
      type
    }
  });

  return NextResponse.json({ success: true, upload });
}
