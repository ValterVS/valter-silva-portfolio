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
    summary: {
      pt: "Desenvolvimento de soluções digitais para clientes, incluindo sistemas de gestão, landing pages e configuração de lojas Shopify.",
      en: "Building digital solutions for clients, including management systems, landing pages and Shopify store setup.",
    },
    highlights: { pt: [], en: [] },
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
      pt: "Atendimento presencial e remoto a 84 unidades da Sabesp, distribuídas em um raio aproximado de 200 km da sede de atuação.",
      en: "On-site and remote support for 84 Sabesp sites spread across a radius of roughly 200 km from the operating base.",
    },
    highlights: {
      pt: [
        "Diagnóstico, manutenção e ajustes em computadores e sistemas.",
        "Resolução de incidentes técnicos.",
      ],
      en: ["Diagnosis, maintenance and adjustments of computers and systems.", "Technical incident resolution."],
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
      pt: "Experiência inicial em desenvolvimento de software, utilizando JavaScript, atendimento de chamados e apoio às demandas de software.",
      en: "Early software development experience using JavaScript, handling support tickets and helping with software requests.",
    },
    highlights: { pt: [], en: [] },
    tags: ["JavaScript"],
  },
];
