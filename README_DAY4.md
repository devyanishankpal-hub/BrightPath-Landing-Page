# BrightPath — Day 4 Tasks

## Task 1: State Persistence with Local Storage
- Saves course bookmarks.
- Optionally remembers course search filters.
- Saves and restores the learner name on the same device/browser.
- Includes basic empty-input validation and status feedback.

## Task 2: Web Accessibility Audit
- Accessible navigation labels and expanded state.
- ARIA tab roles and selected states.
- Keyboard navigation using ArrowLeft, ArrowRight, Home, and End.
- Visible keyboard focus indicators, readable contrast choices, and reduced-motion support.
- Automated checks for key persistence and accessibility features.

## Update instructions
Replace `src/main.js` and `src/style.css` with these versions.
Replace `tests/responsive.test.js` with the updated test file.
Add `README_DAY4.md` to the repository root.
Do not replace root `index.html`, `index-day3.html`, `package.json`, or `vite.config.js`.

## Verify locally
Run `npm install`, `npm test`, and `npm run build`.
Run Lighthouse in Chrome DevTools on the deployed page for a full accessibility audit. Automated tests do not replace manual accessibility review.
