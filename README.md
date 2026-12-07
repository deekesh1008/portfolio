# Deekesh Meena — Data Engineer Portfolio

A modern, cyber-editorial, recruiter-focused portfolio website built with **React**, **Vite**, and **Tailwind CSS**, showcasing **Data Engineering** (primary focus), **AI Engineering**, **Python**, and **FastAPI** projects, configured for zero-config deployment as a **Render Static Site**.

## Key Features

- **Data Engineering & AI Command Aesthetic**: High-contrast dark slate theme (with light mode toggle persisted in `localStorage`), readable typography (`16px` mobile / `18px` desktop body text, responsive section headings), and crisp hairline/glass panels.
- **Interactive Engineering Showcase**: Featured project cards with horizontally scrollable category filters, distinct architecture previews, impact metrics, mobile-friendly action buttons, and full architecture/impact case studies.
- **Interactive Motion & Scroll Storytelling**:
  - **Animated Data Stream Canvas** (`DataStreamCanvas.jsx`): Lightweight 60fps HTML5 `<canvas>` + GPU-composited ambient glow fields with flowing telemetry packets and pointer/scroll parallax (automatically pauses when tab is hidden and respects `prefers-reduced-motion: reduce`).
  - **Scroll Telemetry Bar** (`ScrollTelemetryBar.jsx`): Sticky chapter readout (`01 // SIGNAL & IDENTITY` → `05 // CONNECT`) with a GPU `scaleX` progress bar.
  - **Live Pipeline Simulator** (`HeroSection.jsx`): Interactive **Live Stream Mode** pulsing data packets across `NODE_01 Ingest` → `NODE_02 Validate` → `NODE_03 Warehouse` → `NODE_04 Serve & AI` with live telemetry counters.
- **Interactive Guide Character & Glowing Cursor**:
  - **Navi Guide Bot** (`PortfolioGuide.jsx`): Animated SVG pipeline-bot with scroll-synced contextual tips, clickable quick-jump chips (**See LinkedIn**, **Live Dashboard**, **Projects**, **Email Direct**), and collapse/expand toggle.
  - **Glowing Custom Cursor** (`GlowingCursor.jsx`): Smooth reticle + glowing trailing aura enabled exclusively on desktop fine-pointer devices (`@media (pointer: fine) and (hover: hover)`) when reduced motion is not requested.
- **LinkedIn Priority & Direct Email Redirects**:
  - Prominent **Connect on LinkedIn ↗** primary CTAs in the header, hero, and footer spotlight card.
  - Direct `mailto:` redirection (`mailto:deekeshmeena2@gmail.com?subject=...`) on all email links alongside a separate one-click Copy button.
- **Multi-Device & iOS Safe-Area Support**: Uses `viewport-fit=cover`, `env(safe-area-inset-*)` utilities, `min-h-dvh` / `90dvh`, `overflow-x: clip`, and `>= 44px` touch targets.
- **Frontend Security Hardening**:
  - Strict URL protocol validation (`getSafeUrl` allowing only `https:`, `mailto:`, and `tel:`) and `rel="noopener noreferrer"` + `referrerPolicy="no-referrer"` on all external links.
  - Production `<meta http-equiv="Content-Security-Policy">` injected at build time via `vite.config.js`.

## Tech Stack & Architecture

- **Frontend**: React 18, Vite 6, Tailwind CSS 3, Lucide React
- **Fonts**: `Inter` & `JetBrains Mono` (Google Fonts)

```text
├── public/
│   ├── _redirects                 # Render Static Site SPA rewrite rule
│   ├── favicon.svg                # Custom SVG monogram icon
│   └── profile.png                # Profile portrait (from gh.jpg.png)
├── src/
│   ├── components/
│   │   ├── ContactFooter.jsx      # LinkedIn spotlight card + direct contact
│   │   ├── CredentialsSection.jsx # Certifications, awards & education
│   │   ├── DataStreamCanvas.jsx   # 60fps canvas data streams & ambient glows
│   │   ├── ExperienceSection.jsx  # Internship timeline
│   │   ├── GlowingCursor.jsx      # Desktop fine-pointer custom cursor
│   │   ├── HeroSection.jsx        # Portrait, LinkedIn CTA & Live Pipeline UI
│   │   ├── Navbar.jsx             # Sticky header + LinkedIn badge + theme toggle
│   │   ├── PortfolioGuide.jsx     # Interactive Navi SVG guide bot
│   │   ├── ProjectModal.jsx       # Accessible project architecture modal
│   │   ├── ProjectsSection.jsx    # Category-filtered project showcase
│   │   ├── ProjectShowcaseCard.jsx # Responsive architecture-preview project cards
│   │   ├── RevealOnScroll.jsx     # IntersectionObserver scroll reveals
│   │   ├── ScrollTelemetryBar.jsx # Scroll chapter indicator & progress bar
│   │   └── SkillsSection.jsx      # Categorized technical skills matrix
│   ├── data/
│   │   ├── links.js               # Centralized URLs, safe validation & external attrs
│   │   └── portfolioData.js       # Profile, skills, projects, experience & education
│   ├── hooks/
│   │   └── usePrefersReducedMotion.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Updating Links

All external profile, project, and certification URLs are centralized in `src/data/links.js`. Any item currently set to `"#"` automatically stays hidden in the UI until you replace it with a real `https://` URL.

## Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Create a production build and preview locally:**
   ```bash
   npm run build
   npm run preview
   ```

## Deploy to Render (Static Site)

1. Push this repository to **GitHub** (e.g., `https://github.com/deekesh1008/portfolio`).
2. Log in to [Render](https://render.com/) and click **New + → Static Site**.
3. Connect your repository and configure the build settings:
   - **Name:** `deekesh-meena-portfolio` (or any preferred name)
   - **Branch:** `main`
   - **Build Command:** `npm install && npm run build`
   - **Publish Directory:** `dist`
4. Click **Create Static Site**.

### SPA Routing on Render

`public/_redirects` is included and copied into `dist/_redirects` during `npm run build`:

```text
/*    /index.html   200
```

### Recommended Render Security Headers

Production builds inject a strict `<meta http-equiv="Content-Security-Policy">` via `vite.config.js` into `dist/index.html`. For complete defense-in-depth on Render Static Sites, configure these **Headers** in your Render Dashboard (**Settings → Headers**, Path `/*`):

| Header | Value |
| --- | --- |
| `X-Frame-Options` | `DENY` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';` |
