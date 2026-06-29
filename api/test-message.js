const TELEGRAM_BOT_TOKEN = "8395194825:AAGdU4Mn0bIKkbG8IT-jzFx8rr_AznoKXKM";
const TELEGRAM_CHAT_ID = "1778434410";

module.exports = async function handler(req, res) {
  try {
    const tg = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: "✅ Test xabar keldi. For O sayti Telegramga ulandi.",
      })
    });

    const data = await tg.json().catch(() => ({}));

    return res.status(200).json({
      ok: !!data.ok,
      telegramOk: !!data.ok,
      telegramError: data.description || null
    });
  } catch (error) {
    return res.status(200).json({
      ok: false,
      error: error.message
    });
  }
};
