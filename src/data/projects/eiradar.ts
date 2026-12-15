import type { Project } from "./types";

// Sem link do GitHub: a branch principal do repositório ainda não recebeu a implementação.
export const eiradar: Project = {
  slug: "eiradar",
  kind: "personal",
  visibility: "public",
  home: "list",
  category: { pt: "Dados · Mercado", en: "Data · Market" },
  keyTechnologies: ["Python", "FastAPI", "Next.js"],
  title: "EiRadar",
  description: {
    pt: "Inteligência comercial baseada em evidências. A fundação já tem conta, workspace e registro de evidências.",
    en: "Evidence-based market intelligence. The foundation already has accounts, workspaces and an evidence registry.",
  },
  categories: ["backend", "fullstack"],
  status: "in-progress",
  technologies: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript"],
  evidence: ["12 arquivos de teste", "CI no GitHub Actions"],
  details: {
    features: {
      pt: ["Conta, perfil e workspace.", "Registro de evidências com governança das fontes."],
      en: ["Account, profile and workspace.", "Evidence registry with source governance."],
    },
    role: {
      pt: ["Projeto individual."],
      en: ["Solo project."],
    },
    limitations: {
      pt: ["Ainda não há coleta real de dados."],
      en: ["There is no real data collection yet."],
    },
  },
};
