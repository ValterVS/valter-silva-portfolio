import type { Project, ProjectScreenshot } from "./types";

// Capturas de uma instância local isolada, com dados fictícios (manifesto de 18/12/2026, branch fix/release-readiness).
const screenshots: ProjectScreenshot[] = [
  {
    src: "/projects/eifreela/01-opportunities.webp",
    width: 1440,
    height: 900,
    alt: {
      pt: "Lista de oportunidades filtrada em Aplicações web, com orçamento, compatibilidade e favoritos.",
      en: "Opportunity list filtered to web applications, showing budgets, fit scores and favorites.",
    },
    caption: {
      pt: "Compare oportunidades pelo orçamento e pela compatibilidade com o perfil.",
      en: "Compare opportunities by budget and fit with the professional profile.",
    },
  },
  {
    src: "/projects/eifreela/02-local-matching.webp",
    width: 1440,
    height: 900,
    alt: {
      pt: "Painel de análise local com nota, cobertura, requisitos e estimativas comerciais.",
      en: "Local analysis panel with a fit score, coverage, requirements and commercial estimates.",
    },
    caption: {
      pt: "A análise separa a nota de compatibilidade da cobertura dos dados e das condições confirmadas manualmente.",
      en: "The analysis separates the fit score from data coverage and manually confirmed terms.",
    },
  },
  {
    src: "/projects/eifreela/03-proposal-editor.webp",
    width: 1920,
    height: 1080,
    alt: {
      pt: "Editor de uma proposta aprovada internamente, com formulário e histórico de duas versões.",
      en: "Internally approved proposal in the editor, with its form and two-version history.",
    },
    caption: {
      pt: "Proposta fictícia redigida manualmente e aprovada para revisão interna, com histórico de versões.",
      en: "A fictional proposal written manually and approved for internal review, with its version history.",
    },
  },
  {
    src: "/projects/eifreela/04-application-kanban.webp",
    width: 1440,
    height: 900,
    alt: {
      pt: "Quadro escuro com cartões de candidaturas em análise, propostas preparadas, respostas e negociação.",
      en: "Dark Kanban board with applications under review, prepared proposals, replies and negotiation.",
    },
    caption: {
      pt: "Organize candidaturas por etapa e acompanhe as transições do funil.",
      en: "Organize applications by stage and track changes across the pipeline.",
    },
  },
  {
    src: "/projects/eifreela/05-commercial-indicators.webp",
    width: 1920,
    height: 1080,
    alt: {
      pt: "Painel com etapas do funil, taxas de resposta e contratação e valores por moeda.",
      en: "Dashboard showing pipeline stages, response and hiring rates, and contract values by currency.",
    },
    caption: {
      pt: "O funil calcula taxas e valores a partir dos eventos fictícios registrados na demonstração.",
      en: "The dashboard calculates rates and values from fictional events recorded in the demo.",
    },
  },
  {
    src: "/projects/eifreela/06-market-insights.webp",
    width: 1920,
    height: 1080,
    alt: {
      pt: "Painel da amostra local com contagem de oportunidades e categorias e tecnologias recorrentes.",
      en: "Local sample dashboard showing opportunity counts and recurring categories and technologies.",
    },
    caption: {
      pt: "A aplicação identifica tecnologias e categorias na amostra fictícia importada.",
      en: "The application identifies technologies and categories in the imported fictional sample.",
    },
  },
  {
    src: "/projects/eifreela/07-mobile-overview.webp",
    width: 390,
    height: 844,
    alt: {
      pt: "Visão geral em tema escuro no celular, com indicadores, atalhos e importações recentes.",
      en: "Dark-theme mobile overview showing key counts, shortcuts and recent imports.",
    },
    caption: {
      pt: "A visão geral responsiva reúne atalhos e o andamento da prospecção em uma tela de celular.",
      en: "The responsive overview brings shortcuts and prospecting activity together on a phone screen.",
    },
  },
];

