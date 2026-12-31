import forja from './images/forja.jpg';
import journalearn from './images/journalearn.jpg';

export const EMAIL = 'isanmartin8a@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/sanmartin8a/';

/** `code` solo si el repositorio es público: si no, el enlace da error a quien lo visite. */
export const PROJECTS: { name: string; image: string; link: string; action: string; text: string; tech: string; code?: string }[] = [
  {
    name: 'Forja', image: forja, link: '/forja', action: 'Ver Forja',
    text: 'Una aplicación para Mac y Windows que convierte tus entrenos de Hevy y Strava en un videojuego de rol, con niveles, atributos y misiones.',
    tech: 'TypeScript, React, Electron, Node.js',
    code: 'https://github.com/iSanmartin8a/YMT0N---Forja',
  },
  {
    name: 'Journalearn', image: journalearn, link: '/journalearn', action: 'Ver Journalearn',
    text: 'Un diario para practicar idiomas: escribes sobre tu día y una IA te corrige el texto, lo puntúa y te da consejos para mejorar.',
    tech: 'TypeScript, Next.js, Tailwind, OpenAI',
    code: 'https://github.com/iSanmartin8a/T2RJB---Journalearn',
  },
];

export const WORK = [
  {
    company: 'K-Lagan', link: 'https://k-lagan.com/es/', role: 'Desarrollador full stack', dates: 'Mayo 2024 – hoy',
    text: 'Lideré varios proyectos para un fabricante de prefabricados de hormigón: trazabilidad, gestión de laboratorio e inventario. También definí la guía visual común a todos ellos.',
    tech: 'C#, SQL Server, Angular, Ionic',
  },
  {
    company: 'NTT Data', link: 'https://es.nttdata.com', role: 'Desarrollador front end', dates: 'Marzo 2023 – abril 2024',
    text: 'Participé en proyectos internacionales, entre ellos un gestor de credenciales basado en blockchain y una plataforma que detecta productos potencialmente peligrosos en tiendas online.',
    tech: 'Angular, React, Sass',
  },
  {
    company: 'Nervia', link: 'https://nerviatechnologies.info', role: 'Desarrollador full stack, prácticas', dates: 'Marzo – junio 2018',
    text: 'Mi primera experiencia: una plataforma para gestionar el consumo de luz y agua en comunidades de vecinos, desde la base de datos hasta la interfaz.',
    tech: 'C#, .NET',
  },
];

export const STUDIES = [
  { grade: 'Grado en Economía', place: 'Universidad de Zaragoza', year: '2023', thesis: 'Teoría de juegos aplicada a la competencia imperfecta con delegación estratégica' },
  { grade: 'Desarrollo de Aplicaciones Web', place: 'CPIFP Los Enlaces', year: '2023', thesis: 'Portal web para la gestión de dietas y nutrición' },
  { grade: 'Desarrollo de Aplicaciones Multiplataforma', place: 'Salesianos Zaragoza', year: '2018', thesis: 'Portal web para la gestión de consumos en una comunidad de vecinos' },
];

export const STACK = [
  { area: 'Interfaz', items: 'React, Next.js, Angular, TypeScript, Tailwind, Sass' },
  { area: 'Servidor y datos', items: 'C#, .NET, SQL Server' },
  { area: 'Herramientas', items: 'Git, Azure DevOps, Vercel, Cypress' },
];
