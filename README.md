# NebulaPlay

A neon sci-fi cloud-gaming homepage prototype built with React 19, Vite 8, GSAP, Motion, Lenis, Tailwind CSS 4 and Lucide.

## Run in GitHub Codespaces

1. Open the repository and select **Code → Codespaces → Create codespace**.
2. Choose the `feat/cinematic-homepage` branch.
3. In the Codespaces terminal run:

```bash
npm install
npm run dev
```

4. Open forwarded port **5173** from the **Ports** panel.

The Vite server is configured to listen on `0.0.0.0` for Codespaces port forwarding.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/aarushraskar1/NebulaPlay.git
cd NebulaPlay
git switch feat/cinematic-homepage
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Homepage features

- Custom orbital **N** logo and SVG favicon.
- Glassmorphism navigation with a working client-side game search.
- Cinematic space background, animated star field and gradient lighting.
- CSS-built 3D controller with orbital rings, floating platform and pointer-driven parallax.
- Motion-powered floating elements, modal transitions and interactive feature panels.
- Horizontally arranged trending game cards with spring-based 3D tilt and cursor shine.
- Responsive desktop, tablet and mobile layouts.
- Reduced-motion accessibility support.

## Current scope

This is a frontend landing-page prototype. The early-access form is demo-only and stores its confirmation in React state for the current session. No real game streaming, authentication, payments, persisted waitlist, or backend integration is connected yet.

Game artwork and the cosmic hero background are loaded from Unsplash. Google Fonts are loaded from Google Fonts, so those assets need an internet connection in the browser.
