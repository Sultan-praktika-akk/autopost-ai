# 🤖 AutoPostAI — Sun’iy Intellekt yordamida avtomatik Telegram post generator

AutoPostAI — bu **RSS yangiliklaridan avtomatik tarzda post yaratib, Telegram kanalga yuboruvchi** sun’iy intellekt asosidagi bot.

---

## 🚀 Loyihaning asosiy g‘oyasi
Ko‘plab Telegram kanallar uchun kontent yaratish vaqt talab etadi. AutoPostAI bu jarayonni **to‘liq avtomatlashtiradi**:

1. Yangiliklarni RSS orqali oladi (masalan, [kun.uz](https://kun.uz/rss/uz))
2. OpenAI yordamida post matnini tahlil qiladi va **ikki professional variant** yaratadi
3. Tayyor postni sizning **Telegram kanal**ingizga yuboradi

---

## 🧩 Texnologiyalar

| Texnologiya | Vazifasi |
|--------------|----------|
| **Node.js (v20.19.5)** | Asosiy backend muhiti |
| **Telegraf** | Telegram Bot API uchun framework |
| **RSS Parser** | Yangiliklarni RSS orqali olish uchun |
| **OpenAI API** | Sun’iy intellekt yordamida post yaratish |
| **dotenv** | Maxfiy kalitlarni .env faylda saqlash uchun |

---

## 📂 Loyihaning tuzilmasi

autopost-ai/
└── bot/
    ├── bot.js         # Asosiy Telegram bot kodi
    ├── ai.js          # OpenAI bilan ishlovchi modul
    ├── rss.js         # Yangiliklarni RSS orqali olish
    ├── .env           # Maxfiy kalitlar
    ├── package.json   # Loyihaning konfiguratsiyasi
    └── README.md      # Loyihaning tavsifi

---

## ⚙️ O‘rnatish va ishga tushirish

### 1️⃣ Muhitni tayyorlang
- Node.js (v20.19.5 yoki LTS)
- Python 3.11+
- Visual Studio Build Tools (MSBuild, C++ Tools, Windows SDK)

### 2️⃣ Loyihani klonlash
git clone https://github.com/username/autopost-ai.git
cd autopost-ai/bot

### 3️⃣ Kutubxonalarni o‘rnatish
npm install

### 4️⃣ .env faylini yarating
BOT_TOKEN=your_telegram_bot_token
OPENAI_API_KEY=your_openai_api_key
CHANNEL_ID=@your_channel_name

### 5️⃣ Botni ishga tushirish
node bot.js

---

## 🧠 Ish jarayoni

- `/start` — Bot ishga tushganini bildiradi  
- `/autopost` — So‘nggi yangilikni oladi, AI yordamida tahrirlaydi va kanalga yuboradi  
- Har bir post uchun AI ikki variantli matn yaratadi:
  - Qisqa, emojili, hashtagli post
  - Uzunroq, professional tahliliy post

---

## 📈 Kelajakdagi kengaytirishlar
- Bir nechta manbalardan (YouTube, Twitter, Bloglar) ma’lumot olish  
- Maqola turlari bo‘yicha avtomatik tahlil qilish  
- Statistika va ko‘rishlar asosida optimallashtirish  
- Veb-dashboard (React/Next.js asosida)

---

## 👨‍💻 Muallif haqida
**Loyiha muallifi:** Sultan Qudaybergenov  
**Yo‘nalish:** Sun’iy intellekt va avtomatlashtirish tizimlari  
**Loyiha turi:** Diplom ishi (AutoPostAI)

---

## 🏁 Litsenziya
MIT License — bu koddan erkin foydalanish, o‘rganish va kengaytirish mumkin.

---
