import type { Project } from "./types";

// Sem link do GitHub: a branch principal do repositório ainda não recebeu a implementação.
export const eifounder: Project = {
  slug: "eifounder",
  kind: "personal",
  visibility: "public",
  home: "featured",
  category: { pt: "Produto · Negócios", en: "Product · Business" },
  keyTechnologies: ["Python", "FastAPI", "PostgreSQL", "Next.js"],
  title: "EiFounder",
  description: {
    pt: "Workspace para estruturar, pesquisar e planejar ideias de negócio em um só lugar.",
    en: "A workspace to structure, research and plan business ideas in one place.",
  },
  categories: ["fullstack", "ai"],
  status: "in-progress",
  technologies: ["Python", "FastAPI", "Alembic", "PostgreSQL", "Next.js", "TypeScript"],
  evidence: ["18 arquivos de teste", "CI no GitHub Actions", "Guia de operação"],
  details: {
    problem: {
      pt: "Quem está começando um negócio costuma manter planejamento, pesquisa e números em documentos separados.",
      en: "People starting a business usually keep planning, research and numbers in separate documents.",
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
        "Integrações externas desativadas por padrão até serem homologadas.",
        "Exportação com manifesto e checksums para conferir a integridade do pacote.",
      ],
      en: [
        "FastAPI backend with Alembic migrations, separate from the Next.js frontend.",
        "External integrations disabled by default until they are validated.",
        "Export with a manifest and checksums to verify the package's integrity.",
      ],
    },
    role: {
      pt: ["Projeto individual: backend, frontend e testes."],
      en: ["Solo project: backend, frontend and tests."],
    },
    limitations: {
      pt: ["Integração com a OpenAI ainda não homologada.", "Pesquisa externa e recursos de voz desativados."],
      en: ["OpenAI integration not validated yet.", "External research and voice features are disabled."],
    },
  },
};
