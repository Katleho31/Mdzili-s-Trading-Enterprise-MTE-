# Mdzili's Trading Enterprise (MTE) — Website

> Industrial Engineering Excellence — Mechanical, Electrical & Plant Maintenance Solutions

A modern, single-page Next.js website for Mdzili's Trading Enterprise (MTE), a 100%
black-owned BBBEE Level 1 company delivering industrial engineering excellence across
South Africa.

---

## Tech Stack

| Layer        | Tech                                              |
| ------------ | ------------------------------------------------- |
| Framework    | Next.js 16 (App Router)                           |
| Language     | TypeScript                                        |
| Styling      | Tailwind CSS 4 (`@import "tailwindcss"`)          |
| Animations   | Framer Motion 12                                  |
| Icons        | lucide-react                                      |
| Fonts        | Montserrat, Poppins, Inter, DM Sans (Google Fonts)|
| Runtime      | React 19                                          |

---

## Brand Identity

| Token           | Value     | Usage                                   |
| --------------- | --------- | --------------------------------------- |
| Deep Indigo     | `#2E317C` | Primary brand, headings, primary CTAs   |
| Royal Blue      | `#4A90E2` | Secondary accent, gradients, highlights |
| Orange          | `#F5A623` | Energetic accent, CTAs, badges          |
| White           | `#FFFFFF` | Backgrounds, dark-section text          |
| Gray            | `#EAEAEA` | Subtle backgrounds, borders             |
| Charcoal        | `#1F1F1F` | Body text                               |
| Dark            | `#141425` | Dark sections                           |
| Deeper          | `#0A0A18` | Deepest dark sections, hero             |

---

## Project Structure

```
mdzili-trading-website/
├── public/                     # Static assets
│   ├── mte-logo.png            # Primary logo (transparent)
│   ├── mte-logo-white.png      # White variant for dark backgrounds
│   ├── logo.svg                # Vector logo
│   ├── favicon.png             # Browser favicon
│   ├── hero-bg.jpg             # Hero background
│   ├── about-team.jpg          # About section image
│   ├── youth-dev.jpg           # Youth development section
│   ├── industry-mining.jpg
│   ├── industry-manufacturing.jpg
│   ├── industry-energy.jpg
│   ├── project-civil.jpg
│   ├── project-electrical.jpg
│   ├── project-gears.jpg
│   ├── project-generator.jpg
│   ├── project-pipes.jpg
│   ├── project-water.jpg
│   └── robots.txt              # SEO crawler rules
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout, fonts, metadata
│   │   ├── page.tsx            # Main page (single-page app with 8 sections)
│   │   ├── globals.css         # Tailwind + brand tokens + animations
│   │   └── api/
│   │       └── route.ts        # Sample API route
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── eslint.config.mjs
├── next-env.d.ts
├── .gitignore
└── package.json
```

---

## Website Sections (Single-Page App)

The site is a single-page application with 8 navigable sections:

1. **Home** — Hero with parallax, stats, core services, why-choose, empowerment
2. **About** — Company story, vision, mission, values, leadership, certifications
3. **Services** — Detailed service offerings with accordion deep-dive
4. **Industries** — Mining, Manufacturing, Energy, Logistics, Infrastructure
5. **Projects** — Portfolio gallery with category filtering
6. **Youth** — Skills development, learnerships, internship programs
7. **Careers** — Open positions, application form, culture
8. **Contact** — Multi-field quote request form, WhatsApp integration, map

---

## Getting Started

### Prerequisites

- Node.js 18.18+ (or 20+ recommended)
- npm, yarn, pnpm, or bun

### Installation

```bash
# 1. Extract / move into the project folder
cd mdzili-trading-website

# 2. Install dependencies
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Lint

```bash
npm run lint
```

---

## Customization

### Brand Colors

Edit `src/app/globals.css` → `@theme inline` block to change brand tokens:

```css
--color-mte-indigo: #2E317C;
--color-mte-blue: #4A90E2;
--color-mte-orange: #F5A623;
```

### Company Information

Edit the `COMPANY_INFO` constant at the top of `src/app/page.tsx`:

```ts
const COMPANY_INFO = {
  name: "Mdzili's Trading Enterprise",
  shortName: 'MTE',
  motto: 'We bring quality to you',
  address: '48E Jupiter Street, Naledi, Vaalpark, Sasolburg, 1947',
  phone: '(016) 971 1616',
  email: 'admin@mdzilitrading.co.za',
  hours: 'Mon-Fri 7:30AM-4:00PM',
}
```

### Logo

Replace files in `/public/`:
- `mte-logo.png` — primary logo (transparent PNG, dark text version)
- `mte-logo-white.png` — white version for dark backgrounds
- `favicon.png` — 32×32 browser favicon
- `logo.svg` — vector source

### SEO Metadata

Edit `src/app/layout.tsx` → `metadata` export to update title, description,
keywords, OpenGraph, and Twitter card metadata.

---

## Deployment

### Vercel (Recommended)

1. Push the project to a Git repository (GitHub, GitLab, or Bitbucket)
2. Import the repository at [vercel.com/new](https://vercel.com/new)
3. Vercel will auto-detect Next.js — no extra config needed
4. Click **Deploy**

### Other Platforms

The site is a standard Next.js 16 app and can be deployed to any platform
that supports Node.js:

- **Netlify** — Use the Next.js runtime
- **AWS Amplify** — Add as a Next.js app
- **Self-hosted** — Run `npm run build && npm run start` behind a reverse proxy

---

## Features

- Responsive mobile-first design with off-canvas mobile navigation
- Scroll-triggered animations via Framer Motion
- Animated counters for stats
- Page-transition effects between sections
- WhatsApp integration on contact section
- Multi-field dynamic quote request form
- Project portfolio with category filtering
- Services accordion with deep-dive content
- Testimonials carousel
- FAQ accordion
- Careers application form with file upload UI
- SEO-optimized metadata and semantic HTML
- Custom scrollbar styling
- Glassmorphism cards and gradient borders
- Industrial-themed imagery

---

## Contact

**Mdzili's Trading Enterprise (MTE)**

- Address: 48E Jupiter Street, Naledi, Vaalpark, Sasolburg, 1947
- Phone: (016) 971 1616
- Email: admin@mdzilitrading.co.za
- Hours: Mon–Fri 7:30AM–4:00PM
- BBBEE Level 1 Certified · 100% Black-Owned

---

© 2026 Mdzili's Trading Enterprise. All rights reserved.
