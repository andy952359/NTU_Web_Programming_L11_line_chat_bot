import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleWhyCourse(context: LineContext): Promise<void> {
  const c = COURSE.whyCourse;
  const text = [c.title, '', ...c.lines].join('\n');
  await context.sendText(text);
  await context.sendText('想了解更多？傳「menu」回到主選單 🏠');
}
