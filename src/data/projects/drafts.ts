import type { Project } from "./types";

/*
 * Conteúdo interno, pendente de aprovação (visibility: "draft"). Nada daqui é publicado:
 * não aparece na home, não gera página e não entra no sitemap.
 *
 * - EiTrade e AiPulse: repositórios privados ainda não revisados. A falta de acesso não indica
 *   menor maturidade; o conteúdo entra quando as evidências forem revisadas.
 * - PLN COVID-19: projeto acadêmico em equipe; a participação individual ainda precisa ser descrita.
 * O que falta para publicar cada um está em docs/content.md.
 */
export const draftProjects: Project[] = [
  {
    slug: "eitrade",
    kind: "personal",
    visibility: "draft",
    home: "featured",
    order: 5,
    authorship: "solo",
    title: "EiTrade",
    description: {
      pt: "Plataforma de inteligência financeira com indicadores, fundamentos, notícias e grafos.",
      en: "Financial intelligence platform with indicators, fundamentals, news and graphs.",
    },
    categories: ["fullstack", "ai"],
    technologies: [],
  },
  {
    slug: "aipulse",
    kind: "personal",
    visibility: "draft",
    home: "featured",
    order: 6,
    authorship: "solo",
    title: "AiPulse",
    description: {
      pt: "Aplicação desktop para Windows que monitora ferramentas de IA, com widget e integrações locais.",
      en: "Windows desktop app that monitors AI tools, with a widget and local integrations.",
    },
    categories: ["ai"],
    technologies: [],
  },
  {
    slug: "pln-covid",
    kind: "team",
    visibility: "draft",
    authorship: "team",
    home: "list",
    title: "PLN COVID-19",
    description: {
      pt: "Plataforma acadêmica de mineração de texto sobre a pandemia, desenvolvida em equipe.",
      en: "Academic text-mining platform about the pandemic, built by a team.",
    },
    categories: ["academic"],
    technologies: ["Next.js", "Spring Boot", "FastAPI"],
    github: "https://github.com/gabrielcyber47/PLN_COVID_TEAM",
  },
];
