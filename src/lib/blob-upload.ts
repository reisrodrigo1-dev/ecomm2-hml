import { upload } from '@vercel/blob/client';

const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

const sanitizeFileName = (fileName: string): string => {
  return fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
};

export const validatePdfUpload = (file: File): string | null => {
  const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');

  if (!isPdf) {
    return 'Apenas arquivos PDF são aceitos.';
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return 'Arquivo deve ter no máximo 15 MB.';
  }

  return null;
};

export const uploadPdfDirectToBlob = async (
  file: File,
  folder: string,
  onProgress?: (percentage: number) => void,
): Promise<{ downloadUrl: string; fileName: string }> => {
  const safeName = sanitizeFileName(file.name);
  const pathname = `${folder}/${Date.now()}-${safeName}`;

  try {
    const blob = await upload(pathname, file, {
      access: 'public',
      handleUploadUrl: '/api/blob-upload-token',
      contentType: 'application/pdf',
      multipart: true,
      onUploadProgress: (event) => {
        if (!onProgress) {
          return;
        }

        const pct = Number.isFinite(event.percentage) ? Math.round(event.percentage) : 0;
        onProgress(Math.max(0, Math.min(100, pct)));
      }
    });

    return {
      downloadUrl: blob.url,
      fileName: file.name
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);

    if (message.includes('Failed to retrieve the client token')) {
      throw new Error('Falha ao obter token de upload. Verifique a configuração do Blob e tente novamente.');
    }

    if (message.includes('No token found') || message.includes('BLOB_READ_WRITE_TOKEN')) {
      throw new Error('Token do Vercel Blob não configurado no servidor.');
    }

    if (
      message.includes('413') ||
      message.toLowerCase().includes('too large') ||
      message.toLowerCase().includes('maximum')
    ) {
      throw new Error('Arquivo muito grande para o servidor (413). Reduza o PDF e tente novamente.');
    }

    throw new Error(message || 'Falha no upload do PDF.');
  }
};
