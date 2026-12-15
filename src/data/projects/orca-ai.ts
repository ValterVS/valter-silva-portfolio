import type { Project } from "./types";

export const orcaAi: Project = {
  slug: "orca-ai",
  kind: "personal",
  visibility: "public",
  home: "list",
  authorship: "solo",
  category: { pt: "Backend · SaaS multiempresa", en: "Backend · Multi-tenant SaaS" },
  keyTechnologies: ["Java 25", "Spring Boot 4", "PostgreSQL", "Next.js"],
  title: "Orça Aí",
  description: {
    pt: "SaaS multiempresa para orçamentos e propostas de empresas de obras e reformas, com backend em Spring Boot.",
    en: "Multi-tenant SaaS for estimates and proposals for construction and renovation companies, with a Spring Boot backend.",
  },
  categories: ["backend", "fullstack"],
  status: "in-progress",
  state: {
    stage: "implemented",
    pending: {
      pt: ["Os módulos de orçamento e proposta ainda não foram implementados."],
      en: ["The estimate and proposal modules are not implemented yet."],
    },
  },
  featured: true,
  technologies: [
    "Java 25",
    "Spring Boot 4",
    "Spring Security",
    "Spring Session JDBC",
    "Spring Data JPA",
    "PostgreSQL",
    "Flyway",
    "Testcontainers",
    "Next.js",
    "TypeScript",
    "Vitest",
    "Docker Compose",
  ],
  github: "https://github.com/ValterVS/OrcaAi",
  details: {
    problem: {
      pt: "Empresas de obras e reformas precisam organizar clientes, orçamentos, propostas e serviços em um só lugar, com a equipe trabalhando sobre os mesmos dados.",
      en: "Construction and renovation companies need to keep customers, estimates, proposals and services in one place, with the whole team working on the same data.",
    },
    solution: {
      pt: "Uma plataforma SaaS em que cada empresa tem sua conta e sua equipe. A base atual cobre cadastro da empresa, autenticação, gestão de equipe e o primeiro módulo de negócio — clientes. Orçamentos e propostas são os próximos módulos.",
      en: "A SaaS platform where each company has its own account and team. The current foundation covers company signup, authentication, team management and the first business module — customers. Estimates and proposals are the next modules.",
    },
    architecture: {
      pt: [
        "Monólito modular em Spring Boot: identity, organizations, users, customers e team são pacotes com fronteiras claras, que se referenciam por ID e não por associação JPA.",
        "Multi-tenancy em banco compartilhado: a empresa vem apenas da sessão autenticada, o Hibernate filtra por @TenantId e o PostgreSQL aplica Row Level Security.",
        "Sessão no servidor com Spring Session JDBC em vez de JWT, cookies HttpOnly e proteção CSRF double-submit.",
        "O frontend Next.js fala só com a própria origem; /api é roteado ao backend, sem CORS. Erros seguem a RFC 9457 (problem+json).",
      ],
      en: [
        "Modular monolith in Spring Boot: identity, organizations, users, customers and team are packages with clear boundaries that reference each other by ID, not JPA associations.",
        "Shared-database multi-tenancy: the company comes only from the authenticated session, Hibernate filters by @TenantId and PostgreSQL enforces Row Level Security.",
        "Server-side sessions with Spring Session JDBC instead of JWT, HttpOnly cookies and double-submit CSRF protection.",
        "The Next.js frontend only talks to its own origin; /api is routed to the backend, with no CORS. Errors follow RFC 9457 (problem+json).",
      ],
    },
    features: {
      pt: [
        "Cadastro da empresa com usuário OWNER e confirmação de e-mail.",
        "Login, logout, recuperação e redefinição de senha com tokens de uso único.",
        "Equipe com convites, papéis OWNER / ADMIN / MEMBER, desativação e reativação de usuários.",
        "Clientes: cadastro, busca paginada, edição, arquivamento e restauração, com controle de concorrência via ETag e If-Match.",
        "Rate limit de login por endereço e por conta.",
      ],
      en: [
        "Company signup with an OWNER user and email verification.",
        "Login, logout, password recovery and reset with single-use tokens.",
        "Team management with invitations, OWNER / ADMIN / MEMBER roles, user deactivation and reactivation.",
        "Customers: create, paginated search, edit, archive and restore, with concurrency control through ETag and If-Match.",
        "Login rate limiting per address and per account.",
      ],
    },
    challenges: {
      pt: [
        "Garantir que uma empresa nunca acesse dados de outra, mesmo conhecendo o UUID exato do registro — coberto por testes de isolamento entre tenants.",
        "Tokens de e-mail de uso único sob concorrência: o consumo é um UPDATE … RETURNING atômico no PostgreSQL, testado com várias threads.",
        "Evitar enumeração de contas: cadastro e recuperação de senha respondem sempre da mesma forma, com o mesmo custo de BCrypt.",
        "Testes de integração contra um PostgreSQL real com Testcontainers e migrations versionadas com Flyway.",
      ],
      en: [
        "Making sure a company can never reach another company's data, even knowing the record's exact UUID — covered by cross-tenant isolation tests.",
        "Single-use email tokens under concurrency: consumption is an atomic UPDATE … RETURNING in PostgreSQL, tested with multiple threads.",
        "Preventing account enumeration: signup and password recovery always respond the same way, with the same BCrypt cost.",
        "Integration tests against a real PostgreSQL with Testcontainers and versioned migrations with Flyway.",
      ],
    },
    role: {
      pt: [
        "Modelagem do domínio e decisões de arquitetura: monólito modular e multi-tenancy.",
        "Backend em Spring Boot com autenticação, equipe e clientes, coberto por testes de integração.",
        "Frontend em Next.js e ambiente local com Docker Compose.",
      ],
      en: [
        "Domain modeling and architecture decisions: modular monolith and multi-tenancy.",
        "Spring Boot backend with authentication, team and customers, covered by integration tests.",
        "Next.js frontend and local environment with Docker Compose.",
      ],
    },
  },
};
