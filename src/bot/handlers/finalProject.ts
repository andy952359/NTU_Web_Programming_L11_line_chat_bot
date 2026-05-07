import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleFinalProject(context: LineContext): Promise<void> {
  const c = COURSE.finalProject;
  await context.sendButtonTemplate(c.title, {
    title: c.title,
    text: c.lines.join('\n'),
    actions: [
      { type: 'message', label: '🏠 回主選單', text: 'menu' },
    ],
  });
}
