const TELEGRAM_BOT_TOKEN = "8395194825:AAGdU4Mn0bIKkbG8IT-jzFx8rr_AznoKXKM";
const TELEGRAM_CHAT_ID = "1778434410";

module.exports = async function handler(req, res) {
  try {
    const r = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/getMe`);
    const data = await r.json().catch(() => ({}));

    return res.status(200).json({
      ok: !!data.ok && !!TELEGRAM_CHAT_ID,
      tokenConfigured: true,
      chatIdConfigured: !!TELEGRAM_CHAT_ID,
      telegramOk: !!data.ok,
      bot: data.result?.username || null,
      telegramError: data.description || null
    });
  } catch (error) {
    return res.status(200).json({
      ok: false,
      tokenConfigured: true,
      chatIdConfigured: !!TELEGRAM_CHAT_ID,
      telegramOk: false,
      error: error.message
    });
  }
};
