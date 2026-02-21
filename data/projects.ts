export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  substackUrl: string;
  tags: string[];
  date: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Tu Primer Proyecto",
    description: "Descripción breve de tu proyecto de análisis de datos. El problema que resolviste y el impacto que generaste.",
    image: "/images/project-1.jpg",
    substackUrl: "https://tusubstack.substack.com/p/tu-primer-proyecto",
    tags: ["Python", "SQL", "Tableau"],
    date: "2025-01-15"
  },
  {
    id: 2,
    title: "Tu Segundo Proyecto",
    description: "Otro análisis de datos interesante. Muestra tus habilidades con diferentes herramientas y metodologías.",
    image: "/images/project-2.jpg",
    substackUrl: "https://tusubstack.substack.com/p/tu-segundo-proyecto",
    tags: ["Python", "Power BI", "Excel"],
    date: "2025-02-01"
  },
];

export const skills = [
  "Python",
  "SQL",
  "Tableau",
  "Power BI",
  "Excel",
  "Pandas",
  "NumPy",
  "Jupyter",
  "Git"
];

export const socialLinks = {
  linkedin: "https://linkedin.com/in/tu-perfil",
  github: "https://github.com/tu-usuario",
  email: "tu@email.com"
};
