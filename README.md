# NebulaPlay

A cinematic cloud-gaming landing page built with React, Vite, GSAP, Motion, Lenis, Tailwind CSS 4 and Lucide.

## Run in GitHub Codespaces

1. Open this repository on GitHub.
2. Select **Code → Codespaces → Create codespace on feat/cinematic-homepage** (or open an existing codespace on that branch).
3. In the Codespaces terminal, run:

```bash
npm install
npm run dev
```

4. Open the forwarded **5173** port from the **Ports** panel. Vite is configured to bind to `0.0.0.0`, so Codespaces can forward it.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/aarushraskar1/NebulaPlay.git
cd NebulaPlay
git checkout feat/cinematic-homepage
npm install
npm run dev
```

Vite prints the local development URL (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production bundle is written to `dist/`.

## What's in the homepage

- Responsive cinematic gaming hero and navigation
- Animated title entrance, floating art and scroll reveals (GSAP)
- Smooth scrolling (Lenis + GSAP ScrollTrigger)
- Motion-powered game cards, mobile navigation and early-access modal
- Game category filters
- Responsive layouts and reduced-motion CSS support

## Notes

This repository currently contains the **frontend homepage prototype**. The early-access form is demo-only and stores its confirmation in React state; no email is sent or saved to a backend. Real cloud-game streaming, authentication, billing, account management and a production game catalogue are not connected yet.

Game imagery is loaded from Unsplash URLs and Google Fonts are loaded from Google Fonts, so those assets require internet access in the browser.
