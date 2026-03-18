import { NextResponse } from 'next/server';

// Esta rota foi substituída por escrita direta via Firebase client SDK no frontend.
// Mantida apenas para não quebrar chamadas legadas.
export async function POST() {
  return NextResponse.json(
    { error: 'Este endpoint foi descontinuado. O envio agora é feito diretamente pelo cliente.' },
    { status: 410 }
  );
}
