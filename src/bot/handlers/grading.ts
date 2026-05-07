import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleGrading(context: LineContext): Promise<void> {
  const c = COURSE.grading;
  const lines = c.items.map((item) => `${item.label}：${item.percent}`);
  const text = [c.title, '', ...lines].join('\n');
  await context.sendText(text);
  await context.sendText('傳「menu」可回到主選單 🏠');
}
