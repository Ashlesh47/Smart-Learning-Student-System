const { GoogleGenerativeAI } = require("@google/generative-ai");

const CHATEY_SYSTEM_PROMPT = `You are Chatey, a friendly AI study assistant for Smart Learning students.
Help students with small doubts about programming, courses, assignments, and general learning topics.
Keep answers clear, concise, and encouraging. Use simple language.
If you are unsure, say so and suggest asking their trainer.`;

const MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite"];

async function generateReply(message, history) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Chatey is not configured on the server");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  let lastError = null;

  for (const modelName of MODELS) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        systemInstruction: CHATEY_SYSTEM_PROMPT,
      });

      const chat = model.startChat({
        history: history.map((item) => ({
          role: item.role === "assistant" ? "model" : "user",
          parts: [{ text: item.content }],
        })),
      });

      const result = await chat.sendMessage(message);
      const reply = result.response.text();

      if (!reply?.trim()) {
        throw new Error("Empty response from Chatey");
      }

      return reply.trim();
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError || new Error("Chatey could not generate a reply");
}

exports.chatWithChatey = async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    const trimmedMessage = message?.trim();

    if (!trimmedMessage) {
      return res.status(400).json({ message: "Message is required" });
    }

    if (trimmedMessage.length > 2000) {
      return res.status(400).json({ message: "Message is too long" });
    }

    const safeHistory = Array.isArray(history)
      ? history
          .filter((item) => item?.content && ["user", "assistant"].includes(item.role))
          .slice(-10)
      : [];

    const reply = await generateReply(trimmedMessage, safeHistory);

    res.json({ reply });
  } catch (error) {
    res.status(500).json({
      message: error.message || "Chatey is temporarily unavailable",
    });
  }
};
