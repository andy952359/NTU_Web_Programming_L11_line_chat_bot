import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleHomework(context: LineContext): Promise<void> {
  const c = COURSE.homework;
  await context.sendButtonTemplate(c.title, {
    title: c.title,
    text: c.lines.join('\n'),
    actions: [
      { type: 'message', label: '🏠 回主選單', text: 'menu' },
    ],
  });
}
