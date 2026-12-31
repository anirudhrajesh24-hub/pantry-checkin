import type { Household } from '../rules/types.ts';
import type { VisitLimit } from '../rules/visitLimit.ts';

// Every word on the site lives here, so a second language is one more file.
// Write the way a volunteer talks. Family and visit, not record or entry.

const count = (number: number, one: string, many: string) =>
  `${number.toLocaleString('en-US')} ${number === 1 ? one : many}`;

export const en = {
  /** Used to write dates, times and numbers the local way. */
  locale: 'en-US',

  /** What the button for the next language says, in that language. */
  otherLanguage: { name: 'Español', lang: 'es' },
  /** Shown on every screen until a fluent speaker has checked the translation. */
  draft: '',

  siteName: 'Pantry Check-In',

  oneMoment: 'One moment',

  openTimes: (days: string, from: string, to: string) => `${days}, ${from} to ${to}`,

  families: (number: number) => count(number, 'family', 'families'),
  people: (number: number) => count(number, 'person', 'people'),
  adults: (number: number) => count(number, 'adult', 'adults'),
  children: (number: number) => count(number, 'child', 'children'),
  seniors: (number: number) => count(number, 'senior', 'seniors'),

  /** "2 adults, 1 child". Leaves out groups with nobody in them. */
  household: ({ adults, children, seniors }: Household) =>
    [
      adults > 0 && en.adults(adults),
      children > 0 && en.children(children),
      seniors > 0 && en.seniors(seniors),
    ]
      .filter(Boolean)
      .join(', '),

  tabs: {
    label: 'Coordinator screens',
    families: 'Families',
    checkIn: 'Back to check-in',
    reports: 'Reports',
    settings: 'Settings',
    extras: 'Extras',
  },

  numberPad: {
    label: 'Number pad',
    clear: 'Clear',
    back: 'Back',
  },

  checkIn: {
    today: 'Today',
    prompt: "Type the family's number",
    cameToday: 'Already came today',
    alreadyCame: (limit: VisitLimit, day: string) =>
      ({
        day: `Already came on ${day}`,
        week: `Already came this week, on ${day}`,
        twiceMonth: `Already came twice this month, last on ${day}`,
        month: `Already came this month, on ${day}`,
        none: `Already came on ${day}`,
      })[limit],
    notComing: 'This family is marked "Not coming anymore"',
    goBack: 'Go back',
    checkInAnyway: 'Check in anyway',
    noFamily: (id: string) =>
      `No family has the number ${id}. Check the card and try again.`,
    familyNumber: (id: string) => `Number ${id}`,
    checkIn: 'Check in',
    checkedIn: 'Checked in',
    /** Only a screen reader hears these. */
    typedSoFar: (digits: string) => `Typed ${[...digits].join(' ')}`,
    checkedInFamily: (name: string) => `Checked in ${name}`,
    foundFamily: (name: string, people: string) => `${name}, ${people}`,
    last: (id: string, time: string) => `Last: ${id}, checked in at ${time}`,
    undo: 'Undo',
    undone: (id: string) => `Undone. ${id} is not checked in.`,
    notThisFamily: 'Not this family',
    find: 'No card? Find by name or phone',
  },

  find: {
    title: 'Find a family',
    label: 'Type their last name or phone number',
    phoneEnds: (digits: string) => `phone ends in ${digits}`,
    notComing: 'Not coming anymore',
    more: (number: number) => `${number} more. Keep typing to see fewer.`,
    nobody: 'No family matches. Check it and try again.',
    back: 'Back to the number pad',
    addNew: 'Add a new family',
  },

  familyList: {
    title: 'Families',
    add: 'Add a family',
    more: 'Show more families',
    search: 'Find by name, phone or number',
    printCards: "Print everyone's cards",
    bringIn: 'Bring in a list',
  },

  familyForm: {
    addTitle: 'Add a family',
    name: 'Name',
    people: 'How many people?',
    adults: 'Adults',
    children: 'Children',
    seniors: 'Seniors',
    ages: (range: string) => `Ages ${range}`,
    optional: 'The rest can wait. Fill in what you know.',
    phone: 'Phone',
    address: 'Address or ZIP',
    language: 'Preferred language',
    noLanguage: 'Not asked',
    notes: 'Notes for the check-in table',
    notesHint: 'Such as "no peanuts". People in line may see this.',
    save: 'Save this family',
    nameMissing: "Type the family's name.",
    peopleMissing: 'Add at least one person.',
    maybeSame: 'This may be a family you already have:',
    sameFamily: (id: string, name: string) => `${id}, ${name}`,
    goBack: 'Go back',
    saveAnyway: 'Save as a new family',
    saveChanges: 'Save changes',
  },

  stepper: {
    less: (label: string) => `One fewer: ${label}`,
    more: (label: string) => `One more: ${label}`,
  },

  familySaved: {
    title: (name: string) => `${name} is saved`,
    theirNumber: 'Their number is',
    addAnother: 'Add another family',
    checkIn: 'Check them in now',
  },

  familyPage: {
    number: (id: string) => `Number ${id}`,
    changesSaved: 'Changes saved',
    markNotComing: 'Mark as "Not coming anymore"',
    notComingQuestion: (name: string) => `Is ${name} not coming anymore?`,
    notComingExplained: (id: string) =>
      `Their number, ${id}, will show a warning at check-in. Nothing is deleted, past visits still count in reports, and you can bring them back anytime.`,
    yesNotComing: 'Yes, not coming anymore',
    keepComing: 'No, go back',
    isNotComing: 'Not coming anymore',
    bringBack: 'Bring them back',
    card: 'Their card',
  },

  cards: {
    printOne: 'Print card',
    allTitle: "Print everyone's cards",
    allExplained: (cards: number, pages: number) =>
      `${count(cards, 'card', 'cards')} on ${count(pages, 'page', 'pages')}, 10 to a page. Families not coming anymore are left out.`,
    paper:
      'Use business card paper, 2 cards across and 5 down, or cut plain paper along the lines. In the print window, keep the size at 100%.',
    printAll: (cards: number) => `Print ${count(cards, 'card', 'cards')}`,
  },

  reports: {
    title: 'Reports',
    dates: 'Dates',
    today: 'Today',
    week: 'This week',
    month: 'This month',
    lastMonth: 'Last month',
    range: (from: string, to: string) => `${from} to ${to}`,
    choose: 'Choose dates',
    from: 'First day',
    to: 'Last day',
    wrongDates: "The last day can't be before the first day.",
    visits: { label: 'Visits', meaning: 'Every check-in that was not undone' },
    familiesServed: { label: 'Families served', meaning: 'Each family counted once' },
    peopleServed: {
      label: 'People served',
      meaning: 'Household size added up over every visit',
    },
    differentPeople: {
      label: 'Different people',
      meaning:
        'Each family counted once, using the household size from its latest visit in these dates',
    },
    ageTable: 'People by age',
    ageGroup: 'Age',
    adults: (range: string) => `Adults, ${range}`,
    children: (range: string) => `Children, ${range}`,
    seniors: (range: string) => `Seniors, ${range}`,
    newFamilies: {
      label: 'New families',
      meaning:
        'Families added in these dates. Families from a list count only if it had a join date',
    },
    byDay: 'Visits by day',
    byMonth: 'Visits by month',
    chartLabel: 'Bar chart of visits. The same numbers are in the table below.',
    showTable: 'Show these visits as a table',
    day: 'Day',
    monthOfYear: 'Month',
    quietDays: 'Days with no visits are left out.',
    /** The headings of a saved file, in order. */
    columns: {
      date: 'Date',
      time: 'Time',
      number: 'Family number',
      name: 'Name',
      adults: 'Adults',
      children: 'Children',
      seniors: 'Seniors',
      people: 'People',
      anyway: 'Checked in anyway',
    },
    yes: 'Yes',
    saveCsv: 'Save as CSV',
    filesHaveNames:
      'Saved files list every visit with family names. Keep them somewhere safe.',
    fileName: (from: string, to: string) => `visits ${from} to ${to}`,
    saveExcel: 'Save as Excel',
    sheets: { totals: 'Totals', days: 'Visits by day', visits: 'Every visit' },
    print: 'Print this report',
    noNames: 'Totals only. This page does not name any family.',
  },

  home: {
    open: 'Home',
    title: 'What do you need?',
    checkIn: 'Check families in',
    checkInAbout: 'Type the number on their card',
    add: 'Add a family',
    addAbout: 'For someone who has never been here',
    help: 'Get help',
    helpAbout: 'Short steps, with pictures',
    coordinator: 'Coordinator',
    coordinatorAbout: 'Add families and see reports',
    leavePractice: 'Leave practice',
  },

  welcome: {
    title: 'Check families in, and count visits',
    about:
      'For small food pantries. Free, with no account. What you type stays on this device.',
    practice: 'Try the practice pantry',
    practiceExplained: "300 made-up families to try things on. You can't break anything.",
    setUp: 'Set up my pantry',
    setUpExplained: 'Takes a few minutes. Have a pen ready for your PIN.',
    factsTitle: 'What else it does',
    reportFact: 'The monthly report fills itself in',
    reportFactMore:
      'One page of totals for a food bank, with no family names on it. Print it, or save it for Excel.',
    sampleChart: 'A sample chart of visits by day',
    cardsFact: 'Families can have a card',
    cardsFactMore: 'It has their number on it. Print one, or 10 to a page.',
    privateFact: 'Families stay on your device',
    privateFactMore:
      'Nothing you type is sent anywhere. Check-in keeps working when the internet is down.',
    madeUp: 'The names and numbers in these pictures are made up.',
  },

  practice: {
    band: 'Practice pantry. These families are not real.',
    title: 'Three things to try',
    tryCheckIn: (id: string) => `Check in family ${id}. Type ${id}, then press Check in.`,
    tryAlreadyCame: (id: string) =>
      `Type ${id}. That family already came this week, so you will see a warning.`,
    begin: 'Go to check-in',
    open: 'Things to try',
    startOver: 'Start practice over',
    startOverQuestion: 'Start practice over?',
    startOverExplained:
      'Everything you did in the practice pantry will be erased, and the 300 made-up families will be fresh again.',
    yesStartOver: 'Yes, start over',
    goBack: 'No, go back',
    leave: 'Leave practice',
    tryReport: (pin: string) =>
      `Press Home, then Coordinator, and type the practice PIN, ${pin}. Then open Reports and print this month's report.`,
    bandLabel: 'About practice',
  },

  setup: {
    nameTitle: 'What is your pantry called?',
    nameLabel: 'Pantry name',
    nameMissing: 'Type the name of your pantry.',
    next: 'Next',
    back: 'Go back',
    limitTitle: 'How often can a family come?',
  },

  limits: {
    explained:
      'Past this, the check-in screen shows a warning. A volunteer can still say yes.',
    day: 'Once a day',
    week: 'Once a week',
    twiceMonth: 'Twice a month',
    month: 'Once a month',
    none: 'No limit',
  },

  pin: {
    chooseTitle: 'Choose a coordinator PIN',
    chooseExplained:
      '4 to 6 numbers. It keeps volunteers out of reports, family details and settings.',
    againTitle: 'Type the same PIN again',
    save: 'Save this PIN',
    different: 'Those two did not match. Choose your PIN again.',
    tooShort: 'A PIN has 4 to 6 numbers.',
    typed: (digits: number) => `${count(digits, 'digit', 'digits')} typed`,
    title: 'Coordinator PIN',
    open: 'Open',
    back: 'Back to check-in',
    wrong: 'That is not the PIN. Try again.',
    practicePin: (pin: string) => `The practice PIN is ${pin}.`,
    wait: (time: string) => `Too many wrong tries. Try again at ${time}.`,
    forgot: 'Forgot the PIN?',
  },

  recovery: {
    title: 'Print your recovery code',
    explained: 'If the coordinator PIN is ever forgotten, this code sets a new one.',
    once: 'Keep it somewhere safe, away from this device. It is only shown now.',
    print: 'Print the code',
    done: 'I have a copy',
    forgotTitle: 'Set a new PIN',
    type: 'Type your recovery code',
    typeHint: 'It has 12 letters and numbers, and was printed when the PIN was made.',
    wrong: 'That is not the recovery code. Check it and try again.',
  },

  settings: {
    title: 'Settings',
    change: 'Change',
    close: 'Close',
    limit: 'How often a family can come',
    newName: 'New pantry name',
    save: 'Save',
    saved: 'Saved',
    openTitle: 'Days and hours',
    openExplained: 'Printed on family cards, so families know when to come.',
    opensAt: 'Opens at',
    closesAt: 'Closes at',
    notSet: 'Not set',
    volunteersTitle: 'Volunteers can add families',
    volunteersExplained:
      'Adds an "Add a new family" button to the check-in screen, under "Find by name or phone". Volunteers still can\'t see or change the details of other families.',
    volunteersAdd: 'Let volunteers add families',
    yes: 'Yes',
    no: 'No',
    languagesTitle: 'Languages families speak',
    languagesExplained: 'One language on each line',
    pinTitle: 'Coordinator PIN',
    pinExplained:
      'The PIN keeps volunteers out of the coordinator screens. It does not scramble the saved families, so give this device its own passcode too.',
    pinPractice: 'The practice PIN stays the same, so anyone can try it.',
    pinChange: 'Change the PIN',
    copiesTitle: 'Saved copies',
    copiesNever: 'None yet',
    copiesOpen: 'Save a copy, or bring one back',
    newVersion:
      'A new version of this site is ready. Your families and visits stay as they are.',
    updateNow: 'Update now',
    keepTitle: 'Protected from being cleared',
    keepYes: 'Yes',
    keepNo: 'Not promised',
    keepYesExplained:
      'The browser agreed not to clear your families and visits by itself. Someone can still clear them by hand, so keep saving copies.',
    keepNoExplained:
      'This browser has not promised to keep your data if the device runs out of space. Adding this site to the home screen, or installing it, often helps. Save a copy every week.',
    keepAsk: 'Ask the browser again',
  },

  bringIn: {
    title: 'Bring in your family list',
    explained:
      'Choose an Excel (.xlsx) or CSV file. Nothing is saved until you have looked it over.',
    firstRow: 'The first row should have column titles, such as Name and Adults.',
    choose: 'Choose a file',
    fileProblems: {
      oldExcel:
        'This is an older kind of Excel file (.xls). Open it in Excel, choose File, then Save As, and pick "Excel Workbook (.xlsx)". Then choose the new file here.',
      unreadable:
        'We could not read this file. It may be damaged, locked with a password, or not a list. Choose an .xlsx or .csv file.',
      empty:
        'This file has no families in it. It needs a row of titles and then one family on each row.',
    },
    matchTitle: 'Is this right?',
    matchExplained: 'We guessed which column holds what. Change any that are wrong.',
    columns: {
      id: 'Family number',
      name: 'Name, or last name',
      firstName: 'First name',
      adults: 'Adults',
      children: 'Children',
      seniors: 'Seniors',
      people: 'Household size, if there are no ages',
      phone: 'Phone',
      address: 'Address or ZIP',
      language: 'Preferred language',
      notes: 'Notes',
      joinedOn: 'Date they joined',
    },
    noColumn: 'Not in my file',
    untitled: (number: number) => `Column ${number}`,
    example: (text: string) => (text ? `For example: ${text}` : 'This column is empty'),
    otherFile: 'Choose another file',
    ready: (number: number) =>
      number === 1
        ? '1 family is ready'
        : `${number.toLocaleString('en-US')} families are ready`,
    stuck: (number: number) =>
      `${count(number, 'row', 'rows')} can't come in. They are listed first. You can fix the file and choose it again, or go on without them.`,
    save: (number: number) => `Bring in ${count(number, 'family', 'families')}`,
    backToColumns: 'Back to the columns',
    rowTitle: 'Row',
    nameTitle: 'Name',
    peopleTitle: 'People',
    noteTitle: 'What to know',
    leftOut: 'Left out.',
    problems: {
      noName: 'The name is missing.',
      noPeople: 'It does not say how many people are in the family.',
      badCount: 'The number of people does not look right.',
      badNumber: 'The family number should have 4 digits.',
      numberTwice: 'This number is in the file more than once.',
      numberTaken: 'A family here already has this number.',
    },
    notes: {
      zerosAdded: 'Zeros put back at the front of the number.',
      countedAsAdults:
        'No ages given, so everyone counts as an adult until you change it.',
      dateLeftOut: 'We could not read the date they joined, so it is left empty.',
      newNumber: 'Will get the next free number.',
    },
    done: (number: number) =>
      `${count(number, 'family is', 'families are')} in your list`,
    printCards: 'Print their cards',
    seeFamilies: 'See all families',
    needName: 'Choose which column has the name.',
    undo: (file: string) => `Undo bringing in ${file}`,
    undoExplained: (families: number, file: string) =>
      `This takes out the ${count(families, 'family', 'families')} that came from ${file}. Families that have already visited stay, so your reports don't change.`,
    undoYes: 'Yes, take them out',
    undoNo: 'No, keep them',
    undone: (removed: number) =>
      `${count(removed, 'family was', 'families were')} taken out`,
    undoneKept: (kept: number) =>
      `${count(kept, 'family', 'families')} stayed, because they have already visited.`,
  },

  copies: {
    title: 'Saved copies',
    why: 'Everything is kept only on this device. If it is lost, broken or cleared, a saved copy is the only way to get your families and visits back.',
    last: (day: string) => `Last copy saved on ${day}.`,
    never: 'No copy has been saved from this device yet.',
    save: 'Save a copy',
    saved: (file: string) => `Saved as ${file}`,
    keepSafe:
      'Look for it in your downloads. Keep it somewhere other than this device, such as a USB stick.',
    usePassword: 'Lock the copy with a password',
    noPassword:
      'Without a password, anyone who has the file can read everything in it, including phone numbers.',
    password: 'Password for this copy',
    passwordHint: 'Write it down. If it is lost, nobody can open this copy, not even us.',
    passwordShort: 'Use at least 8 letters or numbers.',
    bringBackTitle: 'Bring a copy back',
    bringBackExplained: 'You will see what is in the copy before anything changes.',
    chooseCopy: 'Choose a saved copy',
    typePassword: (file: string) => `Password for ${file}`,
    openCopy: 'Open the copy',
    stop: 'Stop',
    problems: {
      notACopy: 'This is not a saved copy from Pantry Check-In. Nothing was changed.',
      damaged:
        'This copy is damaged, so it was not used. Nothing was changed. Try an older copy.',
      tooNew:
        'This copy is from a newer version of this site. Open Settings, update the site, and try again. Nothing was changed.',
      wrongPassword: 'That password does not open this copy. Check it and try again.',
      otherPantry:
        'Practice copies only work in the practice pantry, and real copies only in a real one. Nothing was changed.',
    },
    insideTitle: 'What is in this copy',
    savedOn: (day: string, year: number) => `Saved on ${day}, ${year}`,
    visits: (number: number) => count(number, 'visit', 'visits'),
    replaceExplained: (families: string) =>
      `This replaces everything on this device now, which is ${families}. A copy of what is here now is saved first, in your downloads.`,
    replace: 'Replace what is here with this copy',
    replaced: 'The copy is back',
    replaceFailed: 'The copy could not be brought back. Nothing was changed.',
    reminder:
      'It has been a week or more since you saved a copy of your families and visits.',
    reminderOpen: 'Save a copy now',
    nothingHere: 'There are no families on this device yet, so nothing will be lost.',
  },

  homeScreen: {
    title: 'First, put this on your Home Screen',
    why: 'Safari can erase what a website saved after about a week without a visit. Opened from the Home Screen, your families are kept.',
    steps: [
      "Press the Share button. It is a square with an arrow pointing up. If you don't see it, press the three dots first.",
      'Scroll down and press "Add to Home Screen". Then press Add.',
      'Close Safari. Open Check-In from your Home Screen, and set up your pantry there.',
    ],
    already:
      'Always open it from the Home Screen. The one in Safari is a separate copy and will not show your families.',
  },

  trouble: {
    title: 'Something went wrong',
    full: 'This device is out of space, so nothing more can be saved. Delete some photos or files, then try again.',
    noStorage:
      'This browser will not let the site save anything. That often happens in a private window. Open the site in a normal window and try again.',
    unknown: 'The site ran into a problem.',
    lastThing:
      'The last thing you did may not be saved. Everything before it is still here.',
    reload: 'Try again',
  },

  help: {
    title: 'How to',
    allTopics: 'More help',
    topics: [
      {
        key: 'checkin',
        title: 'Check a family in',
        steps: [
          'Type the 4 digits on their card. You can also scan the card.',
          'Look at the name. If it is right, press the big green Check in button.',
          'If you made a mistake, press Undo at the bottom of the screen.',
          'No card? Press "Find by name or phone" and type their last name.',
          'If it says they already came, press Go back, or ask your coordinator before you choose "Check in anyway".',
        ],
      },
      {
        key: 'add',
        title: 'Add a family',
        steps: [
          'Press Home, then Coordinator, and type the PIN.',
          'Press "Add a family".',
          'Type the name, and press the plus buttons for adults, children and seniors. The rest can wait.',
          'Press "Save this family". They get their number right away.',
          'Print their card, or write the number down for them.',
        ],
      },
      {
        key: 'reports',
        title: 'Make a report',
        steps: [
          'Press Home, then Coordinator. Type the PIN, and press Reports. This month is already filled in.',
          'For another time, press "Last month" or "Choose dates".',
          'Press "Print this report" for one page with totals and no family names, ready for a food bank.',
          'Press "Save as Excel" if you want the list of visits too. That file has family names in it, so keep it safe.',
        ],
      },
      {
        key: 'copies',
        title: 'Save a copy, in case this device is lost',
        steps: [
          'Press Home, then Coordinator. Type the PIN, and press Settings. Open "Saved copies".',
          'Press "Save a copy". Do this once a week.',
          'Move the file off this device, such as onto a USB stick.',
          'To get everything back on a new device, set up the pantry there. Then open "Saved copies" and press "Choose a saved copy".',
        ],
      },
    ],
    picture: 'What the screen looks like',
    practice: 'Practice with made-up families',
    practiceExplained:
      'A separate practice pantry. Nothing you do there changes your real one.',
  },

  tools: {
    title: 'Extra tools',
    explained:
      'Leave these off unless you need them. Each one adds something more to look at.',
    noneOn: 'None on',
    hours: {
      name: 'Volunteer hours',
      about: 'Volunteers sign in and out from Home, and you see their total hours.',
    },
    day: {
      name: 'Distribution day',
      about:
        'Count the people in line, and see how many families came each hour. No names, so volunteers can use it too.',
    },
    flyer: {
      name: 'Flyer',
      about: 'Print your next distribution days, or copy them into a text message.',
    },
    stock: {
      name: 'Inventory',
      about: 'Count what comes in and goes out, and see what is running low.',
    },
    camera: {
      name: 'Scan with the camera',
      about:
        "For a device without a USB scanner. Pictures are never saved, and they don't leave this device.",
    },
  },

  hours: {
    title: 'Volunteer hours',
    homeAbout: 'Sign in, and sign out when you leave',
    yourName: 'Your name',
    nameMissing: 'Type your name.',
    signIn: 'Sign in',
    signOut: 'Sign out',
    signOutName: (name: string) => `Sign out ${name}`,
    signedIn: (name: string) => `${name} is signed in. Thank you for helping!`,
    alreadyIn: (name: string) => `${name} is already signed in.`,
    signedOut: (name: string, length: string) => `${name} helped for ${length}.`,
    hereNow: 'Here now',
    nobody: 'Nobody is signed in.',
    since: (time: string) => `since ${time}`,
    length: (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      return [
        hours > 0 && count(hours, 'hour', 'hours'),
        (minutes % 60 > 0 || hours === 0) && count(minutes % 60, 'minute', 'minutes'),
      ]
        .filter(Boolean)
        .join(' ');
    },
    summary: 'See total hours, and fix a forgotten sign-out',
    forgotten: 'Forgot to sign out',
    forgottenExplained: 'These times are not counted until you say when they left.',
    leftAt: (name: string, day: string) => `When did ${name} leave on ${day}?`,
    cameAt: (time: string) => `Came at ${time}`,
    saveTime: 'Save the time',
    wrongTime: 'That is before they came. Check the time.',
    person: 'Name',
    times: 'Times',
    total: 'Total',
    hours: 'Hours',
    none: 'Nobody signed out in these dates.',
    fileName: (from: string, to: string) => `volunteer hours ${from} to ${to}`,
  },

  day: {
    homeAbout: 'The line, and families each hour',
    inLine: 'In line now',
    joined: 'One more in line',
    left: 'One fewer',
    lineExplained: 'Each check-in takes one off by itself.',
    byHour: 'Families each hour',
    chartLabel: 'Bar chart of families. The same numbers are in the table below.',
    showTable: 'Show these hours as a table',
    hour: 'Hour',
    families: 'Families',
    nobodyYet: 'Nobody has checked in yet today.',
    average: 'Average check-in',
    averageMeaning: 'From the first digit typed to pressing Check in',
    seconds: (seconds: number) => count(seconds, 'second', 'seconds'),
  },

  flyer: {
    title: 'Flyer of your next days',
    noDays:
      'Choose which days you are open first. They are in Settings, under "Days and hours".',
    openSettings: 'Open Settings',
    which: 'Which days?',
    whichExplained: 'Take off any day you are closed, such as a holiday.',
    place: 'Where is the pantry?',
    placeHint: 'Printed on the flyer. Such as a street address.',
    comeOn: 'Come for groceries on any of these days',
    hours: (from: string, to: string) => `${from} to ${to}`,
    print: 'Print the flyer',
    message: 'Short version, for a text message',
    messageHint:
      'This site never sends messages. Copy it, then paste it where you want it.',
    text: (pantry: string, days: string, hours: string, place: string) =>
      `${pantry} is open ${days}, ${hours}.${place && ` ${place}`}`,
    copy: 'Copy the words',
    copied: 'Copied',
    cannotCopy: 'This browser did not let us copy. Select the words above and copy them.',
    noneLeft: 'Choose at least one day.',
  },

  stock: {
    runningLow: (names: string) => `Running low: ${names}`,
    low: 'Running low',
    left: (amount: number) => `${amount.toLocaleString('en-US')} left`,
    none: 'Nothing is counted yet. Add the first item.',
    add: 'Add an item',
    itemName: 'What is it?',
    nameMissing: 'Type what it is.',
    nameTaken: 'That item is already in the list.',
    startWith: 'How many do you have now?',
    lowBelow: 'Tell me when there are fewer than',
    lowHint: 'Leave it empty if you never want to be told.',
    save: 'Save this item',
    saveChanges: 'Save changes',
    howMany: 'How many?',
    cameIn: 'Came in',
    wentOut: 'Went out',
    needAmount: 'Type a whole number, such as 12.',
    tooMany: (left: number) => `There are only ${left.toLocaleString('en-US')} left.`,
    history: 'Latest changes',
    movedIn: (amount: number) => `${amount.toLocaleString('en-US')} came in`,
    movedOut: (amount: number) => `${amount.toLocaleString('en-US')} went out`,
    change: 'Change this item',
    remove: 'Stop counting this item',
    removeQuestion: (name: string) => `Stop counting ${name}?`,
    removeExplained:
      'It is taken off the list, along with everything that came in and went out. This cannot be undone.',
    yesRemove: 'Yes, take it off',
    keep: 'No, keep it',
    back: 'Back to the list',
  },

  camera: {
    title: 'Hold the card up to the camera',
    hint: 'Keep the bars inside the box, flat and steady.',
    back: 'Back to the number pad',
    refused:
      "The browser is not letting this site use the camera. Allow it in the browser's settings, or type the number.",
    none: 'We could not find a camera that works. Type the number instead.',
  },
};

export type Words = typeof en;
