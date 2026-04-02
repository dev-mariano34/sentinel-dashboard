export const analyzeAlertAI = async (message) => {
  try {
    // 🔥 IA REAL (DESACTIVADA POR QUOTA)
    /*
    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Sos un analista de ciberseguridad. Clasificá alertas como: low, medium o high."
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 10
    });

    return response.choices[0].message.content.trim();
    */

    // 💣 FALLBACK INTELIGENTE (ACTIVO)
    const lower = message.toLowerCase();

    if (lower.includes("login") || lower.includes("failed")) {
      return "high";
    }

    if (lower.includes("error") || lower.includes("warning")) {
      return "medium";
    }

    return "low";

  } catch (error) {
    console.error("Fallback activado:", error.message);
    return "low";
  }
};