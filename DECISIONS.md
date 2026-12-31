# Decisions

Why the project is the way it is. Newest at the bottom.

## The stack

- **No server.** The site runs in the browser and saves on the pantry's own device with
  IndexedDB. It costs nothing to run, family data stays with the pantry, and it keeps
  working when the internet drops.
- **Vite, React and TypeScript (strict).** Common tools, so another student could take over.
- **Vitest and Playwright.** Vitest tests the rules. Playwright uses the site like a person.
- **Oxlint, not ESLint.** typescript-eslint did not support TypeScript 7 when we started.
- **Plain CSS.** The site is small enough not to need a styling library.
- **Node.js 26.** The long-term support version when we started.

## How we publish

- **Every push to main is checked, then published.** If a check fails, the live site stays
  as it was.
- **GitHub opens the live site after publishing** and fails loudly if a file is missing.

## Defaults we picked instead of asking

- One check-in device per pantry in version 1.
- Only a coordinator can add families, unless a setting lets volunteers do it.
