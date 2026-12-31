# Put the site online

## The demo

https://anirudhrajesh24-hub.github.io/pantry-checkin/ is published by GitHub. After every
push to `main`, the checks run, and if they pass the site is published again. There is
nothing to do by hand.

If you copy this project to your own GitHub account, open **Settings, Pages** in your copy
and set **Source** to **GitHub Actions**.

## A real pantry needs its own web address

**Do not enter real families in the demo.** Every website that starts with
`anirudhrajesh24-hub.github.io` shares one storage area in the browser, so another project
at that address could read or clear what the pantry saved. With its own address, only this
site can reach the pantry's data.

Any host that serves plain files works, because there is no server and no database. These
steps are for Cloudflare Pages, which gives each site an address like
`your-pantry.pages.dev`. We wrote them from Cloudflare's instructions and have not tried
them ourselves. Check its current prices and limits before you rely on it.

1. Sign in to GitHub and press **Fork** on this project to get your own copy.
2. Make an account at https://dash.cloudflare.com and start a new **Pages** project.
3. Choose to connect a Git repository, and pick your copy.
4. Fill in the build settings:

   | Setting                | Value           |
   | ---------------------- | --------------- |
   | Build command          | `npm run build` |
   | Build output directory | `dist`          |

   Leave `BASE_PATH` unset. Only GitHub Pages needs it.

5. Choose a name. It becomes the web address, so pick one you will keep. **Moving to
   another address later starts empty**, and you would have to bring back a saved copy.
6. Open the new address, press **Try the practice pantry**, and check in family 1001.

## Before the first real family

- Give the device its own passcode. The PIN in this site is not encryption.
- On an iPad, add the site to the Home Screen first, and always open it from there.
- Do not use a private window. It forgets everything when it closes.
- Set up the pantry, then print the recovery code and keep it away from the device.
- Save a copy every week, and keep it somewhere other than the device.

## Getting a new version

A new version downloads quietly and waits. It starts the next time the site is opened, or
when a coordinator presses **Update now** in Settings. Save a copy first.
