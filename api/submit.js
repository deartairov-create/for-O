const TELEGRAM_BOT_TOKEN = "8395194825:AAGdU4Mn0bIKkbG8IT-jzFx8rr_AznoKXKM";
const TELEGRAM_CHAT_ID = "1778434410";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function line(label, value) {
  const v = Array.isArray(value) ? value.join(", ") : value;
  return `<b>${escapeHtml(label)}:</b> ${escapeHtml(v || "-")}`;
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Only POST allowed" });
  }

  try {
    const body = req.body || {};

    if (body.website) {
      return res.status(200).json({ ok: true, spamIgnored: true });
    }

    const text = [
      "💌 <b>For O saytidan yangi javob keldi</b>",
      "",
      line("Ism/laqab", body.name),
      line("Kayfiyat", body.mood),
      line("Kayfiyat balli", body.moodLevel),
      line("Kecha nima bo‘ldi", body.whatHappened),
      line("Blok statusi", body.blockStatus),
      line("Ego verdict", body.egoVerdict),
      line("Seshanba ko‘rishamizmi", body.tuesday),
      line("Ko‘rishish vaqti", body.meetingTime),
      line("Darsga kiradimi", body.classStatus),
      line("Yarashish ehtimoli", body.peacePercent ? body.peacePercent + "%" : "-"),
      line("Jarima variantlari", body.fines && body.fines.length ? body.fines : "-"),
      line("Oxirgi gap", body.finalMessage),
      "",
      "🕊 <i>Maqsad: kayfiyatni ko‘tarish va gapni chiroyli hal qilish.</i>"
    ].join("\n");

    const tg = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text,
        parse_mode: "HTML",
        disable_web_page_preview: true
      })
    });

    const data = await tg.json().catch(() => ({}));

    if (!data.ok) {
      return res.status(200).json({
        ok: false,
        error: "Telegram send failed",
        telegramError: data.description || "Unknown Telegram error"
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(200).json({ ok: false, error: error.message });
  }
};
