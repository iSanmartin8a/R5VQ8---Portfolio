// types.ts

export type Study = {
  grade: string;
  type: string;
  location: string;
  city: string;
  image: string;
  hover: string;
};

export type Work = {
  company: string;
  contract: string;
  position: string;
  type: string;
  city: string;
  image: string;
  start: string;
  end: string;
  caption: string;
  link: string;
};

export type Project = {
  title?: string;
  subtitle?: string;
  caption?: string;
  image?: string;
  link?: string;
  blocked: boolean;
};

export type Section =
  | { title: "General" }
  | { title: "Proyectos" }
  | { title: "Estudios"; icon: string; items: Study[] }
  | { title: "Experiencia"; icon: string; items: Work[] };

export type Data = {
  name: string;
  profession: string;
  description: string;
  email: string;
  sections: Section[];
};