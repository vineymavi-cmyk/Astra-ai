export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "Missing OPENROUTER_API_KEY" });
  }

  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const message = body.message;
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "Invalid 'message' in request body" });
  }

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,

        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "nvidia/nemotron-3-ultra-55b-a55b:free",
        messages: [{ role: "user", content: message }],
      }),
    });

    const rawText = await response.text();
    let data;
    try {
      data = JSON.parse(rawText);
    } catch {
      data = null;
    }

    if (!response.ok) {
      return res.status(response.status).json({
        error: data?.error?.message || rawText || "API Error",
      });
    }

    return res.status(200).json({
      reply: data?.choices?.[0]?.message?.content ?? "No reply",
    });
  } catch (error) {
    return res.status(500).json({ error: error?.message || "Internal server error" });
  }
}
