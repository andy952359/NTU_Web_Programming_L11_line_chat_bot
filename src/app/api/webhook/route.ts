import { NextRequest, NextResponse } from 'next/server';
import { getBot } from '@/bot';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 30;

// Health check (open in browser to confirm the route is alive).
export async function GET() {
  return NextResponse.json({ status: 'ok', message: 'LINE webhook is alive' });
}

// LINE will POST events here.
export async function POST(request: NextRequest) {
  const rawBody = await request.text();

  const headers: Record<string, string> = {};
  request.headers.forEach((value, key) => {
    headers[key] = value;
  });

  let body: Record<string, unknown> = {};
  try {
    body = rawBody ? (JSON.parse(rawBody) as Record<string, unknown>) : {};
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  try {
    const bot = getBot();
    const requestHandler = bot.createRequestHandler();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await requestHandler(body as any, {
      method: request.method,
      path: '/api/webhook',
      query: Object.fromEntries(request.nextUrl.searchParams),
      headers,
      rawBody,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      body: body as any,
      params: {},
      url: request.url,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('[webhook] error', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
