import { LineBot, LineContext, LineEvent } from 'bottender';
import { sendMainMenu } from './mainMenu';
import { handleClassInfo } from './handlers/classInfo';
import { handleInstructor } from './handlers/instructor';
import { handleWhyCourse } from './handlers/whyCourse';
import { handleRequirements } from './handlers/requirements';
import { handleSchedule } from './handlers/schedule';
import { handleHomework } from './handlers/homework';
import { handleFinalProject } from './handlers/finalProject';
import { handleGrading } from './handlers/grading';
import { handleSuggestions } from './handlers/suggestions';

const ACTION_MAP: Record<string, (ctx: LineContext) => Promise<void>> = {
  'action=classInfo': handleClassInfo,
  'action=instructor': handleInstructor,
  'action=whyCourse': handleWhyCourse,
  'action=requirements': handleRequirements,
  'action=schedule': handleSchedule,
  'action=homework': handleHomework,
  'action=finalProject': handleFinalProject,
  'action=grading': handleGrading,
  'action=suggestions': handleSuggestions,
};

const MENU_TRIGGERS = new Set(['menu', '主選單', 'help', '選單', 'start']);

async function dispatch(context: LineContext): Promise<void> {
  const event = context.event as LineEvent;

  // New friend → welcome + menu
  if (event.isFollow) {
    await context.sendText(
      '歡迎加入 NTU Web Programming 課程諮詢 Bot！👋\n點選下方選單，快速了解課程各項資訊。'
    );
    await sendMainMenu(context);
    return;
  }

  if (event.isText) {
    const text = (event.text ?? '').trim();

    // Menu trigger keywords
    if (MENU_TRIGGERS.has(text.toLowerCase())) {
      await sendMainMenu(context);
      return;
    }

    // Imagemap tap → sends "action=xxx" as a message text
    const handler = ACTION_MAP[text];
    if (handler) {
      await handler(context);
      return;
    }

    // Fallback
    await context.sendText(
      `抱歉，我還不懂「${text}」😅\n\n傳「menu」或「主選單」可以叫出課程諮詢選單！`
    );
    await sendMainMenu(context);
  }
}

let cachedBot: LineBot | null = null;

export function getBot(): LineBot {
  if (cachedBot) return cachedBot;

  const accessToken = process.env.LINE_ACCESS_TOKEN;
  const channelSecret = process.env.LINE_CHANNEL_SECRET;

  if (!accessToken || !channelSecret) {
    throw new Error(
      'Missing LINE_ACCESS_TOKEN or LINE_CHANNEL_SECRET environment variable.'
    );
  }

  const bot = new LineBot({ accessToken, channelSecret });
  bot.onEvent(dispatch);

  cachedBot = bot;
  return bot;
}
