import type { Household } from '../rules/types.ts';
import type { VisitLimit } from '../rules/visitLimit.ts';
import type { Words } from './en.ts';

// A draft. Nobody who speaks Spanish well has checked it yet, and the site says so.

const count = (number: number, one: string, many: string) =>
  `${number.toLocaleString('es-US')} ${number === 1 ? one : many}`;

const adults = (number: number) => count(number, 'adulto', 'adultos');
const children = (number: number) => count(number, 'niño', 'niños');
const seniors = (number: number) => count(number, 'adulto mayor', 'adultos mayores');

export const es = {
  locale: 'es-US',

  siteName: 'Pantry Check-In',

  oneMoment: 'Un momento',

  openTimes: (days: string, from: string, to: string) => `${days}, de ${from} a ${to}`,

  families: (number: number) => count(number, 'familia', 'familias'),
  people: (number: number) => count(number, 'persona', 'personas'),
  adults,
  children,
  seniors,

  household: (household: Household) =>
    [
      household.adults > 0 && adults(household.adults),
      household.children > 0 && children(household.children),
      household.seniors > 0 && seniors(household.seniors),
    ]
      .filter(Boolean)
      .join(', '),

  tabs: {
    label: 'Pantallas de coordinación',
    families: 'Familias',
    checkIn: 'Volver al registro',
    reports: 'Informes',
    settings: 'Ajustes',
  },

  numberPad: {
    label: 'Teclado de números',
    clear: 'Borrar todo',
    back: 'Borrar',
  },

  checkIn: {
    today: 'Hoy',
    prompt: 'Escriba el número',
    cameToday: 'Ya vino hoy',
    alreadyCame: (limit: VisitLimit, day: string) =>
      ({
        day: `Ya vino el ${day}`,
        week: `Ya vino esta semana, el ${day}`,
        twiceMonth: `Ya vino dos veces este mes, la última el ${day}`,
        month: `Ya vino este mes, el ${day}`,
        none: `Ya vino el ${day}`,
      })[limit],
    notComing: 'Esta familia está marcada como "Ya no viene"',
    goBack: 'Volver',
    checkInAnyway: 'Registrar de todos modos',
    noFamily: (id: string) =>
      `Ninguna familia tiene el número ${id}. Revise la tarjeta e intente otra vez.`,
    familyNumber: (id: string) => `Número ${id}`,
    checkIn: 'Registrar',
    checkedIn: 'Registrada',
    typedSoFar: (digits: string) => `Escribió ${[...digits].join(' ')}`,
    checkedInFamily: (name: string) => `Familia registrada: ${name}`,
    foundFamily: (name: string, people: string) => `${name}, ${people}`,
    last: (id: string, time: string) => `Última: ${id}, registrada a las ${time}`,
    undo: 'Deshacer',
    undone: (id: string) => `Deshecho. La familia ${id} no está registrada.`,
    notThisFamily: 'No es esta familia',
    find: '¿Sin tarjeta? Busque por nombre',
  },

  find: {
    title: 'Buscar una familia',
    label: 'Escriba su apellido o número de teléfono',
    phoneEnds: (digits: string) => `el teléfono termina en ${digits}`,
    notComing: 'Ya no viene',
    more: (number: number) => `Hay ${number} más. Siga escribiendo para ver menos.`,
    nobody: 'Ninguna familia coincide. Revise e intente otra vez.',
    back: 'Volver a los números',
    addNew: 'Agregar una familia nueva',
  },

  familyList: {
    title: 'Familias',
    add: 'Agregar una familia',
    more: 'Mostrar más familias',
    search: 'Busque por nombre, teléfono o número',
    printCards: 'Imprimir todas las tarjetas',
    bringIn: 'Traer una lista',
  },

  familyForm: {
    addTitle: 'Agregar una familia',
    name: 'Nombre',
    people: '¿Cuántas personas son?',
    adults: 'Adultos',
    children: 'Niños',
    seniors: 'Mayores',
    ages: (range: string) => `Edades: ${range}`,
    optional: 'Lo demás puede esperar. Llene lo que sepa.',
    phone: 'Teléfono',
    address: 'Dirección o código postal',
    language: 'Idioma preferido',
    noLanguage: 'No se preguntó',
    notes: 'Notas para la mesa de registro',
    notesHint: 'Por ejemplo, "sin cacahuates". Las personas en la fila podrían verlo.',
    save: 'Guardar esta familia',
    nameMissing: 'Escriba el nombre de la familia.',
    peopleMissing: 'Agregue al menos una persona.',
    maybeSame: 'Puede que ya tenga a esta familia:',
    sameFamily: (id: string, name: string) => `${id}, ${name}`,
    goBack: 'Volver',
    saveAnyway: 'Guardar como familia nueva',
    saveChanges: 'Guardar cambios',
  },

  stepper: {
    less: (label: string) => `Uno menos: ${label}`,
    more: (label: string) => `Uno más: ${label}`,
  },

  familySaved: {
    title: (name: string) => `Se guardó la familia ${name}`,
    theirNumber: 'Su número es',
    addAnother: 'Agregar otra familia',
    checkIn: 'Registrar su visita ahora',
  },

  familyPage: {
    number: (id: string) => `Número ${id}`,
    changesSaved: 'Cambios guardados',
    markNotComing: 'Marcar como "Ya no viene"',
    notComingQuestion: (name: string) => `¿La familia ${name} ya no viene?`,
    notComingExplained: (id: string) =>
      `Su número, ${id}, mostrará un aviso en el registro. No se borra nada, sus visitas pasadas siguen contando en los informes, y puede traerla de vuelta cuando quiera.`,
    yesNotComing: 'Sí, ya no viene',
    keepComing: 'No, volver',
    isNotComing: 'Ya no viene',
    bringBack: 'Traerla de vuelta',
    card: 'Su tarjeta',
  },
} satisfies Partial<Words>;
