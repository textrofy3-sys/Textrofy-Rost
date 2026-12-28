# TEXTROFY ROAST AI

> **Get Roasted. Laugh Hard. Share the Burn.**

A production-ready, local-first AI comedy and roasting studio built with **React + Vite + TypeScript + Vanilla CSS**, powered by the user's own **Google Gemini API key**. Zero paid backend, zero fake AI responses, zero user accounts.

## Key Features

- **Glassmorphism UI**: Animated cosmic gradients, frosted glass panels, soft glowing buttons, dark & light themes, reduced-motion support, and an original 3D robot comedy mascot.
- **Roast Studio**: Full prompt controls including 8 targets, 3 languages (**Hindi**, **Hinglish**, **English**), 8 built-in modes (+ user-created custom modes), 4 intensities, 4 lengths, Humor Level, Punchline Density, Dramatic Style, and custom instructions.
- **Follow-up Roast Engine**: One-click **Make It Funnier**, **Make It More Savage**, **Roast Again (Fresh Angle)**, **Roast My Ideas**, **Roast My Business Plan**, **Roast My Chat**, **Roast My Friend**, and **End With Appreciation**.
- **AI Roast Battle**: Pit two contenders head-to-head. Gemini returns structured 3-round comparisons, real scores, a winner, and a comedic verdict—never hardcoded winners.
- **Roast Gallery (IndexedDB)**: Search, filter by mode/type/favorites, sort by date, favorite, delete, clear all, and safe **Export / Import JSON** with corrupt-record recovery.
- **Share Card Generator (Canvas PNG)**: Generate crisp **9:16 Story (1080×1920)** and **1:1 Square (1080×1080)** PNG cards client-side with Hindi/Devanagari font support, palette options, Download PNG, and Web Share API file sharing.
- **Bring Your Own Gemini API Key**: Live model listing (`GET /v1beta/models`), transparent automatic model selection heuristic, manual model selection + custom entry, real connection verification (`generateContent` test), and strict honest error reporting.
- **PWA & Offline App Shell**: Web App Manifest, resized icons (`192`, `512`, `maskable`, `apple-touch-icon`), Service Worker with update notification banner, and offline access to Roast Gallery & Settings. **API keys and Gemini requests are strictly excluded from Service Worker caching.**
- **SEO Ready**: 8 indexable static HTML pages generated at build time (`scripts/postbuild.mjs`) with unique titles, descriptions, canonical URLs, FAQ JSON-LD schema, `sitemap.xml`, `robots.txt`, and Open Graph metadata.

---

## Security & Privacy Honesty

- **Client-side personal-key model**: Because this app deploys as a static site without a backend proxy, requests go directly from your browser to `https://generativelanguage.googleapis.com/v1beta` using the `x-goog-api-key` header.
- **No guaranteed key secrecy in browsers**: Browser storage and client-side requests cannot guarantee secrecy. On shared devices, leave **Optional Local Save** turned **OFF** (the default—session memory only).
- **Local-first data**: Roast history, favorites, custom modes, and settings stay inside your browser's IndexedDB and LocalStorage. Anyone with access to the same browser profile or device can view locally saved data.
- **Settings export safety**: Exporting settings intentionally excludes any saved API key.
- **Never commit keys**: Do not put a Gemini API key in `VITE_*` environment variables or source code.

---

## Local Development

```bash
npm install
npm run dev
```

### Verification & Tests

```bash
npm run typecheck
npm run test:run
npm run build
npm run preview
```

---

## Cloudflare Pages Deployment Guide (Mobile-Friendly)

You can deploy **TEXTROFY ROAST AI** on Cloudflare Pages in under 3 minutes—even from a phone browser!

### Option A: Connect via GitHub (Recommended)

1. Push this repository to GitHub (make sure **no API keys** are committed).
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository.
4. Set the build configuration:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Environment variables**: *None required!*
5. Click **Save and Deploy**.

Cloudflare Pages automatically serves:
- Static SEO pages (`/ai-roast-generator`, `/hindi-roast-generator`, etc.)
- `public/_headers` (security headers, no-cache for `sw.js`, immutable cache for `/assets/*`)
- `public/_redirects` (SPA fallback `/* /index.html 200` for client routes)
- `sitemap.xml`, `robots.txt`, and `manifest.webmanifest`

### Option B: Direct Upload (Using Pre-Built `dist/` Folder)

1. Run `npm run build` on your machine.
2. Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
3. Upload the contents of the `dist/` folder.
4. Deploy!

---

## Project Structure

```text
textrofy-roast-ai/
├── public/
│   ├── icons/                # 192, 512, maskable-512, apple-touch-icon PNGs
│   ├── _headers              # Cloudflare Pages security & cache headers
│   ├── _redirects            # Cloudflare Pages SPA fallback
│   ├── favicon.png           # App favicon
│   ├── hero-bg.webp          # Aurora glass hero backdrop
│   ├── manifest.webmanifest  # PWA manifest with shortcuts
│   ├── mascot.png / .webp    # 3D comedy robot mascot
│   ├── og-image.png          # 1200×630 Open Graph preview image
│   ├── robots.txt            # Crawler rules
│   └── sw.js                 # Offline app shell Service Worker
├── scripts/
│   └── postbuild.mjs         # Generates 8 static SEO pages, sitemap.xml & SW cache list
├── src/
│   ├── components/           # Layout, ShareCardModal, ErrorBanner, ConfirmModal, etc.
│   ├── context/              # Central AppContext (API, models, history, PWA, theme)
│   ├── data/                 # Roast modes, targets, languages & SEO page definitions
│   ├── lib/
│   │   ├── geminiClient.ts   # Real Gemini REST client + error classifier
│   │   ├── promptEngine.ts   # Mode/language/follow-up/battle prompt builder
│   │   ├── shareCard.ts      # HTML5 Canvas 2D PNG Share Card renderer
│   │   ├── shareUtils.ts     # Clipboard fallback, TXT/PNG download, WhatsApp, Web Share
│   │   └── storage.ts        # IndexedDB + LocalStorage + safe JSON import/export
│   ├── pages/                # Home, Studio, Modes, Battle, Gallery, Settings, API Setup, SEO
│   ├── test/                 # Vitest unit tests
│   └── types/                # TypeScript definitions
└── vite.config.ts
```

## License

Built for personal and educational demonstration. Bring your own Google Gemini API key and follow Google's Gemini API Terms of Service.
