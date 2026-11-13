# Portfolio — Amarnath P S

A modern, editorial portfolio built with **Next.js 16 (App Router)**, **React 19**,
**Tailwind CSS v4** and **GSAP**.

The terminal-style portfolio has been replaced with a bold lime-and-charcoal
editorial design driven by the **Artavion** typeface family.

---

## Design system

| Token | Value | Role |
| --- | --- | --- |
| `--color-paper` | `#bffe03` | Primary — the full-bleed lime canvas |
| `--color-ink` | `#3f3f3f` | Secondary — charcoal type, rules and inverted panels |
| `--color-paper-soft` | `#a8e500` | Tinted bands and hover surfaces |
| `--color-surface` | `#ffffff` | Cards and form panels |
| `--color-accent-deep` | `#4f6b00` | Accessible accent for small text on lime |
| `--color-dark` | `#1b1b18` | Inverted sections |

Everything else (borders, muted text, subtle tints) is derived from those two
brand colours so the page never drifts off-palette.

## Typography

**Artavion** (geometric sans by Martin Katibi / Valentino Vergan) is the only
typeface in the system, in two cuts:

- **Artavion** — display, headings and body copy (`app/fonts/Artavion-*.otf`)
- **Artavion Mono** — labels, metadata and technical accents
  (`app/fonts/ArtavionMono-*.otf`)

Both are served locally through `next/font/local`, so there are no third-party
requests and no layout shift.

## Sections

1. **Hero** — animated word reveal, rotating roles, magnetic CTA, social rail
2. **Ticker** — scroll-scrubbed marquee of the stack
3. **About** — narrative copy, principles, animated stat rail
4. **Statement** — scroll-scrubbed manifesto lines
5. **Right now** — what is currently in progress
6. **Capabilities** — skill groups by discipline
7. **Selected work** — pinned horizontal project gallery (native scroll on mobile)
8. **Journey** — experience timeline, education, achievements
9. **Open source** — live GitHub contribution graph
10. **Contact** — direct lines, WhatsApp message form, call to action

## Motion

- **Preloader** with a counter and progress bar that hands off to the hero intro
- **GSAP + ScrollTrigger** for reveals, parallax, pinned galleries and counters
- **Lenis** for smooth scrolling, with anchor offsets tuned for the sticky header
- **Custom cursor** that scales over interactive elements
- Every animation respects `prefers-reduced-motion`, and no content depends on
  JavaScript to become visible

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # eslint
```

### Environment variables

| Variable | Purpose |
| --- | --- |
| `GITHUB_TOKEN` | Optional. A GitHub token with `read:user` scope raises the API rate limit for the contribution graph. Without it the section falls back to a graceful message. |
| `GITHUB_API` | Optional. Override the GraphQL endpoint (defaults to `https://api.github.com/graphql`). |

## Content

All copy and structured content lives in `data/`:

- `data/profile.ts` — name, roles, contact details, socials, headline stats
- `data/projects.ts` — selected work
- `data/experience.ts` — roles and education
- `data/skills.ts` — skill groups and the ticker list
- `data/about.ts` — narrative copy and working principles

Update the resume at `public/amarnath.pdf` and the link in `data/profile.ts`
follows automatically.

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- GSAP 3 + ScrollTrigger
- Lenis
- TypeScript, ESLint
