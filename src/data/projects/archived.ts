import type { Project } from "./types";

// Projetos antigos sem página própria: só aparecem na versão antiga do site (/v1).
export const archivedProjects: Project[] = [
  {
    slug: "forest-of-the-fallen",
    kind: "academic",
    visibility: "public",
    title: "Forest of the Fallen",
    description: {
      pt: "Jogo 3D low-poly de ação e sobrevivência feito em Unity para uma disciplina da faculdade, com combate, inimigos com IA e animações.",
      en: "Low-poly 3D action/survival game built in Unity for a college course, with combat, AI-driven enemies and animations.",
    },
    categories: ["games", "academic"],
    status: "in-progress",
    featured: true,
    technologies: ["Unity"],
  },
  {
    slug: "pro-ai-proposals",
    kind: "personal",
    visibility: "public",
    title: "Pro AI Proposals",
    description: {
      pt: "Projeto na área de inteligência artificial. Os detalhes serão publicados junto com o repositório.",
      en: "Artificial intelligence project. Details will be published along with the repository.",
    },
    categories: ["ai"],
    featured: true,
    technologies: [],
  },
  {
    slug: "tcg-campeoes",
    kind: "personal",
    visibility: "public",
    title: "TCG Campeões",
    description: {
      pt: "Projeto em desenvolvimento. Os detalhes serão publicados junto com o repositório.",
      en: "Project in development. Details will be published along with the repository.",
    },
    categories: [],
    status: "in-progress",
    featured: true,
    technologies: [],
  },
];
