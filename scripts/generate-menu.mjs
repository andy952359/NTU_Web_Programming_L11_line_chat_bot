// scripts/generate-menu.mjs
// Run: node scripts/generate-menu.mjs
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const sharp = require('sharp');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const W = 1040;
const H = 780;
const cols = 3;
const rows = 3;
const ch = Math.floor(H / rows); // 260px per row

const topics = [
  { label: '課程資訊' },
  { label: '講師介紹' },
  { label: '為什麼開課' },
  { label: '課程要求' },
  { label: '課程內容' },
  { label: '作業說明' },
  { label: '期末專案' },
  { label: '評分方式' },
  { label: '修課建議' },
];

const colors = [
  '#4A90D9', '#5BA85A', '#E8833A',
  '#9B59B6', '#E74C3C', '#1ABC9C',
  '#F39C12', '#2980B9', '#8E44AD',
];

let cells = '';
topics.forEach((t, i) => {
  const col = i % cols;
  const row = Math.floor(i / cols);
  const x1 = Math.round((col * W) / cols);
  const y1 = row * ch;
  const cellW = Math.round(((col + 1) * W) / cols) - x1;
  const cellH = ch;
  const cx = x1 + cellW / 2;
  const cy = y1 + cellH / 2;

  cells += `
  <rect x="${x1}" y="${y1}" width="${cellW}" height="${cellH}" fill="${colors[i]}"/>
  <line x1="${x1}" y1="${y1}" x2="${x1 + cellW}" y2="${y1}" stroke="white" stroke-width="4"/>
  <line x1="${x1}" y1="${y1}" x2="${x1}" y2="${y1 + cellH}" stroke="white" stroke-width="4"/>
  <text
    x="${cx}" y="${cy}"
    font-size="52" font-weight="bold" fill="white"
    text-anchor="middle" dominant-baseline="middle"
    font-family="Arial, Helvetica, sans-serif"
  >${t.label}</text>`;
});

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${cells}
</svg>`;

const dir = path.join(root, 'public', 'images');
fs.mkdirSync(dir, { recursive: true });

const outPath = path.join(dir, 'menu-base.png');
const info = await sharp(Buffer.from(svg)).resize(W).png().toFile(outPath);
console.log(`✅ menu-base.png created: ${info.width}×${info.height}`);
