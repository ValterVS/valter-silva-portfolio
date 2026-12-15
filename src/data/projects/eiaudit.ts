import type { Project } from "./types";

// Sem link do GitHub: a branch principal do repositório ainda não recebeu a implementação.
export const eiaudit: Project = {
  slug: "eiaudit",
  kind: "personal",
  visibility: "public",
  home: "featured",
  category: { pt: "Full-stack · Qualidade web", en: "Full stack · Web quality" },
  keyTechnologies: ["TypeScript", "Next.js", "PostgreSQL", "Playwright"],
  title: "EiAudit",
  description: {
    pt: "Plataforma de auditoria técnica de sites, com motor de análise isolado, histórico privado e relatórios em PDF.",
    en: "A technical website audit platform with an isolated analysis engine, private history and PDF reports.",
  },
  categories: ["fullstack", "ai"],
  status: "in-progress",
  technologies: ["TypeScript", "Next.js", "PostgreSQL", "Drizzle", "Better Auth", "Playwright", "PDFKit", "pnpm"],
  evidence: ["23 arquivos de teste", "CI no GitHub Actions", "Documentação de arquitetura"],
  details: {
    problem: {
      pt: "Avaliar a qualidade técnica de uma página exige reunir verificações dispersas e transformá-las em um relatório compreensível.",
      en: "Assessing a page's technical quality means gathering scattered checks and turning them into a report people can understand.",
    },
    features: {
      pt: [
        "Conta, login e histórico privado de auditorias.",
        "Motor de análise que executa um navegador em sandbox.",
        "Relatório técnico com exportação em PDF A4.",
        "Diagnóstico por IA opcional, identificado como simulado.",
      ],
      en: [
        "Account, login and a private audit history.",
        "Analysis engine that runs a sandboxed browser.",
        "Technical report with A4 PDF export.",
        "Optional AI diagnosis, clearly marked as simulated.",
      ],
    },
    architecture: {
      pt: [
        "Monorepo TypeScript com pnpm, separando a aplicação web do motor de análise.",
        "Navegador de análise executado em sandbox, sem acesso à internet.",
        "Filas separadas para a coleta técnica e para o diagnóstico.",
        "Autenticação com Better Auth e acesso ao banco com Drizzle.",
      ],
      en: [
        "TypeScript monorepo with pnpm, keeping the web app apart from the analysis engine.",
        "Analysis browser runs in a sandbox with no internet access.",
        "Separate queues for technical collection and for diagnosis.",
        "Authentication with Better Auth and database access through Drizzle.",
      ],
    },
    role: {
      pt: ["Projeto individual: arquitetura, aplicação web, motor de análise e testes."],
      en: ["Solo project: architecture, web app, analysis engine and tests."],
    },
    limitations: {
      pt: [
        "Por enquanto, as auditorias rodam apenas sobre páginas de teste incluídas no projeto.",
        "O diagnóstico por IA funciona em modo simulado.",
      ],
      en: [
        "For now, audits only run against test pages bundled with the project.",
        "The AI diagnosis runs in simulated mode.",
      ],
    },
  },
};
