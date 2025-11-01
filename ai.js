import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generatePost(title, text, link) {
  const prompt = `
  Siz Telegram uchun post yozuvchi AI asistentsiz.
  Maqola sarlavhasi: "${title}"
  Matn: "${text}"
  Talab:
  - O‘zbek tilida yozing
  - 2 variant yarating: qisqa va “hook” (diqqatni tortuvchi)
  - Har bir variantda 2 emoji va 3 hashtag bo‘lsin
  - Oxirida manba: ${link}
  Format:
  ---
  🔹 Variant 1:
  [matn]
  🔹 Variant 2:
  [matn]
  ---
  `;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
    });

    return completion.choices[0].message.content;
  } catch (err) {
    console.error("AI error:", err.message);
    return null;
  }
}
