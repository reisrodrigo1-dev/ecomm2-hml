import { handleUpload, type HandleUploadBody } from '@vercel/blob/client';
import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

const resolveRequestBody = async (request: Request): Promise<HandleUploadBody | Record<string, never>> => {
  try {
    const parsedBody = await request.json();

    if (parsedBody && typeof parsedBody === 'object') {
      return parsedBody as HandleUploadBody;
    }
  } catch {
    return {};
  }

  return {};
};

export async function POST(request: Request) {
  if (request.method !== 'POST') {
    return NextResponse.json({ error: 'Method not allowed' }, { status: 405 });
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN && process.env.VITE_BLOB_READ_WRITE_TOKEN) {
    process.env.BLOB_READ_WRITE_TOKEN = process.env.VITE_BLOB_READ_WRITE_TOKEN;
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: 'Vercel Blob token não configurado.' },
      { status: 500 }
    );
  }

  try {
    const body = await resolveRequestBody(request);

    const jsonResponse = await handleUpload({
      body: body as HandleUploadBody,
      request,
      onBeforeGenerateToken: async () => {
        return {
          allowedContentTypes: ['application/pdf'],
          maximumSizeInBytes: MAX_UPLOAD_BYTES,
          addRandomSuffix: false,
          tokenPayload: JSON.stringify({ source: 'espelho-mc' })
        };
      },
      onUploadCompleted: async () => {
        // Opcional: ação pós-upload.
      }
    });

    return NextResponse.json(jsonResponse);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);

    if (errorMessage.includes('Cannot destructure property')) {
      return NextResponse.json(
        { error: 'Payload de token inválido. Tente novamente.' },
        { status: 400 }
      );
    }

    return NextResponse.json({ error: errorMessage }, { status: 400 });
  }
}
