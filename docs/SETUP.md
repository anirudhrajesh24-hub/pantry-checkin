# Set up the project

These steps take you from nothing to a running copy in VS Code.

## 1. Install three things

1. [Node.js](https://nodejs.org/). Get the LTS version. It should match the number in
   `.nvmrc`.
2. [Git](https://git-scm.com/).
3. [VS Code](https://code.visualstudio.com/).

## 2. Open the project

```bash
git clone https://github.com/anirudhrajesh24-hub/pantry-checkin.git
```

In VS Code, choose **File, Open Folder** and pick the `pantry-checkin` folder. When it
offers to install the recommended extensions, say yes.

## 3. Install what the project needs

Open **Terminal, New Terminal** in VS Code.

```bash
npm ci
```

```bash
npx playwright install chromium webkit
```

The second command downloads the two test browsers. You only need it once.

## 4. Run it

Choose **Terminal, Run Task, dev**, then open http://localhost:5173.

To stop the code at a line and look around, click to the left of the line number, then
press **F5**. Chrome opens and stops there.

## 5. Check it

| Task in VS Code | Command         | What it does                                                |
| --------------- | --------------- | ----------------------------------------------------------- |
| check           | `npm run check` | Looks for mistakes, runs the rule tests and builds it       |
| test            | `npm run test`  | Runs only the rule tests. It takes a few seconds            |
| e2e             | `npm run e2e`   | Opens real browsers and uses the site the way a person does |

Run **check** before every commit.

## 6. Take the help pictures again

If a screen changes how it looks, the pictures on the help pages and in the README need to
change too. With the site running, type this in a second terminal:

```bash
node scripts/pictures.ts
```

It uses the practice pantry, so no real family is ever in a picture.
