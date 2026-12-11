# 🛂 StampLingo — Working Holiday Language Passport

A fast, offline-first, multi-language learning web app & PWA crafted specifically for **Working Holiday travelers and people living abroad**.

## ✨ Highlights
- **3 Destination Passports × 4 Full Explanation Languages (`🇭🇰 繁體中文 / 🇬🇧 EN / 🇪🇸 ES / 🇳🇱 NL`)**:
  - 🇪🇸 **Spain (`A1–B2`)**: 206 words, 14 grammar units (197 smart questions), 8 graded articles, 4 real-life field missions
  - 🇬🇧 **UK / AU / CA (`B1–B2`)**: 120 key expressions & false friends, 8 grammar units (112 questions), 6 graded articles, 4 workplace & daily missions
  - 🇳🇱 **Netherlands (`A1–B2`)**: 128 words (`de/het` & false friends), 10 grammar units (140 questions), 8 graded articles, 4 Dutch life missions
- **Anki-Grade SM-2 Spaced Repetition (SRS)** with 7-day review forecast and per-course independent scoreboards
- **12 Interactive Real-Life Roleplay Missions** with native voice audio, pragmatics coaching, optional speech shadowing, and 1-click Save-to-SRS
- **Pluggable Modular Course Architecture** (`courses/registry.js` + lazy-loaded modules) — zero build step, 100% static, offline PWA ready

## 🛠️ Local Validation
```bash
python3 scripts/validate_courses.py
```

## ☕ Configuration (`js/config.js`)
Edit `js/config.js` to set your `buyMeACoffeeUrl` and optional `cloudflareAnalyticsToken`.