export const eifreela: Project = {
  slug: "eifreela",
  kind: "personal",
  visibility: "public",
  authorship: "solo",
  category: { pt: "Backend · Full-stack", en: "Backend · Full stack" },
  keyTechnologies: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js"],
  title: "EiFreela",
  description: {
    pt: "Central pessoal que reúne oportunidades freelance, compara os requisitos com o perfil profissional e acompanha propostas e candidaturas até o fechamento.",
    en: "A personal workspace that organizes freelance opportunities, compares requirements with a professional profile and tracks proposals and applications through to closing.",
  },
  state: {
    stage: "validated-locally",
    validation: {
      pt: [
        "45 testes de backend com JUnit, MockMvc e PostgreSQL real (Testcontainers).",
        "Testes de frontend com Vitest e integração contínua no GitHub Actions.",
        "Fluxos executados com Docker Compose, PostgreSQL e navegador reais.",
        "Integração real com a API da OpenAI testada com dados sintéticos, aprovada com ressalva editorial.",
      ],
      en: [
        "45 backend tests with JUnit, MockMvc and a real PostgreSQL (Testcontainers).",
        "Frontend tests with Vitest and continuous integration on GitHub Actions.",
        "Flows run with Docker Compose, PostgreSQL and a real browser.",
        "Real OpenAI API integration tested with synthetic data, approved with editorial caveats.",
      ],
    },
    pending: {
      pt: [
        "Geração de propostas com IA ainda sem homologação comercial em todos os cenários.",
        "Notificações por Telegram aguardando homologação real.",
        "Coleta automática de plataformas freelance depende de um mecanismo autorizado.",
        "Uso local, sem autenticação: não é um serviço público.",
      ],
      en: [
        "AI proposal generation not yet commercially validated for every scenario.",
        "Telegram notifications awaiting real-world validation.",
        "Automatic collection from freelance platforms depends on an authorized mechanism.",
        "Local use, without authentication: not a public service.",
      ],
    },
  },
  technologies: ["Java 21", "Spring Boot", "Maven", "PostgreSQL 17", "Flyway", "Testcontainers", "Next.js", "React", "TypeScript", "Docker Compose"],
  github: "https://github.com/ValterVS/EiFreela",
  // A main (PRs #1 a #3) ainda não tem o Kanban, os indicadores e a IA das capturas.
  githubBranch: "fix/release-readiness",
  screenshots,
  galleryNote: {
    pt: "Capturas de uma instância local isolada. Oportunidades, perfil, propostas e eventos comerciais são fictícios; os cálculos e as telas são reais. OpenAI e Telegram ficaram desabilitados.",
    en: "Captured on an isolated local instance. Opportunities, profile, proposals and sales events are fictional; the calculations and screens are real. OpenAI and Telegram were disabled.",
  },
  evidence: [
    "Material de 18/12/2026: 45 testes de backend após o ajuste editorial; fluxos com Docker Compose, PostgreSQL e Chrome reais.",
    "Integração OpenAI Responses homologada anteriormente com dados sintéticos, com ressalva editorial.",
    "Capturas da branch fix/release-readiness (PR #5, rascunho); a main tem os PRs #1 a #3.",
  ],
  details: {
    overview: {
      pt: "O EiFreela é uma central para quem trabalha como freelancer: reúne os anúncios de interesse, mostra quais combinam com o perfil profissional e acompanha cada oportunidade da análise à proposta e ao fechamento.",
      en: "EiFreela is a workspace for freelancers: it gathers listings of interest, shows which ones fit the professional profile and follows each opportunity from analysis to proposal and closing.",
    },
    problem: {
      pt: "Anúncios dispersos, requisitos incompletos e negociações registradas em ferramentas diferentes dificultam priorizar oportunidades e acompanhar retornos.",
      en: "Scattered listings, incomplete requirements and negotiations kept in different tools make it hard to prioritize opportunities and follow up.",
    },
    solution: {
      pt: "Os anúncios fornecidos pelo usuário são importados, deduplicados e versionados; cada oportunidade é ligada à análise de compatibilidade, à proposta e ao acompanhamento comercial.",
      en: "Listings provided by the user are imported, deduplicated and versioned; each opportunity is linked to its fit analysis, proposal and sales follow-up.",
    },
    features: {
      pt: [
        "Importação assistida de oportunidades, com deduplicação, filtros, favoritos e histórico de alterações do anúncio.",
        "Análise local de compatibilidade com o perfil e o portfólio, com nota, cobertura e requisitos a confirmar.",
        "Gestão de propostas com editor, versões e aprovação interna; planejamento com IA opcional, sempre revisado.",
        "CRM de candidaturas em tabela e Kanban, com histórico de transições, lembretes e notificações internas.",
        "Indicadores de conversão e valores por moeda, e análise de tecnologias e categorias da amostra registrada.",
      ],
      en: [
        "Assisted opportunity import, with deduplication, filters, favorites and listing change history.",
        "Local fit analysis against the profile and portfolio, with a score, coverage and requirements to confirm.",
        "Proposal management with an editor, versions and internal approval; optional AI planning, always reviewed.",
        "Application CRM as a table and a Kanban board, with transition history, reminders and in-app notifications.",
        "Conversion metrics and values by currency, plus technology and category insights from the recorded sample.",
      ],
    },
    architecture: {
      pt: [
        "API REST em Java 21 e Spring Boot, modular por domínio, com frontend Next.js e PostgreSQL versionado por migrações Flyway.",
        "Identidade e histórico: a ingestão normaliza a URL, identifica a oportunidade por fonte e grava uma nova versão quando o anúncio muda.",
        "Compatibilidade explicável: a nota fica separada da cobertura dos fatores avaliados, e orçamentos em moedas diferentes não se misturam.",
        "Revisão humana: a saída da IA é validada e o rascunho é montado só com itens autorizados; aprovar e registrar o envio são ações explícitas.",
        "Operação confiável: controle de revisão contra sobrescritas concorrentes e fila persistente que distingue falhas recuperáveis de entregas incertas.",
      ],
      en: [
        "Java 21 and Spring Boot REST API, organized by domain, with a Next.js frontend and PostgreSQL versioned through Flyway migrations.",
        "Identity and history: ingestion normalizes the URL, identifies the opportunity per source and stores a new version when the listing changes.",
        "Explainable fit: the score is kept apart from the coverage of evaluated factors, and budgets in different currencies never mix.",
        "Human review: AI output is validated and drafts are built only from authorized items; approving and recording a submission are explicit actions.",
        "Reliable operation: revision checks prevent concurrent overwrites, and a persistent queue tells recoverable failures from uncertain deliveries.",
      ],
    },
    challenges: {
      pt: [
        "Deduplicar anúncios sem perder o histórico de alterações.",
        "Interpretar campos ausentes sem gerar falsa confiança na análise.",
        "Manter análise, rascunhos e eventos comerciais consistentes entre si.",
      ],
      en: [
        "Deduplicating listings without losing their change history.",
        "Handling missing fields without creating false confidence in the analysis.",
        "Keeping analysis, drafts and sales events consistent with each other.",
      ],
    },
    role: {
      pt: [
        "Definição do produto e do fluxo de prospecção.",
        "Arquitetura e desenvolvimento full-stack, com apoio de ferramentas de programação assistida por IA.",
        "Testes e condução da homologação local.",
      ],
      en: [
        "Product definition and prospecting workflow.",
        "Architecture and full-stack development, supported by AI-assisted programming tools.",
        "Testing and local acceptance validation.",
      ],
    },
  },
};
