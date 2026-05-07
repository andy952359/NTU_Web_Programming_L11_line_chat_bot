import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleSuggestions(context: LineContext): Promise<void> {
  const c = COURSE.suggestions;
  const text1 = [c.title, '', ...c.lines].join('\n');
  const text2 = c.checklistLines.join('\n');
  await context.sendText(text1);
  await context.sendText(text2);
  await context.sendText('傳「menu」可回到主選單 🏠');
}
