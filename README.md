# Spark Studio — Creative Agency Website

A single-page creative agency portfolio with immersive animations, responsive design, and a modern tech stack. Features a GSAP-powered loading screen, horizontal scroll showcase, interactive service rows, and full mobile navigation.

## Features

- **GSAP Loading Animation** — Logo letter-stagger entrance with smooth transition into the fixed navbar
- **Horizontal Scroll Showcase** — Sticky horizontal panel scroll for featured work
- **Intersection Observer animations** — Reveal animations on Manifesto, Process, and Metrics sections
- **Service hover images** — Thumbnails appear on hover with grayscale-to-color transitions
- **Marquee tickers** — Infinite scrolling impact stats and testimonials
- **Mobile hamburger menu** — Full-screen overlay with staggered link entrance and body scroll-lock
- **Custom cursor** — Dot + ring cursor that expands on hoverable elements
- **Responsive** — Mobile-first layout across all sections
- **CSS noise overlay** — Subtle texture overlay for visual depth

## Tech Stack

| Tool | Purpose |
|------|---------|
| **Vite** | Dev server & build |
| **React 18** | UI framework |
| **Tailwind CSS v3** | Utility-first styling |
| **GSAP v3** | Loading screen & micro-animations |
| **React Context** | Toast notifications & scroll navigation |

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Acid Green | `#E3FF00` | Accent, CTAs, highlights |
| Deep Black | `#050505` | Backgrounds |
| Smoke White | `#F0F0F0` | Body text |
| Charcoal | `#1A1A1A` | Cards, alternate sections |

Font: [Clash Display](https://www.fontshare.com/fonts/clash-display) via Fontshare CDN

## Getting Started

```bash
npm install
npm run dev     # starts at http://localhost:3000
```

## Build

```bash
npm run build   # outputs to dist/
npm run preview # preview the build locally
```

## Project Structure

```
src/
├── App.jsx                          # Root: loading state, providers, layout
├── main.jsx                         # React entry point
├── index.css                        # Tailwind directives + custom utilities
├── context/
│   ├── RouterContext.jsx            # Scroll-to-section navigation
│   └── ToastContext.jsx             # Toast notification system
├── hooks/
│   ├── useParallax.js               # Scroll-based parallax offset
│   └── useIntersectionObserver.js   # Reveal-on-scroll detection
├── components/
│   ├── ui/                          # Shared UI
│   │   ├── CustomCursor.jsx         # Custom dot + ring cursor
│   │   ├── Nav.jsx                  # Fixed nav + hamburger menu
│   │   ├── Footer.jsx               # Site footer
│   │   ├── AnimatedCounter.jsx      # Count-up on scroll
│   │   └── LoadingScreen.jsx        # GSAP logo animation + navbar transition
│   ├── sections/                    # Page sections
│   │   ├── Hero.jsx                 # Hero with parallax background
│   │   ├── Manifesto.jsx            # Animated manifesto lines
│   │   ├── Services.jsx             # Service rows with hover images
│   │   ├── Showcase.jsx             # Horizontal scroll work panels
│   │   ├── ImpactMarquee.jsx        # Stats marquee
│   │   ├── Process.jsx              # Timeline process steps
│   │   ├── AILab.jsx                # AI capabilities cards
│   │   ├── Testimonials.jsx         # Client quotes marquee
│   │   ├── Metrics.jsx              # Counter metrics grid
│   │   ├── TeamGrid.jsx             # Team member cards
│   │   ├── BlogGrid.jsx             # Blog post grid
│   │   ├── CareerList.jsx           # Open roles with apply buttons
│   │   └── Contact.jsx              # Contact form with floating labels
│   └── views/
│       └── HomeView.jsx             # Single page — assembles all sections
```

## Page Sections

| Nav Link | Component | Section ID |
|----------|-----------|------------|
| — | `Hero` | — |
| — | `Manifesto` | — |
| Services | `Services` | `#services` |
| Work | `Showcase` | `#showcase` |
| — | `ImpactMarquee` | — |
| — | `Process` | — |
| Lab | `AILab` | `#lab` |
| — | `Testimonials` | — |
| — | `Metrics` | — |
| Studio | `TeamGrid` | `#studio` |
| Insights | `BlogGrid` | `#insights` |
| Careers | `CareerList` | `#careers` |
| Contact | `Contact` | `#contact` |

## Animations

- **Loading screen**: GSAP timeline — each letter of "CREATIVE OPS" drops in with back-out easing; then the entire logo animates via `getBoundingClientRect()` deltas to match the navbar position and scale
- **Manifesto**: Each line slides up from below on scroll with staggered delay via `useIntersectionObserver`
- **Process steps**: Slide in from left with opacity fade on scroll
- **Counters**: `AnimatedCounter` counts from 0 → target with easeOutExpo when scrolled into view
- **Showcase**: Horizontal translation based on vertical scroll position (`translateX` mapped to scroll progress)
- **Services**: Image appears with scale + opacity on row hover; text description slides up
- **Custom cursor**: Expands to 80px with border + backdrop-invert on hoverable elements

## Deployment

```bash
npm run build
# Deploy the dist/ folder to any static host
```

## Credits

Built with React, Vite, Tailwind CSS, and GSAP.
