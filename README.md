# 🇮🇹 Italiano Ufficiale — A1 & A2 CEFR Web App

**Official Italian Learning App** based on the QCER/CEFR curriculum (Ministero dell'Istruzione).

---

## 📁 What's in this package

```
italiano-web/
├── italiano-standalone.html   ← ✅ OPEN THIS IN ANY BROWSER (no install needed)
├── index.html                 ← Vite entry (for dev/production build)
├── package.json               ← Node.js dependencies
├── vite.config.js             ← Vite build config
├── src/
│   ├── main.jsx               ← React entry point
│   ├── App.jsx                ← Full app source
│   └── index.css              ← Global styles
└── README.md                  ← This file
```

---

## 🚀 Option 1 — Instant: Open Standalone File

**No installation, no server, no build step.**

1. Open `italiano-standalone.html` in **Chrome**, **Edge**, or **Firefox**
2. That's it! The app loads from CDN.

> **Best browser:** Chrome or Edge for full 🎤 Speech Recognition support.

---

## ⚡ Option 2 — Development Server (Vite)

For the fastest performance and live-reload during development:

```bash
# Install dependencies (requires Node.js 18+)
npm install

# Start dev server
npm run dev
```

Then open: **http://localhost:5173**

---

## 🏗️ Option 3 — Production Build

```bash
npm install
npm run build
```

Output goes to `dist/` — ready to deploy anywhere.

---

## ☁️ Option 4 — Deploy to the Web (Free Hosting)

### Netlify (easiest — drag & drop)
1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Drag the `dist/` folder (after `npm run build`) onto the Netlify dashboard
3. Your app is live at a URL like `https://your-app.netlify.app`

**OR** just drag `italiano-standalone.html` to Netlify Drop:
- Go to [app.netlify.com/drop](https://app.netlify.com/drop)
- Drag & drop the HTML file
- Instantly live!

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
1. Push to a GitHub repo
2. Go to Settings → Pages → Source: GitHub Actions
3. Add this `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install && npm run build
      - uses: JamesIves/github-pages-deploy-action@v4
        with:
          folder: dist
```

### Any Static Host (Nginx, Apache, etc.)
```bash
npm run build
# Copy dist/ contents to your web server's public folder
```

---

## 📱 Features

| Feature | Description |
|---------|-------------|
| 📖 **12 Modules** | 6 A1 + 6 A2, aligned to official CEFR/QCER |
| 🃏 **Flashcards** | 3D flip cards with real photos |
| 🎮 **Image Match** | Interactive drag-and-match game |
| 🎧 **Listening** | Native TTS audio, 4-option quiz |
| 🎤 **Speaking** | Microphone + AI pronunciation scoring |
| 📐 **Grammar** | Full tables, notes & examples |
| ✏️ **Exercises** | Multiple choice + fill-in-the-blank |
| 🎓 **Tests** | Certification-style final exam per level |
| 📊 **Progress** | Tracks learned words across sessions |

---

## 🛠️ Technical Stack

- **React 18** — UI framework
- **Vite 5** — Build tool & dev server
- **Web Speech API** — Text-to-Speech (listening) & Speech Recognition (speaking)
- **CSS Animations** — Spring physics, 3D transforms, confetti
- **Unsplash** — High-quality vocabulary images (CDN)
- **Google Fonts** — Playfair Display + Lora

---

## 🌐 Browser Compatibility

| Browser | Vocab/Grammar | Listening (TTS) | Speaking (Mic) |
|---------|--------------|-----------------|----------------|
| Chrome 90+ | ✅ | ✅ | ✅ |
| Edge 90+ | ✅ | ✅ | ✅ |
| Firefox 100+ | ✅ | ✅ | ⚠️ Limited |
| Safari 15+ | ✅ | ✅ | ⚠️ Limited |
| Mobile Chrome | ✅ | ✅ | ✅ |

---

## 📋 CEFR Curriculum Coverage

Based on the official **Sillabo di riferimento per i livelli di competenza** (Società Dante Alighieri, PLIDA, CELI, CILS standards).

### A1 Modules
1. Saluti e Presentazioni (Greetings)
2. Numeri e Date (Numbers & Dates)
3. La Famiglia (The Family)
4. Giorni, Mesi e Stagioni (Calendar)
5. Cibo e Bevande (Food & Drinks)
6. La Casa (The Home)

### A2 Modules
1. Il Passato Prossimo (Past Tense)
2. Il Lavoro e le Professioni (Work)
3. I Trasporti e i Viaggi (Transport)
4. La Salute e il Corpo (Health)
5. Lo Shopping e i Vestiti (Shopping)
6. Il Futuro Semplice (Future Tense)

---

*Buono studio! 🍕*
