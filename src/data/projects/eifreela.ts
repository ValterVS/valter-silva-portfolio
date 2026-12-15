import type { Project } from "./types";

export const eifreela: Project = {
  slug: "eifreela",
  kind: "personal",
  visibility: "public",
  home: "featured",
  category: { pt: "Backend · Produtividade", en: "Backend · Productivity" },
  keyTechnologies: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js"],
  title: "EiFreela",
  description: {
    pt: "Central para organizar oportunidades freelance, avaliar a compatibilidade de cada uma com um perfil e preparar propostas.",
    en: "A workspace to organize freelance opportunities, score how well each one fits a profile and prepare proposals.",
  },
  categories: ["backend", "fullstack", "ai"],
  status: "in-progress",
  technologies: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Testcontainers", "Next.js", "TypeScript", "Vitest", "GitHub Actions"],
  github: "https://github.com/ValterVS/EiFreela",
  evidence: ["43 testes de backend com PostgreSQL real", "10 testes de frontend", "CI no GitHub Actions"],
  details: {
    problem: {
      pt: "Oportunidades freelance chegam de várias plataformas, em formatos diferentes, e avaliar cada uma manualmente toma tempo.",
      en: "Freelance opportunities arrive from several platforms in different formats, and reviewing each one by hand takes time.",
    },
    features: {
      pt: [
        "Importação assistida de anúncios, com deduplicação e histórico.",
        "Pontuação de compatibilidade com critérios ponderados.",
        "Fila de revisão e CRM com quadro Kanban e tabela.",
        "Rascunho de proposta com IA, sempre revisado por uma pessoa antes do uso.",
        "Backup e restauração verificados em um banco separado.",
      ],
      en: [
        "Assisted listing import, with deduplication and history.",
        "Fit scoring with weighted criteria.",
        "Review queue and CRM with a Kanban board and a table view.",
        "AI-drafted proposals, always reviewed by a person before use.",
        "Backup and restore verified against a separate database.",
      ],
    },
    architecture: {
      pt: [
        "Backend em Java 21 e Spring Boot, com migrações versionadas pelo Flyway.",
        "Testes de integração contra um PostgreSQL real em contêiner, com Testcontainers.",
        "OpenAI e Telegram isolados atrás de interfaces, o que permite testar o fluxo inteiro com provedores simulados.",
      ],
      en: [
        "Java 21 and Spring Boot backend, with versioned migrations through Flyway.",
        "Integration tests against a real containerized PostgreSQL, using Testcontainers.",
        "OpenAI and Telegram isolated behind interfaces, so the whole flow can be tested with simulated providers.",
      ],
    },
    role: {
      pt: ["Projeto individual: arquitetura, backend, frontend e testes."],
      en: ["Solo project: architecture, backend, frontend and tests."],
    },
    limitations: {
      pt: [
        "Integrações com OpenAI e Telegram testadas apenas com provedores simulados.",
        "Coleta automática das plataformas desativada.",
        "Sem autenticação: pensado para uso local.",
      ],
      en: [
        "OpenAI and Telegram integrations tested only with simulated providers.",
        "Automatic collection from the platforms is disabled.",
        "No authentication: designed for local use.",
      ],
    },
  },
};
