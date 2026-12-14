model: "nvidia/nemotron-3-ultra-550b-a55b:free",

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "nvidia/nemotron-3-ultra-550b-a55b:free",
          messages: [
            { role: "user", content: req.body.message }
          ]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "API Error"
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content || "No reply"
    });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
