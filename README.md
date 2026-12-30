# Oxtana Technologies Website

Static marketing and product site for **Oxtana Technologies** (`https://www.oxtanatech.com`), built with Vite, React, TypeScript, and Tailwind CSS v4. Deployed via Netlify from `main`.

## Pages

- `/` — Main company website (`index.html`, `src/App.tsx`)
- `/access-check/` — Product page for the **Oxtana Access Check** Chrome extension (`access-check/index.html`, `src/pages/AccessCheckPage.tsx`)
- `/access-check/privacy/` — Privacy policy for Oxtana Access Check (`public/access-check/privacy/index.html`)

To add more software products, append entries to `src/data/products.ts` and add a matching HTML entry point in `vite.config.ts` if the product needs its own dedicated page.

## Local Development

**Prerequisites:** Node.js 20+

```bash
npm ci
npm run dev
```

## Build & Typecheck

```bash
npm run lint   # tsc --noEmit
npm run build  # outputs static site to dist/
npm run preview
```
