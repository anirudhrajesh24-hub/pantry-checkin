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

  cards: {
    printOne: 'Imprimir tarjeta',
    allTitle: 'Imprimir todas las tarjetas',
    allExplained: (cards: number, pages: number) =>
      `${count(cards, 'tarjeta', 'tarjetas')} en ${count(pages, 'hoja', 'hojas')}, 10 por hoja. No se incluyen las familias que ya no vienen.`,
    paper:
      'Use papel para tarjetas de presentación, 2 a lo ancho y 5 a lo largo, o corte papel común por las líneas. En la ventana de impresión, deje el tamaño en 100%.',
    printAll: (cards: number) => `Imprimir ${count(cards, 'tarjeta', 'tarjetas')}`,
  },

  reports: {
    title: 'Informes',
    dates: 'Fechas',
    today: 'Hoy',
    week: 'Esta semana',
    month: 'Este mes',
    lastMonth: 'El mes pasado',
    range: (from: string, to: string) => `Del ${from} al ${to}`,
    choose: 'Elegir fechas',
    from: 'Primer día',
    to: 'Último día',
    wrongDates: 'El último día no puede ser antes del primero.',
    visits: { label: 'Visitas', meaning: 'Cada registro que no se deshizo' },
    familiesServed: {
      label: 'Familias atendidas',
      meaning: 'Cada familia se cuenta una vez',
    },
    peopleServed: {
      label: 'Personas atendidas',
      meaning: 'La suma de las personas de cada familia en todas las visitas',
    },
    differentPeople: {
      label: 'Personas distintas',
      meaning:
        'Cada familia se cuenta una vez, con el tamaño que tenía en su última visita de estas fechas',
    },
    ageTable: 'Personas por edad',
    ageGroup: 'Edad',
    adults: (range: string) => `Adultos, ${range}`,
    children: (range: string) => `Niños, ${range}`,
    seniors: (range: string) => `Mayores, ${range}`,
    newFamilies: {
      label: 'Familias nuevas',
      meaning:
        'Familias agregadas en estas fechas. Las que vienen de una lista cuentan solo si la lista tenía la fecha',
    },
    byDay: 'Visitas por día',
    byMonth: 'Visitas por mes',
    chartLabel:
      'Gráfica de barras de las visitas. La tabla de abajo tiene los mismos números.',
    showTable: 'Mostrar estas visitas en una tabla',
    day: 'Día',
    monthOfYear: 'Mes',
    quietDays: 'No se muestran los días sin visitas.',
    columns: {
      date: 'Fecha',
      time: 'Hora',
      number: 'Número de familia',
      name: 'Nombre',
      adults: 'Adultos',
      children: 'Niños',
      seniors: 'Mayores',
      people: 'Personas',
      anyway: 'Registrada de todos modos',
    },
    yes: 'Sí',
    saveCsv: 'Guardar como CSV',
    filesHaveNames:
      'Los archivos guardados tienen cada visita con el nombre de la familia. Guárdelos en un lugar seguro.',
    fileName: (from: string, to: string) => `visitas ${from} a ${to}`,
    saveExcel: 'Guardar como Excel',
    sheets: { totals: 'Totales', days: 'Visitas por día', visits: 'Cada visita' },
    print: 'Imprimir este informe',
    noNames: 'Solo totales. Esta hoja no nombra a ninguna familia.',
  },

  home: {
    open: 'Inicio',
    title: '¿Qué necesita?',
    checkIn: 'Registrar familias',
    checkInAbout: 'Escriba el número de su tarjeta',
    add: 'Agregar una familia',
    addAbout: 'Para alguien que nunca ha venido',
    help: 'Ayuda',
    helpAbout: 'Pasos cortos, con imágenes',
    coordinator: 'Coordinación',
    coordinatorAbout: 'Agregar familias y ver informes',
    leavePractice: 'Salir de la práctica',
  },

  welcome: {
    title: 'Registre familias y cuente visitas',
    about:
      'Para despensas pequeñas. Gratis y sin cuenta. Lo que escriba se queda en este dispositivo.',
    practice: 'Probar la despensa de práctica',
    practiceExplained: '300 familias inventadas para practicar. No puede dañar nada.',
    setUp: 'Preparar mi despensa',
    setUpExplained: 'Toma unos minutos. Tenga a mano un bolígrafo para anotar su PIN.',
  },

  practice: {
    band: 'Despensa de práctica. Estas familias no son reales.',
    title: 'Tres cosas para probar',
    tryCheckIn: (id: string) =>
      `Registre a la familia ${id}. Escriba ${id} y presione Registrar.`,
    tryAlreadyCame: (id: string) =>
      `Escriba ${id}. Esa familia ya vino esta semana, así que verá un aviso.`,
    begin: 'Ir al registro',
    open: 'Qué probar',
    startOver: 'Empezar la práctica de nuevo',
    startOverQuestion: '¿Empezar la práctica de nuevo?',
    startOverExplained:
      'Se borrará todo lo que hizo en la despensa de práctica, y las 300 familias inventadas quedarán como al principio.',
    yesStartOver: 'Sí, empezar de nuevo',
    goBack: 'No, volver',
    leave: 'Salir de la práctica',
    tryReport: (pin: string) =>
      `Presione Inicio, luego Coordinación, y escriba el PIN de práctica, ${pin}. Después abra Informes e imprima el informe de este mes.`,
    bandLabel: 'Sobre la práctica',
  },

  setup: {
    nameTitle: '¿Cómo se llama su despensa?',
    nameLabel: 'Nombre de la despensa',
    nameMissing: 'Escriba el nombre de su despensa.',
    next: 'Siguiente',
    back: 'Volver',
    limitTitle: '¿Cada cuánto puede venir una familia?',
  },

  limits: {
    explained:
      'Si viene más seguido, el registro muestra un aviso. Un voluntario todavía puede decir que sí.',
    day: 'Una vez al día',
    week: 'Una vez a la semana',
    twiceMonth: 'Dos veces al mes',
    month: 'Una vez al mes',
    none: 'Sin límite',
  },
} satisfies Partial<Words>;
