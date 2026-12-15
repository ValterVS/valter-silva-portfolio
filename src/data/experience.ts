import type { Localized } from "@/i18n/config";

export type Experience = {
  // Empresa ou forma de atuação (no caso do trabalho autônomo)
  company: Localized;
  role: Localized;
  // Versão curta para a síntese da apresentação (ao lado do nome, na home).
  short: { org: Localized; role: Localized };
  kind: "development" | "support";
  client?: string;
  // Formato AAAA-MM. Sem start confirmado, a data não aparece; sem end, é a atuação atual.
  start?: string;
  end?: string;
  period: Localized;
  summary: Localized;
  highlights: Localized<string[]>;
  // Mostra o link para a seção de trabalhos para clientes.
  seeClients?: boolean;
  // Usadas só na versão antiga (/v1). Apenas tecnologias confirmadas.
  tags: string[];
};

// Experiências profissionais, da mais recente para a mais antiga.
// Não inclua cargos, tecnologias ou responsabilidades que não estejam confirmados.
export const experience: Experience[] = [
  {
    company: { pt: "Autônomo", en: "Self-employed" },
    role: { pt: "Desenvolvedor freelancer", en: "Freelance developer" },
    short: { org: { pt: "Freelancer", en: "Freelancer" }, role: { pt: "Desenvolvimento de Software", en: "Software development" } },
    kind: "development",
    period: { pt: "Atual", en: "Current" },
    // Sem data de início, clientes, resultados ou tecnologias específicas: não confirmados.
    // O detalhe dos trabalhos fica na seção "Trabalhos para clientes" (src/data/clients.ts).
    summary: {
      pt: "Desenvolvimento sob demanda para clientes, com trabalhos remunerados já entregues: um mini ERP para um mercado local, configuração e ajustes de lojas Shopify e landing pages, entre outros.",
      en: "On-demand development for paying clients, with work already delivered: a small ERP for a local grocery store, Shopify store setup and adjustments, and landing pages, among others.",
    },
    highlights: { pt: [], en: [] },
    seeClients: true,
    tags: [],
  },
  {
    company: { pt: "Solutis", en: "Solutis" },
    role: { pt: "Analista de Suporte Técnico N2", en: "Technical Support Analyst (Level 2)" },
    short: { org: { pt: "Solutis · Sabesp", en: "Solutis · Sabesp" }, role: { pt: "Suporte Técnico N2", en: "Level 2 technical support" } },
    kind: "support",
    client: "Sabesp",
    start: "2026-01",
    end: "2026-06",
    period: {
      pt: "Janeiro de 2026 — Junho de 2026",
      en: "January 2026 — June 2026",
    },
    summary: {
      pt: "Suporte técnico de nível 2 às unidades da Sabesp atendidas pela Solutis, em campo e a distância, com autonomia para diagnosticar e resolver problemas no próprio local.",
      en: "Level 2 technical support for the Sabesp sites served by Solutis, on site and remotely, working independently to diagnose and solve problems on the spot.",
    },
    highlights: {
      pt: [
        "Atendimento presencial e remoto a 84 unidades, com deslocamentos em um raio aproximado de 200 km da sede.",
        "Diagnóstico e resolução de problemas em computadores e sistemas.",
        "Manutenção, configuração e ajustes de equipamentos e software.",
        "Atendimento de chamados e resolução de incidentes.",
      ],
      en: [
        "On-site and remote support for 84 sites, traveling within a radius of roughly 200 km from the base.",
        "Diagnosing and solving problems in computers and systems.",
        "Maintaining, configuring and adjusting equipment and software.",
        "Handling support tickets and resolving incidents.",
      ],
    },
    tags: ["IT Support", "Troubleshooting", "Incident Management"],
  },
  {
    company: { pt: "Linx", en: "Linx" },
    // Título oficial do cargo não confirmado: descrição da atuação.
    role: { pt: "Desenvolvimento e suporte", en: "Development and support" },
    short: { org: { pt: "Linx", en: "Linx" }, role: { pt: "Desenvolvimento e suporte", en: "Development and support" } },
    kind: "development",
    start: "2025-09",
    end: "2025-11",
    period: {
      pt: "Setembro de 2025 — Novembro de 2025",
      en: "September 2025 — November 2025",
    },
    summary: {
      pt: "Primeira experiência em uma empresa de software, trabalhando com JavaScript, no atendimento de chamados e no apoio às demandas de software.",
      en: "First experience at a software company, working with JavaScript, handling support tickets and helping with software requests.",
    },
    highlights: { pt: [], en: [] },
    tags: ["JavaScript"],
  },
];
