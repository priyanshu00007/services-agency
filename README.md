# Spark Studio — Creative Agency Website

A single-page creative agency site built with React + Vite + Tailwind CSS v3 + GSAP.

## Stack

- **Vite** — dev server & build
- **React 19** — UI
- **Tailwind CSS v3** — styling
- **GSAP v6** — animations (loading screen, scroll-triggered)
- **React Router (custom context provider)** — section scroll navigation

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Pages

Single-page layout — all content lives in `src/components/views/HomeView.jsx`:

| Nav Link   | Section Component |
|------------|------------------|
| Hero       | `Hero`           |
| Manifesto  | `Manifesto`      |
| Services   | `Services`       |
| Work       | `Showcase`       |
| Process    | `Process`        |
| Lab        | `AILab`          |
| Studio     | `TeamGrid`       |
| Insights   | `BlogGrid`       |
| Careers    | `CareerList`     |
| Contact    | `Contact`        |

## Palette

- `#E3FF00` — acid green
- `#050505` — deep black
- `#F0F0F0` — smoke white
- `#1A1A1A` — charcoal

Font: **Clash Display** (loaded via `@fontsource/clash-display`)
