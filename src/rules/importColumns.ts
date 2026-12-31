/** What a column in someone's list can hold. */
export const COLUMN_KINDS = [
  'id',
  'name',
  'firstName',
  'adults',
  'children',
  'seniors',
  'people',
  'phone',
  'address',
  'language',
  'notes',
  'joinedOn',
] as const;
export type ColumnKind = (typeof COLUMN_KINDS)[number];

/** Which column holds what, counting from 0. Kinds that are missing have no column. */
export type Columns = Partial<Record<ColumnKind, number>>;

/** Titles seen in lists like these. The first match wins, so exact titles come first. */
const TITLES: Record<ColumnKind, RegExp[]> = {
  id: [/^(family |member |client |household |card )?(id|number|no|#)$/, /\bid\b/, /card/],
  name: [/^(family|full|household|last)? ?name$/, /last name|surname/, /\bname\b/],
  firstName: [/^first ?name$/, /first/],
  adults: [/adults?\b/, /18 ?(to|-)/],
  children: [/child|kids|minors|youth/, /0 ?(to|-)/],
  seniors: [/seniors?\b|elder/, /60|65/],
  people: [/size|people|how many|total|members|household|# in/],
  phone: [/phone|mobile|cell|tel\b/],
  address: [/address|street/, /zip|postal/],
  language: [/language|speaks/],
  notes: [/notes?\b|comments?|allerg|diet/],
  joinedOn: [/joined|registered|enrolled|signed up|added|start/, /date/],
};

/** Guesses from the titles, so most people only have to look and press Next. */
export function guessColumns(titles: string[]): Columns {
  const plain = titles.map((title) =>
    title
      .toLowerCase()
      .replace(/[_.:]+/g, ' ')
      .trim(),
  );
  const columns: Columns = {};
  const taken = new Set<number>();
  // "First name" goes before "name", or the family would lose its last name.
  const order: ColumnKind[] = ['firstName', ...COLUMN_KINDS];
  for (const kind of order) {
    for (const pattern of columns[kind] === undefined ? TITLES[kind] : []) {
      const found = plain.findIndex((title, at) => !taken.has(at) && pattern.test(title));
      if (found === -1) continue;
      columns[kind] = found;
      taken.add(found);
      break;
    }
  }
  return columns;
}
