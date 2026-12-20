import type { Project } from "./types";

/*
 * Conteúdo interno, pendente de aprovação (visibility: "draft"). Nada daqui é publicado:
 * não aparece na home, não gera página e não entra no sitemap.
 *
 * - EiTrade: repositório privado ainda não revisado. A falta de acesso não indica menor
 *   maturidade; o conteúdo entra quando os materiais forem fornecidos e revisados.
 * - PLN COVID-19: projeto acadêmico em equipe; a participação individual ainda precisa ser descrita.
 * O que falta para publicar cada um está em docs/content.md.
 */
export const draftProjects: Project[] = [
  {
    slug: "eitrade",
    kind: "personal",
    visibility: "draft",
    authorship: "solo",
    title: "EiTrade",
    description: {
      pt: "Plataforma de inteligência financeira com indicadores, fundamentos, notícias e grafos.",
      en: "Financial intelligence platform with indicators, fundamentals, news and graphs.",
    },
    technologies: [],
  },
  {
    slug: "pln-covid",
    kind: "team",
    visibility: "draft",
    authorship: "team",
    title: "PLN COVID-19",
    description: {
      pt: "Plataforma acadêmica de mineração de texto sobre a pandemia, desenvolvida em equipe.",
      en: "Academic text-mining platform about the pandemic, built by a team.",
    },
    technologies: ["Next.js", "Spring Boot", "FastAPI"],
    github: "https://github.com/gabrielcyber47/PLN_COVID_TEAM",
  },
];
