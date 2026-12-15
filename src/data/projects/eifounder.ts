import type { Project } from "./types";

export const eifounder: Project = {
  slug: "eifounder",
  kind: "personal",
  visibility: "public",
  home: "featured",
  order: 4,
  authorship: "solo",
  category: { pt: "Produto · Negócios", en: "Product · Business" },
  keyTechnologies: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
  title: "EiFounder",
  description: {
    pt: "Workspace para tirar ideias de negócio do papel: planejamento, pesquisa e validação no mesmo lugar, em vez de documentos espalhados.",
    en: "A workspace to get business ideas off the ground: planning, research and validation in one place instead of scattered documents.",
  },
  categories: ["fullstack", "ai"],
  status: "in-progress",
  state: {
    stage: "validated-locally",
    validation: {
      pt: ["18 arquivos de testes automatizados", "Integração contínua no GitHub Actions", "Guia de operação"],
      en: ["18 automated test files", "Continuous integration on GitHub Actions", "Operations guide"],
    },
    pending: {
      pt: ["Integração com a OpenAI ainda não homologada.", "Pesquisa externa e recursos de voz desativados."],
      en: ["OpenAI integration not validated yet.", "External research and voice features are disabled."],
    },
  },
  technologies: ["Python", "FastAPI", "Alembic", "PostgreSQL", "Next.js", "TypeScript"],
  pendingLinks: {
    github: "https://github.com/ValterVS/EiFounder",
    reason: "A main só tem o commit inicial; a implementação está em PRs em rascunho (#1 a #5).",
  },
  evidence: ["18 arquivos de teste", "CI no GitHub Actions", "Guia de operação"],
  details: {
    overview: {
      pt: "O EiFounder ajuda quem está começando um negócio a organizar a ideia: o planejamento, a pesquisa de mercado e a validação ficam no mesmo espaço de trabalho, e tudo pode ser exportado.",
      en: "EiFounder helps people starting a business organize the idea: planning, market research and validation live in the same workspace, and everything can be exported.",
    },
    problem: {
      pt: "Quem está começando um negócio costuma manter planejamento, pesquisa e números em documentos separados, difíceis de manter coerentes.",
      en: "People starting a business usually keep planning, research and numbers in separate documents that are hard to keep consistent.",
    },
    solution: {
      pt: "Um workspace com conta própria, em que cada negócio reúne visão geral, planejamento e resultados de pesquisa, com exportação verificável.",
      en: "A workspace with its own account, where each business gathers an overview, planning and research results, with a verifiable export.",
    },
    features: {
      pt: [
        "Conta, sessão e negócios salvos.",
        "Planejamento e visão geral editáveis.",
        "Pesquisa e validação com resultados registrados manualmente.",
        "Exportação de um pacote ZIP com manifesto e checksums.",
        "Interface em português e inglês.",
      ],
      en: [
        "Account, session and saved businesses.",
        "Editable planning and overview.",
        "Research and validation with manually recorded results.",
        "Export to a ZIP package with a manifest and checksums.",
        "Interface in Portuguese and English.",
      ],
    },
    architecture: {
      pt: [
        "Backend em FastAPI com migrações Alembic, separado do frontend em Next.js.",
        "Integrações externas desativadas por padrão até serem homologadas, para o produto nunca depender de um serviço não validado.",
        "Exportação com manifesto e checksums, que permite conferir a integridade do pacote.",
      ],
      en: [
        "FastAPI backend with Alembic migrations, separate from the Next.js frontend.",
        "External integrations disabled by default until validated, so the product never depends on an unverified service.",
        "Export with a manifest and checksums, so the package's integrity can be checked.",
      ],
    },
    role: {
      pt: ["Backend, frontend e testes."],
      en: ["Backend, frontend and tests."],
    },
  },
};
