# How this site works, in plain words

Read this until you can explain it without looking.

## Why there is no server

Most websites keep your information on a computer somewhere else, called a server. Someone
has to pay for it, protect it and keep it running. This site has none. The pages are plain
files, and everything a pantry types is saved by the browser on the pantry's own device, in
a place called IndexedDB.

- **It is free,** because hosting plain files costs nothing.
- **It is private,** because the families never leave the device.
- **It keeps working without internet,** because the site is saved on the device too.

The price is that two devices can't share a list, and that a lost device means lost data
unless someone saved a copy.

## What happens when a family checks in

1. The volunteer types 4 digits. On the 4th, the site looks for that number. Nobody has to
   press Enter.
2. It looks up the family's visits for the pantry's limit, such as this week. If they
   already came, it shows a warning. The volunteer can still say yes.
3. The volunteer reads the name and presses Check in. That is the 5th tap.
4. The site saves a visit: the family's number, the exact time, the date at the pantry, and
   **a copy of the household size**.
5. The count for today goes up, and Undo stays at the bottom. Undo marks the visit and never
   deletes it.

A few things go wrong easily, so each has a rule and a test:

- **Pressing twice** saves one visit. The visit gets its own code when the family appears,
  and a second press carries the same code.
- **A USB scanner** types 4 digits and then Enter, very fast. Enter does nothing for a third
  of a second after a digit, so nobody is checked in before a person has read the name.
- **An evening visit** counts on the right day, because the site saves the date at the pantry
  and not only the time.

## What the report numbers mean

| Number           | Meaning                                                                          |
| ---------------- | -------------------------------------------------------------------------------- |
| Visits           | Every check-in that was not undone                                               |
| Families served  | Each family counted once                                                         |
| People served    | Household size added up over every visit                                         |
| Different people | Each family counted once, with the household size from its latest visit          |
| New families     | Families added in those dates. A list counts only if it had the date they joined |

**An example.** The Lee family is 3 people. They come on January 5. On January 10 they have a
baby, and on January 12 they come again as 4. January shows 2 visits, 1 family served, 7
people served (3 and 4), and 4 different people.

The household size is saved inside each visit. So when a family grows in March, the January
report stays the same.

## How the data is protected

- **Nothing is sent anywhere.** The site carries a rule, called a Content Security Policy,
  that makes the browser refuse to connect to any other address. A test checks it.
- **The PIN** keeps volunteers out of reports, details and settings. It is **not**
  encryption. Someone who knows computers and holds the unlocked device could still read the
  data. That is why the device needs its own passcode.
- **The PIN is never saved.** Only a scrambled form is, which can check a PIN but not show
  it.
- **A saved copy with a password** really is encrypted. Without the password nobody can open
  it, and that includes us.
- **People in line may see the screen,** so volunteers only ever see the last 4 digits of a
  phone number, and never an address.

## The limits

- One device for each pantry. Two tables would have two separate lists.
- Clearing the browser's data erases everything, so saving a copy each week matters.
- The Spanish is a draft until a fluent speaker has checked it.
- What we learned from one pantry may not be true for others.
- We only say that something is faster or easier if we measured it.

## 10 questions someone might ask you

1. Why didn't you use a server or a database on the internet?
2. What happens to the data if the tablet breaks?
3. Is the PIN enough to keep the families' information safe?
4. How do you know the site doesn't send data anywhere?
5. Why type a number when you could scan a card?
6. What is the difference between "people served" and "different people"?
7. If a family has a baby in March, what happens to the January report? Why?
8. What stops the same family from being counted twice?
9. What did your testing show, and what have you not tested?
10. What would have to change for two check-in tables to share one list?
