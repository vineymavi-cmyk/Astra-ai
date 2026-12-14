export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    return res.status(500).json({
      error: "API key is not configured in Vercel"
    });
  }

  try {
    const { message } = req.body || {};

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "X-Title": "Astra AI"
        },
        body: JSON.stringify({
          model: "qwen/qwen3-vl-235b-a22b-thinking:free",
          messages: [
            {
              role: "system",
              content: "You are Astra AI, a helpful advanced AI assistant. Answer clearly in the user's language. Think carefully before answering."
            },
            {
              role: "user",
              content: message
            }
          ],
          max_tokens: 2000
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "AI request failed"
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "No response received"
    });

  } catch (error) {
    return res.status(500).json({
      error: "Server error. Please try again."
    });
  }
}
