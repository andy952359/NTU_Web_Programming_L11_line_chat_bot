import { LineContext } from 'bottender';

// Imagemap layout — 1040×780, 3 cols × 3 rows
const W = 1040;
const H = 780;
const cols = 3;
const rows = 3;
const cellW = Math.floor(W / cols); // 346
const cellH = Math.floor(H / rows); // 260

// Exact left-edge of each column (avoids pixel drift)
function colX(c: number) {
  return Math.round((c * W) / cols);
}
function colW(c: number) {
  return Math.round(((c + 1) * W) / cols) - colX(c);
}

const ACTIONS = [
  'action=classInfo',
  'action=instructor',
  'action=whyCourse',
  'action=requirements',
  'action=schedule',
  'action=homework',
  'action=finalProject',
  'action=grading',
  'action=suggestions',
];

export async function sendMainMenu(context: LineContext): Promise<void> {
  const baseUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/api/imagemap/menu`;

  const actions = ACTIONS.map((text, i) => {
    const c = i % cols;
    const r = Math.floor(i / cols);
    return {
      type: 'message' as const,
      label: text.replace('action=', ''),
      text,
      area: {
        x: colX(c),
        y: r * cellH,
        width: colW(c),
        height: cellH,
      },
    };
  });

  await (context as any).sendImagemap({
    baseUrl,
    altText: '課程諮詢選單 — 點選您想了解的主題',
    baseSize: { width: W, height: H },
    actions,
  });
}
