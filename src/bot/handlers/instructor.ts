import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleInstructor(context: LineContext): Promise<void> {
  const c = COURSE.instructor;
  await context.sendButtonTemplate(c.title, {
    title: c.title,
    text: c.lines.join('\n'),
    actions: [
      { type: 'uri', label: '了解更多', uri: c.notionUrl },
      { type: 'message', label: '🏠 回主選單', text: 'menu' },
    ],
  });
}
