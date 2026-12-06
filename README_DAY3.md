# BrightPath — Day 3 Task Files

This add-on demonstrates:
- Vite development and production build configuration
- Relative asset base, source maps, minification, and a named HTML entry point
- A responsive mobile-first layout with mobile, tablet, and desktop breakpoints
- A touch-friendly mobile navigation menu with accessible expanded state
- Automated checks using Vitest

## Important: safe upload to the existing repository

These files are designed to be added to the existing `BrightPath-Landing-Page` repository **without replacing** its current `README.md`, `index.html`, `style.css`, or `script.js`.

Upload the new files and folders while preserving their paths:
- `package.json`
- `vite.config.js`
- `index-day3.html`
- `README_DAY3.md`
- `src/main.js`
- `src/style.css`
- `tests/responsive.test.js`

## Run locally

Install Node.js, then run:

```bash
npm install
npm test
npm run build
npm run dev
```

The Vite demo uses `index-day3.html` as its entry point, so the original Day 1 `index.html` remains untouched.

## Task coverage

### Task 1 — Vite Configuration Environments
Vite configuration, development/build scripts, build optimization, asset handling, and automated test setup.

### Task 2 — Mobile Breakpoint Layouts
Mobile-first responsive styling, tablet and mobile breakpoints, flexible grids, touch-sized navigation, and automated responsive configuration checks.
