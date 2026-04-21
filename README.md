# Venthus Website

Premium multi-page marketing website for Venthus, built with React + Vite + JavaScript.

## Stack

- React 19
- Vite 8
- react-router-dom
- framer-motion
- lucide-react

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Project Structure

- `src/data`: central content and business copy
- `src/components/layout`: app shell (`Header`, `Footer`, `SiteLayout`)
- `src/components/sections`: reusable home/CTA sections
- `src/pages`: route pages (`/`, `/about`, `/services`, `/portfolio`, `/contact`)
- `src/styles`: design tokens and global UI styles

## Content Update Flow

Update these files first when replacing placeholders with real business content:

1. `src/data/siteContent.js`
2. `src/data/services.js`
3. `src/data/portfolio.js`
4. `src/data/testimonials.js`
5. `src/data/contact.js`

## Pre-Launch Notes

- Launch checklist: `docs/launch-checklist.md`
- Handoff audit note: `docs/handoff-audit.md`
