# Pantry Check-In

A free website that helps small, volunteer-run food pantries check families in and count
visits. We are two high school students, and we are still building it.

**The rule that settles every design argument:** the simpler the better.

## The problem

Many small pantries can't afford, or don't want, a complex paid system. A staff member at a
nearby pantry told us that many of their volunteers are retirement age, and that not all of
them are comfortable with technology. That was one interview, so it is not proof about all
pantries.

## Run it on your computer

You need the Node.js version written in [.nvmrc](.nvmrc).

```bash
npm ci
npm run dev
```

Then open the address it prints. [docs/SETUP.md](docs/SETUP.md) has every step.

## Results so far

None yet.

## Limits

- Data stays on one device. Two tables at once would each have their own list.
- Clearing the browser's data erases the families, so backups matter.
