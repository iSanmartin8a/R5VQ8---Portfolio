import domingo from './images/domingo.jpg';
import forja from './images/forja.jpg';
import journalearn from './images/journalearn.jpg';
import kes from './images/kes.jpg';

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
    text: 'Un diario para practicar idiomas: escribes sobre tu día y una IA te corrige el texto, lo puntúa y te explica el porqué de cada cambio.',
    tech: 'TypeScript, React, Next.js, OpenAI',
    code: 'https://github.com/iSanmartin8a/T2RJB---Journalearn',
  },
  {
    name: 'Domingo', image: domingo, link: '/domingo', action: 'Ver Domingo',
    text: 'Un calendario para ver tu semana, tu mes o tu año de un vistazo, con las pelis que has visto, los libros que has leído y los domingos que te quedan.',
    tech: 'TypeScript, React, Supabase, PostgreSQL',
    code: 'https://github.com/iSanmartin8a/K4N8D---Domingo',
  },
  {
    name: 'Keep Eat Simple', image: kes, link: '/keepeatsimple', action: 'Ver Keep Eat Simple',
    text: 'Un planificador de comidas: organizas tu semana una vez y se repite sola hasta que la cambias. También te ayuda a hacer la lista de la compra.',
    tech: 'TypeScript, Angular, Node.js, Express, SQLite',
    code: 'https://github.com/iSanmartin8a/A2ESN---KES',
  },
];

export const WORK = [
  {
    company: 'Endalia', link: 'https://www.endalia.com', role: 'Desarrollador frontend', dates: 'Marzo 2026 – hoy',
    text: 'Desarrollo con Angular la interfaz de un software de recursos humanos, a partir de componentes y estilos propios de la empresa. También participo en las decisiones de negocio y de diseño que hay detrás de cada tarea del roadmap.',
    tech: 'Angular, Vitest, Azure, Scrum',
  },
  {
    company: 'K-Lagan', link: 'https://k-lagan.com/es/', role: 'Desarrollador fullstack', dates: 'Mayo 2024 – marzo 2026',
    text: 'Lideré el desarrollo de varias aplicaciones para un fabricante de prefabricados de hormigón: trazabilidad, laboratorio e inventario. Trabajé en todo el proceso, del diseño a la implementación, y creé una guía visual con componentes reutilizables para todas ellas.',
    tech: 'Angular, Ionic, C#, ASP.NET, SQL Server',
  },
  {
    company: 'NTT Data', link: 'https://es.nttdata.com', role: 'Desarrollador frontend', dates: 'Marzo 2023 – abril 2024',
    text: 'Para un cliente europeo, trabajé en la interfaz de una herramienta que detecta productos potencialmente peligrosos en tiendas online mediante machine learning. También participé en un proyecto interno: un gestor de credenciales basado en blockchain.',
    tech: 'Angular, React, Sass',
  },
  {
    company: 'Nervia', link: 'https://nerviatechnologies.info', role: 'Desarrollador fullstack, prácticas', dates: 'Marzo – junio 2018',
    text: 'Durante las prácticas desarrollé en solitario una aplicación para controlar el consumo de luz y agua en comunidades de vecinos, de la base de datos a la interfaz.',
    tech: 'C#, .NET',
  },
];

export const STUDIES = [
  { grade: 'Grado en Economía', place: 'Universidad de Zaragoza', year: '2023', thesis: 'Una aplicación de la teoría de juegos al estudio de la competencia imperfecta con delegación estratégica' },
  { grade: 'Desarrollo de Aplicaciones Web', place: 'CPIFP Los Enlaces', year: '2023', thesis: 'Portal web para la gestión de dietas y nutrición' },
  { grade: 'Desarrollo de Aplicaciones Multiplataforma', place: 'Salesianos Zaragoza', year: '2018', thesis: 'Portal web para la gestión de consumos en una comunidad de vecinos' },
];

export const STACK = [
  { area: 'Interfaz', items: 'React, Next.js, Angular, TypeScript, Tailwind, Sass' },
  { area: 'Servidor y datos', items: 'C#, .NET, SQL Server' },
  { area: 'Herramientas', items: 'Git, Azure DevOps, Vercel, Vitest, Cypress' },
  { area: 'Forma de trabajo', items: 'Agile, Scrum' },
];
