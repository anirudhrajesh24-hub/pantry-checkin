// Every word on the site lives here, so a second language is one more file.
// Write the way a volunteer talks. Family and visit, not record or entry.

export const en = {
  /** Used to write dates, times and numbers the local way. */
  locale: 'en-US',

  siteName: 'Pantry Check-In',
  practiceName: 'Practice pantry',

  oneMoment: 'One moment',

  numberPad: {
    label: 'Number pad',
    clear: 'Clear',
    back: 'Back',
  },

  checkIn: {
    prompt: "Type the family's number",
  },
};

export type Words = typeof en;
