# 🧠 NeuralIQ — Intelligence Quotient Test Website

A full-featured, production-grade IQ testing website with a stunning cosmic dark design.

---

## 📁 Project Structure

```
iq-website/
├── index.html          ← Login / Register page
├── dashboard.html      ← User dashboard with IQ gauge & stats
├── test.html           ← IQ test engine (25 questions, timed)
├── results.html        ← Animated results page
├── history.html        ← Full test history with chart
├── leaderboard.html    ← Global leaderboard with podium
│
├── css/
│   └── style.css       ← Complete stylesheet
│
└── js/
    ├── canvas.js       ← Neural network background animation
    ├── auth.js         ← Login / Register logic
    ├── dashboard.js    ← Dashboard stats & gauge
    ├── questions.js    ← 25 IQ questions bank
    ├── test.js         ← Test engine (timer, scoring, flow)
    ├── results.js      ← Results display & confetti
    ├── history.js      ← History table & trend chart
    └── leaderboard.js  ← Leaderboard with mock global data
```

---

## 🚀 How to Run

Simply open `index.html` in any modern browser.

> No server required — runs entirely in the browser using localStorage.

---

## ✨ Features

### 🔐 Auth System
- Login & Register with validation
- Password strength meter
- Social login (Google, GitHub — demo mode)
- Persistent sessions via localStorage

### 🧠 IQ Test Engine
- **25 real questions** across 5 categories:
  - 🌍 General Knowledge
  - 🔢 Math & Numbers
  - 🧩 Logical Reasoning
  - 🔷 Spatial Intelligence
  - 📚 Language & Vocabulary
- Per-question countdown timer
- Difficulty weighting (Easy / Medium / Hard)
- Keyboard shortcuts (1-4 to select, Enter to advance)
- Skip questions option
- Adaptive IQ calculation with time bonuses

### 📊 Dashboard
- IQ Gauge (canvas-drawn semicircle)
- Per-category performance bars
- Test history table
- Animated stat cards

### 🏆 Results Page
- Animated score reveal ring
- Confetti celebration
- Percentile ranking
- Full question review with explanations
- Share result feature

### 📈 History Page
- IQ trend line chart (pure canvas)
- All-time statistics
- Full test log

### 🥇 Leaderboard
- Animated podium (Top 3)
- Global rankings table (mock + your scores)
- Your rank banner

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Color | `#00f5d4` (Cyan) |
| Accent | `#7b2ff7` (Violet) |
| Background | `#050810` |
| Font Display | Syne |
| Font Mono | Space Mono |
| Font Body | Outfit |

---

## 🛠 Tech Stack

- **Pure HTML5 / CSS3 / Vanilla JavaScript**
- No frameworks, no build tools
- Google Fonts
- Canvas API for animations & charts
- localStorage for persistence

---

## 📱 Responsive

- ✅ Desktop
- ✅ Tablet
- ✅ Mobile (sidebar collapses, layouts adapt)

---

Made with ❤️ by NeuralIQ
