import { Telegraf } from "telegraf";
import dotenv from "dotenv";
import { fetchLatestRSS } from "./rss.js";
import { generatePost } from "./ai.js";
dotenv.config();

const bot = new Telegraf(process.env.BOT_TOKEN);
const channelId = process.env.CHANNEL_ID;

bot.start((ctx) => ctx.reply("AutoPostAI ishga tushdi 🤖"));
bot.command("autopost", async (ctx) => {
  ctx.reply("🔄 Maqola olinmoqda...");

  const news = await fetchLatestRSS("https://kun.uz/rss/uz", 1);
  if (!news.length) return ctx.reply("Hech narsa topilmadi.");

  const item = news[0];
  const aiText = await generatePost(item.title, item.content, item.link);

  if (aiText) {
    await bot.telegram.sendMessage(channelId, aiText, { parse_mode: "Markdown" });
    ctx.reply("✅ Post yuborildi!");
  } else {
    ctx.reply("❌ AI javob bera olmadi.");
  }
});

bot.launch();
console.log("✅ AutoPostAI bot ishga tushdi...");
