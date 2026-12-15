import type { Project } from "./types";

export const eifreela: Project = {
  slug: "eifreela",
  kind: "personal",
  visibility: "public",
  home: "featured",
  order: 1,
  authorship: "solo",
  category: { pt: "Backend · Produtividade", en: "Backend · Productivity" },
  keyTechnologies: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js"],
  title: "EiFreela",
  description: {
    pt: "Reúne oportunidades freelance de várias plataformas e indica quais combinam com o perfil, para decidir onde vale a pena enviar uma proposta.",
    en: "Brings freelance opportunities from several platforms together and shows which ones fit a profile, to decide where a proposal is worth sending.",
  },
  categories: ["backend", "fullstack", "ai"],
  status: "in-progress",
  state: {
    stage: "validated-locally",
    validation: {
      pt: ["43 testes de backend contra PostgreSQL real", "10 testes de frontend", "Integração contínua no GitHub Actions"],
      en: ["43 backend tests against a real PostgreSQL", "10 frontend tests", "Continuous integration on GitHub Actions"],
    },
    pending: {
      pt: [
        "Integrações com OpenAI e Telegram validadas apenas offline, com provedores simulados.",
        "Coleta automática das plataformas desativada.",
        "Sem autenticação: pensado para uso local.",
      ],
      en: [
        "OpenAI and Telegram integrations validated offline only, with simulated providers.",
        "Automatic collection from the platforms is disabled.",
        "No authentication: designed for local use.",
      ],
    },
  },
  technologies: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Testcontainers", "Next.js", "TypeScript"],
  pendingLinks: {
    github: "https://github.com/ValterVS/EiFreela",
    reason: "A main ainda não tem as etapas apresentadas aqui (PRs #4 e #5 em rascunho).",
  },
  evidence: ["43 testes de backend com PostgreSQL real", "10 testes de frontend", "CI no GitHub Actions"],
  details: {
    overview: {
      pt: "O EiFreela é uma central para quem trabalha como freelancer: junta em um só lugar as oportunidades encontradas em diferentes plataformas, mostra quais combinam mais com o perfil do profissional e acompanha cada uma até o envio da proposta.",
      en: "EiFreela is a hub for freelancers: it gathers opportunities found on different platforms in one place, shows which ones best fit the professional's profile and tracks each one until the proposal is sent.",
    },
    problem: {
      pt: "Oportunidades freelance chegam de várias plataformas, em formatos diferentes, e avaliar cada uma manualmente toma tempo.",
      en: "Freelance opportunities arrive from several platforms in different formats, and reviewing each one by hand takes time.",
    },
    solution: {
      pt: "Os anúncios são importados e deduplicados, recebem uma pontuação de compatibilidade com critérios ponderados e seguem por um CRM, da triagem à proposta.",
      en: "Listings are imported and deduplicated, get a fit score based on weighted criteria and move through a CRM, from triage to proposal.",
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
        "Backend em Java 21 e Spring Boot, com o esquema do banco versionado em migrações Flyway.",
        "Testes de integração contra um PostgreSQL real em contêiner (Testcontainers), não contra um banco em memória.",
        "OpenAI e Telegram isolados atrás de interfaces, para testar o fluxo inteiro com provedores simulados e trocar de fornecedor sem mexer nas regras de negócio.",
        "A IA só sugere: nenhuma proposta é usada sem revisão humana.",
      ],
      en: [
        "Java 21 and Spring Boot backend, with the database schema versioned in Flyway migrations.",
        "Integration tests against a real containerized PostgreSQL (Testcontainers), not an in-memory database.",
        "OpenAI and Telegram isolated behind interfaces, so the whole flow can be tested with simulated providers and vendors can change without touching business rules.",
        "The AI only suggests: no proposal is used without human review.",
      ],
    },
    role: {
      pt: ["Arquitetura, backend, frontend e testes."],
      en: ["Architecture, backend, frontend and tests."],
    },
  },
};
