# BuildSheet — Car Build Showcase Platform

## Overview
A pinkslips-inspired car build showcase platform where users create shareable build profile pages documenting their car's mods, specs, photos, and milestones. Dark + gaming hybrid aesthetic with clean social-profile layouts.

## Tech
- Plain HTML/CSS/JS — no frameworks, no build tools
- SPA with hash-based routing (works with `file://`)
- localStorage with async data layer abstraction (designed for Firebase migration)
- Global namespace pattern: `window.BuildSheet.{Data, Components, Views, Animations}`

## Running
Open `index.html` in a browser. No server needed.

## Pages/Views
- **Landing** — Hero + featured builds showcase
- **Explore** — Browse/discover grid of all builds with filtering
- **Build Page** — Single scrollable page per car: hero photo, specs, stat bars, mods list, milestones timeline, photo gallery
- **User Profile** — User's garage showing all their builds, bio, social links
- **Editor** — Modal form for creating/editing builds

## Design System
- **Aesthetic**: Dark gaming hybrid — dark backgrounds with clean, modern social-profile layouts
- **Fonts**: Loaded via Google Fonts (specific choices TBD during implementation)
- **Colors**: Dark theme with vibrant accents — defined in `css/variables.css`
- **CSS variables** control all colors, fonts, timing, and effects

## Data Layer
- `js/data.js` — Async abstraction over localStorage (the only file that changes for Firebase)
- All methods return Promises for painless migration
- `js/mock-data.js` — Sample builds and user profiles for development

## File Structure
```
buildsheet/
├── index.html
├── CLAUDE.md
├── css/
│   ├── variables.css      # Design tokens
│   ├── reset.css           # Minimal reset
│   ├── layout.css          # Grid, nav, utilities
│   ├── components.css      # Cards, stat bars, buttons
│   ├── animations.css      # Keyframes
│   └── views/              # Per-view styles
├── js/
│   ├── app.js              # Router + lifecycle
│   ├── data.js             # Data abstraction layer
│   ├── mock-data.js        # Seed data
│   ├── components.js       # Reusable DOM builders
│   └── views/              # Per-view logic
└── assets/
    └── img/
```
