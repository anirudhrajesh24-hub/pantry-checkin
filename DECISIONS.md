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

## The check-in screen

- **The number pad sits beside the number on wide, short screens.** Stacked, it would not
  fit a tablet on its side or a laptop without scrolling. An upright tablet stacks them.
- **The number pad stays on screen under "Checked in"**, so the next digit can be tapped
  right away.
- **Undo is hidden while a new family is on screen.** Next to "Not this family" it was not
  clear which family it would undo. It is back as soon as that family is done.
- **After an undo, we don't offer to undo the visit before it.** A double tap would undo two
  families.
- **Check in can't be pressed for 0.3 seconds after a family appears.** That stops a shaky
  double tap on the 4th digit, and the Enter that a scanner sends.
- **Digits typed while a family is on screen are ignored**, so scanning the next card early
  never checks anybody in.
- **"Check in anyway" also works for a family marked "Not coming anymore".** They are
  standing at the table. The visit is saved and marked, and the family stays marked.

## Family numbers

- **0000 is never given out**, because it looks like a mistake. After 9999 is used, the
  lowest unused number from 0001 is next.

## The practice pantry

- **It is filled again when a new week or month starts**, so "this week" and "this month"
  are never empty. What someone did earlier in the same week stays.

## Helper packages for tests

- **fake-indexeddb** lets the saving code be tested in a second, without a browser.

## Families and cards

- **Going back to check-in always locks the coordinator screens.** One rule is easier to
  remember than a "still unlocked" state, and a volunteer can be handed the tablet anytime.
- **Cards match common business card paper:** letter size, 2 across, 5 down.
- **The "may already be here" check looks at the name and the phone**, and never blocks
  saving. Two families can share both.

## Reports

- **"This week" and "This month" stop at today**, so a report doesn't show zeros for days
  that have not happened.
- **Past 62 days the chart shows months**, because day bars get too thin to read.
- **CSV files write family numbers as ="0042".** It is the only way a CSV opened in Excel
  keeps the zeros. Other typed text gets a mark in front if it could run as a formula.
