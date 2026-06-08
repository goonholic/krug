// Vercel serverless function (zero-config): POST /api/lead
// Receives the booking form, validates it, and (TODO) forwards the lead.
module.exports = function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  // Vercel parses JSON bodies automatically into req.body.
  const body = req.body || {};
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone : "";
  const format = body.format;

  const nameOk = /^[А-Яа-яЁё]{2,15}$/.test(name);
  const phoneOk = /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/.test(phone);
  const formatOk = ["trial", "course", "unlimited", "gift", "undecided"].includes(
    format
  );

  if (!nameOk || !phoneOk || !formatOk) {
    return res.status(422).json({ ok: false, error: "validation" });
  }

  // TODO: forward the lead to your CRM / Telegram bot / email here.
  // Example (Telegram):
  //   await fetch(`https://api.telegram.org/bot${process.env.TG_TOKEN}/sendMessage`, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       chat_id: process.env.TG_CHAT_ID,
  //       text: `Новая заявка: ${name}, ${phone}, ${format}`,
  //     }),
  //   });
  console.log("[lead]", { name, phone, format });

  return res.status(200).json({ ok: true });
};
