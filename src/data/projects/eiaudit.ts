import type { Project } from "./types";

export const eiaudit: Project = {
  slug: "eiaudit",
  kind: "personal",
  visibility: "public",
  home: "featured",
  order: 3,
  authorship: "solo",
  category: { pt: "Full-stack · Qualidade web", en: "Full stack · Web quality" },
  keyTechnologies: ["TypeScript", "Next.js", "PostgreSQL", "Playwright"],
  title: "EiAudit",
  description: {
    pt: "Analisa a qualidade técnica de páginas web e transforma verificações dispersas em um relatório claro, com exportação em PDF.",
    en: "Analyzes the technical quality of web pages and turns scattered checks into a clear report, with PDF export.",
  },
  categories: ["fullstack", "ai"],
  status: "in-progress",
  state: {
    stage: "validated-locally",
    validation: {
      pt: ["23 arquivos de testes automatizados", "Integração contínua no GitHub Actions", "Documentação de arquitetura"],
      en: ["23 automated test files", "Continuous integration on GitHub Actions", "Architecture documentation"],
    },
    pending: {
      pt: [
        "Auditorias executadas apenas sobre páginas de teste incluídas no projeto.",
        "Diagnóstico por IA validado apenas offline, com respostas simuladas.",
      ],
      en: [
        "Audits run only against test pages bundled with the project.",
        "AI diagnosis validated offline only, with simulated responses.",
      ],
    },
  },
  technologies: ["TypeScript", "Next.js", "PostgreSQL", "Drizzle", "Better Auth", "Playwright"],
  pendingLinks: {
    github: "https://github.com/ValterVS/EiAudit",
    reason: "A main só tem o commit inicial; a implementação está em PRs em rascunho (#1 a #3).",
  },
  evidence: ["23 arquivos de teste", "CI no GitHub Actions", "Documentação de arquitetura"],
  details: {
    overview: {
      pt: "O EiAudit verifica aspectos técnicos de uma página web e apresenta o resultado em um relatório fácil de entender, que pode ser guardado no histórico da conta e exportado em PDF.",
      en: "EiAudit checks technical aspects of a web page and presents the result in an easy-to-read report that is kept in the account's history and can be exported as a PDF.",
    },
    problem: {
      pt: "Avaliar a qualidade técnica de uma página exige reunir verificações dispersas e transformá-las em algo compreensível para quem vai agir sobre o resultado.",
      en: "Assessing a page's technical quality means gathering scattered checks and turning them into something the people acting on the result can understand.",
    },
    solution: {
      pt: "Um motor de análise isolado executa a página em um navegador controlado; a aplicação web organiza os resultados em relatórios privados por conta.",
      en: "An isolated analysis engine runs the page in a controlled browser; the web app organizes the results into private, per-account reports.",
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
        "Segurança: o navegador de análise roda em sandbox, sem acesso à internet.",
        "Filas separadas para a coleta técnica e para o diagnóstico, para que uma etapa lenta não trave a outra.",
        "Autenticação com Better Auth e acesso ao banco tipado com Drizzle.",
      ],
      en: [
        "TypeScript monorepo with pnpm, keeping the web app apart from the analysis engine.",
        "Security: the analysis browser runs in a sandbox with no internet access.",
        "Separate queues for technical collection and diagnosis, so a slow step doesn't block the other.",
        "Authentication with Better Auth and typed database access with Drizzle.",
      ],
    },
    role: {
      pt: ["Arquitetura, aplicação web, motor de análise e testes."],
      en: ["Architecture, web app, analysis engine and tests."],
    },
  },
};
