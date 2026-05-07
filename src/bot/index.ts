import { LineBot, LineContext, LineEvent } from 'bottender';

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

  const bot = new LineBot({
    accessToken,
    channelSecret,
  });

  bot.onEvent(async (context: LineContext) => {
    const event = context.event as LineEvent;
    if (event.isText || event.isFollow || event.isPostback) {
      await context.sendText('Hello, webhook works!');
    }
  });

  cachedBot = bot;
  return bot;
}
