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

  otherLanguage: { name: 'English', lang: 'en' },
  draft: 'Traducción en borrador, sin revisar por un hispanohablante.',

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
    extras: 'Extras',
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
    factsTitle: 'Qué más hace',
    reportFact: 'El informe del mes se llena solo',
    reportFactMore:
      'Una página de totales para un banco de alimentos, sin nombres de familias. Imprímala o guárdela para Excel.',
    sampleChart: 'Una gráfica de ejemplo de visitas por día',
    cardsFact: 'Las familias pueden tener una tarjeta',
    cardsFactMore: 'Lleva su número. Imprima una, o 10 por página.',
    privateFact: 'Las familias se quedan en su dispositivo',
    privateFactMore:
      'Nada de lo que escriba se envía a ningún lugar. El registro sigue funcionando sin internet.',
    madeUp: 'Los nombres y números de estas imágenes son inventados.',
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

  pin: {
    chooseTitle: 'Elija un PIN de coordinación',
    chooseExplained:
      'De 4 a 6 números. Evita que los voluntarios entren a los informes, los datos de las familias y los ajustes.',
    againTitle: 'Escriba el mismo PIN otra vez',
    save: 'Guardar este PIN',
    different: 'No coinciden. Elija su PIN otra vez.',
    tooShort: 'Un PIN tiene de 4 a 6 números.',
    typed: (digits: number) => `${count(digits, 'número escrito', 'números escritos')}`,
    title: 'PIN de coordinación',
    open: 'Abrir',
    back: 'Volver al registro',
    wrong: 'Ese no es el PIN. Intente otra vez.',
    practicePin: (pin: string) => `El PIN de práctica es ${pin}.`,
    wait: (time: string) => `Demasiados intentos. Intente otra vez a las ${time}.`,
    forgot: '¿Olvidó el PIN?',
  },

  recovery: {
    title: 'Imprima su código de recuperación',
    explained:
      'Si se olvida el PIN de coordinación, este código permite poner uno nuevo.',
    once: 'Guárdelo en un lugar seguro, lejos de este dispositivo. Solo se muestra ahora.',
    print: 'Imprimir el código',
    done: 'Ya tengo una copia',
    forgotTitle: 'Poner un PIN nuevo',
    type: 'Escriba su código de recuperación',
    typeHint: 'Tiene 12 letras y números, y se imprimió cuando se creó el PIN.',
    wrong: 'Ese no es el código de recuperación. Revíselo e intente otra vez.',
  },

  settings: {
    title: 'Ajustes',
    change: 'Cambiar',
    close: 'Cerrar',
    limit: 'Cada cuánto puede venir una familia',
    newName: 'Nombre nuevo de la despensa',
    save: 'Guardar',
    saved: 'Guardado',
    openTitle: 'Días y horas',
    openExplained:
      'Se imprimen en las tarjetas, para que las familias sepan cuándo venir.',
    opensAt: 'Abre a las',
    closesAt: 'Cierra a las',
    notSet: 'Sin elegir',
    volunteersTitle: 'Los voluntarios pueden agregar familias',
    volunteersExplained:
      'Pone un botón "Agregar una familia nueva" en el registro, donde se busca por nombre. Los voluntarios siguen sin poder ver ni cambiar los datos de otras familias.',
    volunteersAdd: 'Permitir que los voluntarios agreguen familias',
    yes: 'Sí',
    no: 'No',
    languagesTitle: 'Idiomas que hablan las familias',
    languagesExplained: 'Un idioma en cada línea',
    pinTitle: 'PIN de coordinación',
    pinExplained:
      'El PIN evita que los voluntarios entren a las pantallas de coordinación. No cifra los datos guardados, así que ponga también una contraseña en este dispositivo.',
    pinPractice: 'El PIN de práctica no cambia, para que cualquiera pueda probarlo.',
    pinChange: 'Cambiar el PIN',
    copiesTitle: 'Copias guardadas',
    copiesNever: 'Ninguna todavía',
    copiesOpen: 'Guardar una copia o recuperar una',
    newVersion:
      'Hay una versión nueva de este sitio. Sus familias y visitas quedan como están.',
    updateNow: 'Actualizar ahora',
    keepTitle: 'Protegido para que no se borre',
    keepYes: 'Sí',
    keepNo: 'No es seguro',
    keepYesExplained:
      'El navegador aceptó no borrar sus familias y visitas por su cuenta. Alguien todavía puede borrarlas a mano, así que siga guardando copias.',
    keepNoExplained:
      'Este navegador no ha prometido conservar sus datos si el dispositivo se queda sin espacio. Suele ayudar agregar este sitio a la pantalla de inicio o instalarlo. Guarde una copia cada semana.',
    keepAsk: 'Preguntar otra vez al navegador',
  },

  bringIn: {
    title: 'Traiga su lista de familias',
    explained:
      'Elija un archivo de Excel (.xlsx) o CSV. No se guarda nada hasta que usted lo revise.',
    firstRow: 'La primera fila debe tener los títulos, como Nombre y Adultos.',
    choose: 'Elegir un archivo',
    fileProblems: {
      oldExcel:
        'Este es un archivo de Excel antiguo (.xls). Ábralo en Excel, elija Archivo, luego Guardar como, y escoja "Libro de Excel (.xlsx)". Después elija aquí el archivo nuevo.',
      unreadable:
        'No pudimos leer este archivo. Puede estar dañado, tener contraseña o no ser una lista. Elija un archivo .xlsx o .csv.',
      empty:
        'Este archivo no tiene familias. Necesita una fila de títulos y después una familia en cada fila.',
    },
    matchTitle: '¿Está bien?',
    matchExplained: 'Adivinamos qué hay en cada columna. Cambie las que estén mal.',
    columns: {
      id: 'Número de familia',
      name: 'Nombre, o apellido',
      firstName: 'Primer nombre',
      adults: 'Adultos',
      children: 'Niños',
      seniors: 'Mayores',
      people: 'Total de personas, si no hay edades',
      phone: 'Teléfono',
      address: 'Dirección o código postal',
      language: 'Idioma preferido',
      notes: 'Notas',
      joinedOn: 'Fecha en que empezó',
    },
    noColumn: 'No está en mi archivo',
    untitled: (number: number) => `Columna ${number}`,
    example: (text: string) =>
      text ? `Por ejemplo: ${text}` : 'Esta columna está vacía',
    otherFile: 'Elegir otro archivo',
    ready: (number: number) =>
      count(number, 'familia está lista', 'familias están listas'),
    stuck: (number: number) =>
      `${count(number, 'fila no puede', 'filas no pueden')} entrar. Aparecen primero. Puede corregir el archivo y elegirlo otra vez, o seguir sin ellas.`,
    save: (number: number) => `Traer ${count(number, 'familia', 'familias')}`,
    backToColumns: 'Volver a las columnas',
    rowTitle: 'Fila',
    nameTitle: 'Nombre',
    peopleTitle: 'Personas',
    noteTitle: 'Qué debe saber',
    leftOut: 'No entra.',
    problems: {
      noName: 'Falta el nombre.',
      noPeople: 'No dice cuántas personas hay en la familia.',
      badCount: 'El número de personas no parece correcto.',
      badNumber: 'El número de familia debe tener 4 cifras.',
      numberTwice: 'Este número está más de una vez en el archivo.',
      numberTaken: 'Una familia de aquí ya tiene este número.',
    },
    notes: {
      zerosAdded: 'Se pusieron otra vez los ceros al principio del número.',
      countedAsAdults:
        'No hay edades, así que todos cuentan como adultos hasta que lo cambie.',
      dateLeftOut: 'No pudimos leer la fecha en que empezó, así que queda vacía.',
      newNumber: 'Recibirá el siguiente número libre.',
    },
    done: (number: number) =>
      `${count(number, 'familia está', 'familias están')} en su lista`,
    printCards: 'Imprimir sus tarjetas',
    seeFamilies: 'Ver todas las familias',
    needName: 'Elija qué columna tiene el nombre.',
    undo: (file: string) => `Deshacer la lista de ${file}`,
    undoExplained: (families: number, file: string) =>
      `Esto quita ${count(families, 'familia que vino', 'familias que vinieron')} de ${file}. Las familias que ya han venido se quedan, para que sus informes no cambien.`,
    undoYes: 'Sí, quitarlas',
    undoNo: 'No, dejarlas',
    undone: (removed: number) => `Se quitaron ${count(removed, 'familia', 'familias')}`,
    undoneKept: (kept: number) =>
      `${count(kept, 'familia se quedó', 'familias se quedaron')}, porque ya han venido.`,
  },

  copies: {
    title: 'Copias guardadas',
    why: 'Todo se guarda solo en este dispositivo. Si se pierde, se daña o se borra, una copia guardada es la única forma de recuperar sus familias y visitas.',
    last: (day: string) => `La última copia se guardó el ${day}.`,
    never: 'Todavía no se ha guardado ninguna copia desde este dispositivo.',
    save: 'Guardar una copia',
    saved: (file: string) => `Se guardó como ${file}`,
    keepSafe: 'Búsquela en sus descargas. Guárdela en otro lugar, como una memoria USB.',
    usePassword: 'Proteger la copia con una contraseña',
    noPassword:
      'Sin contraseña, cualquiera que tenga el archivo puede leer todo, incluso los teléfonos.',
    password: 'Contraseña de esta copia',
    passwordHint:
      'Anótela. Si se pierde, nadie puede abrir esta copia, ni siquiera nosotros.',
    passwordShort: 'Use al menos 8 letras o números.',
    bringBackTitle: 'Recuperar una copia',
    bringBackExplained: 'Verá lo que hay en la copia antes de que cambie algo.',
    chooseCopy: 'Elegir una copia guardada',
    typePassword: (file: string) => `Contraseña de ${file}`,
    openCopy: 'Abrir la copia',
    stop: 'Detener',
    problems: {
      notACopy: 'Esta no es una copia de Pantry Check-In. No se cambió nada.',
      damaged:
        'Esta copia está dañada, así que no se usó. No se cambió nada. Intente con una copia anterior.',
      tooNew:
        'Esta copia es de una versión más nueva de este sitio. Abra Ajustes, actualice el sitio e intente otra vez. No se cambió nada.',
      wrongPassword: 'Esa contraseña no abre esta copia. Revísela e intente otra vez.',
      otherPantry:
        'Las copias de práctica solo sirven en la despensa de práctica, y las reales solo en una real. No se cambió nada.',
    },
    insideTitle: 'Qué hay en esta copia',
    savedOn: (day: string, year: number) => `Guardada el ${day}, ${year}`,
    visits: (number: number) => count(number, 'visita', 'visitas'),
    replaceExplained: (families: string) =>
      `Esto reemplaza todo lo que hay ahora en este dispositivo: ${families}. Primero se guarda una copia de lo que hay ahora, en sus descargas.`,
    replace: 'Reemplazar lo que hay con esta copia',
    replaced: 'La copia está de vuelta',
    replaceFailed: 'No se pudo recuperar la copia. No se cambió nada.',
    reminder:
      'Ha pasado una semana o más desde que guardó una copia de sus familias y visitas.',
    reminderOpen: 'Guardar una copia ahora',
    nothingHere:
      'Todavía no hay familias en este dispositivo, así que no se perderá nada.',
  },

  homeScreen: {
    title: 'Primero, ponga esto en su pantalla de inicio',
    why: 'Safari puede borrar lo que guardó un sitio después de una semana sin visitarlo. Si lo abre desde la pantalla de inicio, sus familias se conservan.',
    steps: [
      'Presione el botón Compartir. Es un cuadro con una flecha hacia arriba. Si no lo ve, presione primero los tres puntos.',
      'Baje y presione "Agregar a inicio". Luego presione Agregar.',
      'Cierre Safari. Abra Check-In desde su pantalla de inicio y prepare allí su despensa.',
    ],
    already:
      'Ábralo siempre desde la pantalla de inicio. El de Safari es una copia aparte y no mostrará sus familias.',
  },

  trouble: {
    title: 'Algo salió mal',
    full: 'Este dispositivo no tiene espacio, así que no se puede guardar nada más. Borre algunas fotos o archivos e intente otra vez.',
    noStorage:
      'Este navegador no deja que el sitio guarde nada. Suele pasar en una ventana privada. Abra el sitio en una ventana normal e intente otra vez.',
    unknown: 'El sitio tuvo un problema.',
    lastThing:
      'Puede que lo último que hizo no se haya guardado. Todo lo anterior sigue aquí.',
    reload: 'Intentar otra vez',
  },

  help: {
    title: 'Cómo hacerlo',
    allTopics: 'Más ayuda',
    topics: [
      {
        key: 'checkin',
        title: 'Registrar una familia',
        steps: [
          'Escriba los 4 números de su tarjeta. También puede escanear la tarjeta.',
          'Mire el nombre. Si es correcto, presione el botón verde grande, Registrar.',
          'Si se equivocó, presione Deshacer en la parte de abajo.',
          '¿No tiene tarjeta? Presione "Busque por nombre" y escriba su apellido.',
          'Si dice que ya vino, presione Volver, o pregunte a su coordinador antes de elegir "Registrar de todos modos".',
        ],
      },
      {
        key: 'add',
        title: 'Agregar una familia',
        steps: [
          'Presione Inicio, luego Coordinación, y escriba el PIN.',
          'Presione "Agregar una familia".',
          'Escriba el nombre y presione los botones de más para adultos, niños y mayores. Lo demás puede esperar.',
          'Presione "Guardar esta familia". Recibe su número de inmediato.',
          'Imprima su tarjeta o anote el número para la familia.',
        ],
      },
      {
        key: 'reports',
        title: 'Hacer un informe',
        steps: [
          'Presione Inicio, luego Coordinación. Escriba el PIN y presione Informes. Este mes ya aparece.',
          'Para otras fechas, presione "El mes pasado" o "Elegir fechas".',
          'Presione "Imprimir este informe" para una hoja con totales y sin nombres, lista para un banco de alimentos.',
          'Presione "Guardar como Excel" si también quiere la lista de visitas. Ese archivo tiene nombres de familias, así que guárdelo bien.',
        ],
      },
      {
        key: 'copies',
        title: 'Guardar una copia, por si se pierde este dispositivo',
        steps: [
          'Presione Inicio, luego Coordinación. Escriba el PIN y presione Ajustes. Abra "Copias guardadas".',
          'Presione "Guardar una copia". Hágalo una vez a la semana.',
          'Pase el archivo a otro lugar, como una memoria USB.',
          'Para recuperar todo en otro dispositivo, prepare allí la despensa. Luego abra "Copias guardadas" y presione "Elegir una copia guardada".',
        ],
      },
    ],
    picture: 'Cómo se ve la pantalla, en inglés',
    practice: 'Practicar con familias inventadas',
    practiceExplained:
      'Una despensa de práctica aparte. Nada de lo que haga allí cambia la real.',
  },

  tools: {
    title: 'Herramientas adicionales',
    explained:
      'Déjelas apagadas si no las necesita. Cada una agrega algo más en la pantalla.',
    noneOn: 'Ninguna',
    hours: {
      name: 'Horas de voluntarios',
      about:
        'Los voluntarios anotan su entrada y salida desde Inicio, y usted ve el total de horas.',
    },
    day: {
      name: 'Día de reparto',
      about:
        'Cuente las personas en la fila y vea cuántas familias vinieron cada hora. No muestra nombres, así que los voluntarios también pueden usarla.',
    },
    flyer: {
      name: 'Volante',
      about: 'Imprima los próximos días de reparto o cópielos en un mensaje de texto.',
    },
    stock: {
      name: 'Inventario',
      about: 'Cuente lo que entra y sale, y vea qué se está acabando.',
    },
    camera: {
      name: 'Escanear con la cámara',
      about:
        'Para un dispositivo sin escáner USB. Las imágenes nunca se guardan ni salen de este dispositivo.',
    },
  },

  hours: {
    title: 'Horas de voluntarios',
    homeAbout: 'Anote su entrada y su salida',
    yourName: 'Su nombre',
    nameMissing: 'Escriba su nombre.',
    signIn: 'Anotar entrada',
    signOut: 'Anotar salida',
    signOutName: (name: string) => `Anotar salida de ${name}`,
    signedIn: (name: string) => `Se anotó la entrada de ${name}. ¡Gracias por ayudar!`,
    alreadyIn: (name: string) => `${name} ya tiene anotada su entrada.`,
    signedOut: (name: string, length: string) => `${name} ayudó ${length}.`,
    hereNow: 'Aquí ahora',
    nobody: 'Nadie ha anotado su entrada.',
    since: (time: string) => `desde las ${time}`,
    length: (minutes: number) => {
      const hours = Math.floor(minutes / 60);
      return [
        hours > 0 && count(hours, 'hora', 'horas'),
        (minutes % 60 > 0 || hours === 0) && count(minutes % 60, 'minuto', 'minutos'),
      ]
        .filter(Boolean)
        .join(' y ');
    },
    summary: 'Vea el total de horas y corrija una salida olvidada',
    forgotten: 'Olvidaron anotar su salida',
    forgottenExplained: 'Estas horas no cuentan hasta que usted diga cuándo se fueron.',
    leftAt: (name: string, day: string) => `¿A qué hora se fue ${name} el ${day}?`,
    cameAt: (time: string) => `Llegó a las ${time}`,
    saveTime: 'Guardar la hora',
    wrongTime: 'Eso es antes de que llegara. Revise la hora.',
    person: 'Nombre',
    times: 'Veces',
    total: 'Total',
    hours: 'Horas',
    none: 'Nadie anotó su salida en estas fechas.',
    fileName: (from: string, to: string) => `horas de voluntarios ${from} a ${to}`,
  },

  day: {
    homeAbout: 'La fila y las familias por hora',
    inLine: 'En la fila ahora',
    joined: 'Uno más en la fila',
    left: 'Uno menos',
    lineExplained: 'Cada registro quita uno automáticamente.',
    byHour: 'Familias por hora',
    chartLabel:
      'Gráfica de barras de las familias. La tabla de abajo tiene los mismos números.',
    showTable: 'Mostrar estas horas en una tabla',
    hour: 'Hora',
    families: 'Familias',
    nobodyYet: 'Todavía no se ha registrado nadie hoy.',
    average: 'Registro promedio',
    averageMeaning: 'Desde el primer número hasta presionar Registrar',
    seconds: (seconds: number) => count(seconds, 'segundo', 'segundos'),
  },

  flyer: {
    title: 'Volante de los próximos días',
    noDays: 'Primero elija qué días abren. Está en Ajustes, en "Días y horas".',
    openSettings: 'Abrir Ajustes',
    which: '¿Qué días?',
    whichExplained: 'Quite los días en que no abren, como un día feriado.',
    place: '¿Dónde está la despensa?',
    placeHint: 'Se imprime en el volante. Por ejemplo, la dirección.',
    comeOn: 'Venga por alimentos cualquiera de estos días',
    hours: (from: string, to: string) => `De ${from} a ${to}`,
    print: 'Imprimir el volante',
    message: 'Versión corta, para un mensaje de texto',
    messageHint:
      'Este sitio nunca envía mensajes. Copie el texto y péguelo donde quiera.',
    text: (pantry: string, days: string, hours: string, place: string) =>
      `${pantry} abre ${days}. ${hours}.${place && ` ${place}`}`,
    copy: 'Copiar el texto',
    copied: 'Copiado',
    cannotCopy:
      'El navegador no permitió copiar. Seleccione el texto de arriba y cópielo.',
    noneLeft: 'Elija al menos un día.',
  },

  stock: {
    runningLow: (names: string) => `Se está acabando: ${names}`,
    low: 'Se está acabando',
    left: (amount: number) => `Quedan ${amount.toLocaleString('es-US')}`,
    none: 'Todavía no se cuenta nada. Agregue el primer artículo.',
    add: 'Agregar un artículo',
    itemName: '¿Qué es?',
    nameMissing: 'Escriba qué es.',
    nameTaken: 'Ese artículo ya está en la lista.',
    startWith: '¿Cuántos tiene ahora?',
    lowBelow: 'Avisarme cuando haya menos de',
    lowHint: 'Déjelo vacío si nunca quiere un aviso.',
    save: 'Guardar este artículo',
    saveChanges: 'Guardar cambios',
    howMany: '¿Cuántos?',
    cameIn: 'Entraron',
    wentOut: 'Salieron',
    needAmount: 'Escriba un número entero, como 12.',
    tooMany: (left: number) => `Solo quedan ${left.toLocaleString('es-US')}.`,
    history: 'Últimos cambios',
    movedIn: (amount: number) => `Entraron ${amount.toLocaleString('es-US')}`,
    movedOut: (amount: number) => `Salieron ${amount.toLocaleString('es-US')}`,
    change: 'Cambiar este artículo',
    remove: 'Dejar de contar este artículo',
    removeQuestion: (name: string) => `¿Dejar de contar ${name}?`,
    removeExplained:
      'Se quita de la lista, junto con todo lo que entró y salió. Esto no se puede deshacer.',
    yesRemove: 'Sí, quitarlo',
    keep: 'No, dejarlo',
    back: 'Volver a la lista',
  },

  camera: {
    title: 'Muestre la tarjeta a la cámara',
    hint: 'Mantenga las barras dentro del cuadro, derechas y sin moverlas.',
    back: 'Volver a los números',
    refused:
      'El navegador no permite que este sitio use la cámara. Permítalo en los ajustes del navegador o escriba el número.',
    none: 'No encontramos una cámara que funcione. Escriba el número.',
  },
} satisfies Words;
