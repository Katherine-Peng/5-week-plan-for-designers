# Take the Seat

A 5-week, ~3-hour-a-week program that takes designers from AI-curious to AI-credible. Ends with one real demo on a real date.

This repo is the single-page marketing + program site.

## Stack

- Vite + React + TypeScript
- Tailwind CSS for styling
- Radix Accordion for week/FAQ expansion
- Framer Motion for hero entrance animation
- LocalStorage for all progress / commitment state (no backend, no accounts, no analytics)

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the built site
```

## Editing content

Three files hold every word on the site:

- `src/content/course.ts` — name, tagline, Stripe Payment Link URLs, author info
- `src/content/weeks.ts` — the five weeks (objective, reads, build, recall, demo, lite path)
- `src/content/faq.ts` — the FAQ Q&As

Design tokens live in `src/index.css` (CSS custom properties) and `tailwind.config.ts`.

## Payments

Coffee buttons in the footer link out to Stripe Payment Links. Create them in your Stripe dashboard (one fixed-price £2.99, one customer-chooses-price) and paste the URLs into `src/content/course.ts`.

## Deploy

Any static host. The whole site is a single bundle in `dist/` after `npm run build` — drop it on Vercel, Netlify, Cloudflare Pages, or GitHub Pages.
