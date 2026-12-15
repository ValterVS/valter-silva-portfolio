import type { Project } from "./types";

export const eiradar: Project = {
  slug: "eiradar",
  kind: "personal",
  visibility: "public",
  home: "list",
  authorship: "solo",
  category: { pt: "Dados · Mercado", en: "Data · Market" },
  keyTechnologies: ["Python", "FastAPI", "Next.js"],
  title: "EiRadar",
  description: {
    pt: "Inteligência comercial baseada em evidências. A fundação já tem conta, workspace e registro de evidências.",
    en: "Evidence-based market intelligence. The foundation already has accounts, workspaces and an evidence registry.",
  },
  categories: ["backend", "fullstack"],
  status: "in-progress",
  state: {
    stage: "implemented",
    pending: {
      pt: ["Ainda não há coleta real de dados."],
      en: ["There is no real data collection yet."],
    },
  },
  pendingLinks: {
    github: "https://github.com/ValterVS/EiRadar",
    reason: "A main só tem o commit inicial; a implementação está em PRs em rascunho.",
  },
  technologies: ["Python", "FastAPI", "PostgreSQL", "Next.js", "TypeScript"],
  evidence: ["12 arquivos de teste", "CI no GitHub Actions"],
  details: {
    features: {
      pt: ["Conta, perfil e workspace.", "Registro de evidências com governança das fontes."],
      en: ["Account, profile and workspace.", "Evidence registry with source governance."],
    },
  },
};
