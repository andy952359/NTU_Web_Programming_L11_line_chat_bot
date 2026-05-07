import { LineContext } from 'bottender';
import { COURSE } from '../data/courseInfo';

export async function handleClassInfo(context: LineContext): Promise<void> {
  const c = COURSE.classInfo;
  await context.sendButtonTemplate(c.title, {
    title: c.title,
    text: c.lines.join('\n'),
    actions: [
      { type: 'uri', label: '查看完整課程說明', uri: c.notionUrl },
      { type: 'message', label: '🏠 回主選單', text: 'menu' },
    ],
  });
}
