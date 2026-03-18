import { NextResponse } from 'next/server';
import { put } from '@vercel/blob';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get('file');

  if (!(file instanceof File) || file.type !== 'application/pdf') {
    return NextResponse.json({ error: 'PDF inválido.' }, { status: 400 });
  }

  if (file.size > 9 * 1024 * 1024) {
    return NextResponse.json({ error: 'O arquivo excede 9MB.' }, { status: 400 });
  }

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const blobPath = `espelho-resources/${Date.now()}-${safeName}`;

  const blob = await put(blobPath, file, {
    access: 'public',
    contentType: 'application/pdf',
  });

  return NextResponse.json({ downloadUrl: blob.url, fileName: file.name });
}
