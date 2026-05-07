import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

// LINE requires these specific sizes for imagemap baseUrl
const ALLOWED_SIZES = [240, 300, 460, 700, 1040];

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ size: string }> }
) {
  const { size: sizeStr } = await params;
  const size = parseInt(sizeStr, 10);

  if (!ALLOWED_SIZES.includes(size)) {
    return NextResponse.json({ error: 'Invalid size' }, { status: 400 });
  }

  const srcPath = path.join(process.cwd(), 'public', 'images', 'menu-base.png');
  if (!fs.existsSync(srcPath)) {
    return NextResponse.json({ error: 'Image not found' }, { status: 404 });
  }

  // Dynamic import to keep sharp out of the module graph until needed
  const sharp = (await import('sharp')).default;
  const buf = await sharp(srcPath).resize(size).png().toBuffer();

  return new NextResponse(buf as unknown as BodyInit, {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
