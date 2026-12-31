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

## Setup, PIN and saved copies

- **The PIN is saved scrambled** (PBKDF2, 310,000 rounds), never as it is, and never in a
  saved copy. After 5 wrong tries the wait is 30 seconds, then doubles up to 5 minutes.
- **A new PIN always comes with a new recovery code**, so an old printout stops working.
- **Rows with a problem are left out of an import, and the rest can still come in.** One
  bad row should not hold up 400 good ones.
- **A list with only a household total counts everyone as adults**, and says so next to
  each family. Guessing ages would make reports look more exact than they are.
- **Undoing an import keeps families that have already visited**, so reports don't change.
- **A copy's password is shown while it is typed.** A typing mistake nobody saw would lock
  the pantry out of its own backup.
- **Practice copies are refused in a real pantry**, and the other way around.
- **Days and hours are printed on family cards.** That is their only job in version 1.

## Working offline

- **vite-plugin-pwa** saves the site itself on the device, so it opens without internet.
- **npm audit shows 4 moderate warnings** from it, checked December 31, 2026. They come from
  workbox-build and glob, which only run on our computer while building, and are not part
  of the published site. No fixed version was out yet. `npm audit fix --force` would put in
  an older workbox-build that this plugin does not accept, so we did not run it.
- **A new version waits.** It starts the next time the site is opened, or when a
  coordinator presses "Update now" in Settings.

## Checking the site

- **@axe-core/playwright** runs the accessibility checks. It is only used in tests. It
  also holds every screen to 7 to 1 contrast, not only the usual 4.5 to 1.
- **Anything that can't be saved takes over the screen.** A quiet failure would let a
  volunteer think a visit was counted.

## The second look

Some of this changed again. See the third look below.

The first version was black lines on white. It was clear, but plain, so we changed it before
showing it to volunteers.

- **The check-in screen is a drawing of the family's card.** The number fills in on it, then
  the name, then a stamp. The card on the screen matches the one in the volunteer's hand.
- **A small figure for each person** makes the household size quick to compare with who is
  there. The words still give the count, and the figures stop at 9.
- **Green now only means "check in" on the family screen.** "Go back", on the "already came"
  warning, used to be the same green in the same place, which was easy to mistake.
- **A Home page.** Help and Coordinator moved there, so check-in has one button at the top.
  The site still opens on check-in, and a check-in is still 5 taps.
- **The food is drawn in code,** not photos, so it stays sharp and adds little to download.
- The sizes and the 7 to 1 contrast did not change, and the same checks still test them.
  Printouts stay black on white, apart from the green chart bars.

## Spanish

- **Every word is in one file for each language**, and the site won't build if one is
  missing.
- **The Spanish is marked as a draft on every screen** until a fluent speaker has checked
  it. To take the mark away, empty the line called `draft` in `src/words/es.ts`.
- **The language belongs to the device**, not to the pantry, so a saved copy doesn't change
  it. Family names, notes and the pictures in Help are not translated.

## Extra tools

- **All of them are off** until a coordinator turns them on. A pantry that never does will
  not see a new button anywhere.
- **What volunteers use is on Home, and what coordinators use is behind the PIN**, under an
  "Extras" tab that is only there while a tool needs it.
- **Volunteers sign in without a PIN**, like on a paper sheet. Someone who forgets to sign
  out gets no hours until a coordinator says when they left, because a guess would be wrong.
- **Check-in time starts at the first digit** and ends at Check in. Families found by name
  or camera are left out, and so is anything over 5 minutes.
- **Undoing a check-in puts one person back in line**, because the wrong family was checked
  in and the right one is still waiting.
- **Inventory never keeps a total.** It adds up everything that came in and went out, so the
  number can always be explained.
- **@zxing/library** reads barcodes from the camera. Chrome on some devices can do that
  by itself, but Safari can't. We load only the part for our kind of barcode, and only when
  the camera is opened.
- **Saved copies hold all of this too.** Copies from before the extra tools still open.

## The third look

The second look was cheerful but busy: two dark bars at the top, an outline and a thick edge
on every button, and a second typeface. We read design guidance before changing it.

| What we read                                                                                                                                                                                                         | What we did                                                                                             |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Apple: [use color sparingly](https://developer.apple.com/design/human-interface-guidelines/color), and save it for the main action                                                                                   | Green is for the main action and for "done". The bars at the top are pale                               |
| Apple: [use as few typefaces as possible](https://developer.apple.com/design/human-interface-guidelines/typography)                                                                                                  | One typeface, Atkinson Hyperlegible Next. Sansita is gone                                               |
| Apple: [group things with space and shapes](https://developer.apple.com/design/human-interface-guidelines/layout)                                                                                                    | White cards on a quiet background, and faint lines in lists                                             |
| Nielsen Norman Group: [about 3 sizes, with the biggest for what matters most](https://www.nngroup.com/articles/principles-visual-design/)                                                                            | The number pad, a family's name and the totals of a report are the big things                           |
| Google: [people judge a page in under 50 milliseconds, and prefer simple and familiar ones](https://research.google/blog/users-love-simple-and-familiar-designs-why-websites-need-to-make-a-great-first-impression/) | A number pad like a phone's, and a check mark like the one after paying with a card                     |
| Nielsen Norman Group: [older adults need larger controls that forgive shaky hands](https://www.nngroup.com/articles/usability-for-senior-citizens/)                                                                  | Buttons stay at least 64 px tall and keys 88 px. Buttons kept an edge, so nobody takes them for a label |

We read Apple's three pages directly. The other three we know from search summaries.

- **The number pad never moves.** A message used to push it down on an upright tablet.
- **Print is at the top of a report.** It was below everything else.
- **The first page plays one check-in on a drawn tablet,** once, in under 5 seconds. Someone
  who turned motion off sees a still picture.
- **We have not measured whether this look is easier.** The volunteer test will show that.

## Shadows and Safari

The third look first had soft shadows around the number keys. In Safari's test engine, on our
test computer, the check-in screen then went from about 61 drawings a second to about 26. With a
crisp edge it is back to 61. We have not measured this on a real iPad.

The same engine froze about a third of the videos our camera test made up, with none of the
site's code involved. In that engine, the test now gives the scanner the picture without a
video. The test in Chromium still uses the video.
