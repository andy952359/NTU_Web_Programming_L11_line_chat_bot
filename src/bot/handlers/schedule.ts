import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleSchedule(context: LineContext): Promise<void> {
  const s = COURSE.schedule;

  // LINE carousel allows max 10 cards, split into two batches if needed
  const batch1 = s.slice(0, 5);
  const batch2 = s.slice(5);

  const makeColumn = (item: (typeof s)[number]) => ({
    title: `${item.week} ${item.title}`,
    text: item.desc,
    actions: [
      { type: 'message' as const, label: '🏠 回主選單', text: 'menu' },
    ],
  });

  await context.sendText('📚 課程內容 & 進度表（共 10 講）');

  await context.sendCarouselTemplate('課程進度（第 1–5 講）', batch1.map(makeColumn));
  await context.sendCarouselTemplate('課程進度（第 6–10 講）', batch2.map(makeColumn));
}
