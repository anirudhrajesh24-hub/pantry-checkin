# Pantry Check-In

A free website that helps small, volunteer-run food pantries check families in and count
visits.

**Try it:** https://anirudhrajesh24-hub.github.io/pantry-checkin/

![The check-in screen: a number pad, with the first two digits of a family's number typed](docs/check-in.png)

We are two high school students. The rule that settles every design argument is **the
simpler the better**.

## The problem

Many small pantries can't afford, or don't want, a complex paid system. A staff member at a
nearby pantry told us that many of their volunteers are retirement age, and that not all of
them are comfortable with technology. They also told us that typing a 4-digit number turned
out faster than scanning a card. That was one interview, so it is not proof about all
pantries.

## What it does

- **Checks a family in with 5 taps:** 4 digits, then one button. A USB scanner works too.
- **Finds a family** by last name or phone when there is no card.
- **Warns** when a family already came, and lets a volunteer say yes anyway.
- **Undoes** a mistake with one button.
- **Adds families and prints their cards**, one at a time or 10 to a page.
- **Makes reports** for any dates, with a one-page summary for a food bank that has no
  family names on it. Saves as Excel or CSV.
- **Brings in a list** a pantry already has, from Excel or CSV.
- **Works without internet** after the first visit.
- **Speaks English and Spanish.** The Spanish is a draft that no fluent speaker has checked
  yet, and the site says so on every screen.

A coordinator can turn on extra tools in Settings. They are all off to begin with, so the
site stays simple:

- **Volunteer hours:** sign in, sign out, total hours, and an Excel file.
- **Distribution day:** people in line, families each hour, and the average check-in time.
- **Flyer:** the next days the pantry is open, to print or to copy into a text message.
- **Inventory:** what came in, what went out, and what is running low.
- **Scan with the camera:** for a device without a USB scanner.

## Try it with made-up families

Open the site and press **Try the practice pantry**. It has 300 invented families and 4
months of visits. The practice PIN is 1234.

## How the data is protected

- **It stays on the pantry's own device.** There is no server and no account. The
  published site also carries a rule that makes the browser refuse to connect to any other
  address.
- **A PIN keeps volunteers out** of reports, family details and settings. It is not
  encryption. The device needs its own passcode too.
- **Saved copies** put everything in one file, with a password if you want one. A lost
  password can't be recovered.

**Do not enter real families in the demo.** [docs/DEPLOY.md](docs/DEPLOY.md) explains why,
and how a pantry gets its own web address.

## Limits

- Data stays on one device. Two tables at once would each have their own list.
- Clearing the browser's data erases the families, so saved copies matter.
- The PIN is not encryption.
- We have not tested it on a real iPad, with a real printer, with a real scanner or
  with a real camera yet. Our tests use the browser engines behind Chrome and Safari, and
  imitate a scanner and a camera.

## Results so far

None yet. We have not tested it with volunteers. [docs/VOLUNTEER_TEST.md](docs/VOLUNTEER_TEST.md)
is the test we plan to run.

## Run it on your computer

You need the Node.js version written in [.nvmrc](.nvmrc).

```bash
npm ci
npm run dev
```

Then open the address it prints. [docs/SETUP.md](docs/SETUP.md) has every step for VS Code,
and [docs/DEPLOY.md](docs/DEPLOY.md) explains how to publish it.

We wrote down why we chose what we chose in [DECISIONS.md](DECISIONS.md), and what changed
in [CHANGELOG.md](CHANGELOG.md).

## License

Free to use, copy and change under the [MIT license](LICENSE). The fonts have their
own free licenses: [Atkinson Hyperlegible](src/fonts/OFL.txt) and
[Sansita](src/fonts/OFL-Sansita.txt).
