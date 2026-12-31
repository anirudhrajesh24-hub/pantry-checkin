import type { Random } from './random.ts';

// Everything here is made up. Please never add a real person, street or town.

interface NamePool {
  language: string;
  first: readonly string[];
  last: readonly string[];
}

const NAME_POOLS: readonly (NamePool & { share: number })[] = [
  {
    share: 0.52,
    language: 'English',
    first: words(
      'Alma Bernard Carol Darnell Edith Frank Gloria Harold Ivy Jerome Kendra' +
        ' Lionel Marcy Nadine Otis Paula Quentin Rhonda Stuart Tamika Vernon Wanda',
    ),
    last: words(
      'Ambrose Bellweather Carrow Dunmore Eastlake Fenwick Garrity Hollis' +
        " Inglewood Jessup Kettering Larkspur Merriweather Northcott O'Dell Pennyworth" +
        ' Quimby Ravenel Stallworth Thackery Underhill Wexford Yarrow',
    ),
  },
  {
    share: 0.3,
    language: 'Spanish',
    first: words(
      'Adela Bruno Celia Diego Elvira Fabián Graciela Hernán Inés Joaquín' +
        ' Lucía Mateo Noelia Óscar Pilar Ramón Soledad Tomás',
    ),
    last: words(
      'Alcázar Benavides Cordero Domínguez Escalante Fuentes Galindo Ibáñez' +
        ' Luján Montaño Núñez Olivares Peñaloza Quiroga Robledo Salcedo Zambrano',
    ),
  },
  {
    share: 0.07,
    language: 'Haitian Creole',
    first: words('Beatrice Clervil Dieudonne Fabiola Gerda Jocelin Mirlande Roselor'),
    last: words('Belizaire Chery Desrosiers Estime Louissaint Toussaint'),
  },
  {
    share: 0.06,
    language: 'Vietnamese',
    first: words('An Bích Cường Hạnh Khoa Linh Phúc Thảo'),
    last: words('Đặng Đỗ Hoàng Lê Phạm Trịnh Vũ'),
  },
  {
    share: 0.05,
    language: 'Ukrainian',
    first: words('Bohdan Daryna Halyna Ihor Lesya Maksym Oksana Taras'),
    last: words('Bondar Hrytsenko Kovalchuk Lysenko Melnyk Savchuk'),
  },
];

const STREETS = words(
  'Alder Bluebird Clover Dogwood Elderberry Foxglove Gristmill' +
    ' Hickory Ironwood Juniper Kingfisher Lantern Millrace Orchard Quarry Tanager',
);
const ROADS = words('Street Lane Avenue Road Court');
const TOWNS = ['Ferncliff', 'Maple Hollow', 'Stonebrook', 'East Ferncliff'];
const AREA_CODES = ['610', '484', '215'];
const NOTES = [
  'No peanuts',
  'Low sugar',
  'No pork',
  'Needs help carrying',
  'Needs baby formula',
  'No cooking stove',
  'Vegetarian',
];

function words(list: string): string[] {
  return list.split(' ');
}

export function inventName(random: Random): { name: string; language: string } {
  let left = random.next();
  const pool = NAME_POOLS.find(({ share }) => (left -= share) < 0) ?? NAME_POOLS[0]!;
  return {
    name: `${random.pick(pool.first)} ${random.pick(pool.last)}`,
    // Plenty of families with a Spanish last name would rather use English.
    language: random.chance(0.75) ? pool.language : 'English',
  };
}

export function inventAddress(random: Random): string {
  const road = `${random.pick(STREETS)} ${random.pick(ROADS)}`;
  return `${random.between(2, 940)} ${road}, ${random.pick(TOWNS)}`;
}

/**
 * Numbers from 555-0100 to 555-0199 are set aside for made-up uses, so nobody real can
 * ever be called. Three area codes give 300 of them.
 */
export function inventPhone(index: number): string {
  const areaCode = AREA_CODES[Math.floor(index / 100) % AREA_CODES.length];
  return `${areaCode}-555-01${String(index % 100).padStart(2, '0')}`;
}

export function inventNotes(random: Random): string {
  return random.chance(0.14) ? random.pick(NOTES) : '';
}
