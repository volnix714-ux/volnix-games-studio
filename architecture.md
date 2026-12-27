# VOLNIX — Architecture & Design

## Architecture
- Static React + Vite + Tailwind v4 site (web-db-user template, server/database off).
- Single-page site at `/` with anchor sections: Hero, Games, About, Services, Contact, Footer.
- Bilingual system: `client/src/i18n/translations.ts` holds EN/AR strings; `LanguageContext` sets `document.documentElement.lang` and `dir` (rtl for Arabic) and persists choice in localStorage.
- Fonts: Orbitron (display, Latin) + Inter (body Latin) + Cairo (Arabic body) + Rubik (Arabic display headings). Loaded via Google Fonts in `client/index.html`.
- Images: AI-generated hero + 3 game covers served from Managed Storage URLs.
- Publish: static build (`pnpm build:static`, output `dist/public`).
- GitHub: mirror the project to `twoshots1771-debug/yaseen-games-studio` via `gh repo create` + push.

## Design
- **Design Movement**: Neon-noir AAA game key-art aesthetic — dark cinematic surfaces with electric violet/cyan glow.
- **Core Principles**: Dark first, glow over flatness, big display type, motion that feels like a game UI.
- **Color Philosophy**: Deep near-black violet `#0a0812` base; signature electric violet `#8b5cf6→#d946ef` gradient with cyan `#22d3ee` accents. Violet = creativity/imagination; cyan = tech/energy.
- **Layout Paradigm**: Full-bleed hero with overlaid headline, asymmetric game cards with hover tilt/lift, angled section dividers, sticky glass navbar.
- **Signature Elements**: Glowing gradient text, neon border cards, grid/noise background texture, animated gradient orbs.
- **Interaction Philosophy**: Hovering a game card lifts it with a violet glow; buttons have gradient shine; scroll reveals via framer-motion.
- **Animation**: framer-motion fade/slide reveals on scroll, subtle floating orbs, smooth language/direction transitions.
- **Typography System**: Orbitron for English display, Rubik bold for Arabic display, Inter/Cairo for body.
- **Brand Essence**: "Where imagination becomes play." — bold, imaginative, player-first.
- **Brand Voice**: Confident, exciting, welcoming. EN: "We craft worlds you'll never want to leave." AR: "نصنع عوالم لن تريد مغادرتها أبدًا."
- **Wordmark & Logo**: "YASEEN GAMES" in Orbitron with gradient "GAMES", preceded by a Gamepad2 icon in a glowing gradient tile.
- **Signature Brand Color**: Electric violet `#8B5CF6`.
