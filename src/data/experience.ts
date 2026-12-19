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
};

// Experiências profissionais, da mais recente para a mais antiga.
// Não inclua cargos, tecnologias ou responsabilidades que não estejam confirmados.
export const experience: Experience[] = [
  {
    company: { pt: "Autônomo", en: "Self-employed" },
    role: { pt: "Desenvolvedor de Software Freelancer", en: "Freelance Software Developer" },
    short: { org: { pt: "Freelancer", en: "Freelancer" }, role: { pt: "Desenvolvimento de Software", en: "Software development" } },
    kind: "development",
    start: "2024-01",
    period: { pt: "Janeiro de 2024 — Atual", en: "January 2024 — Present" },
    // Sem nomes de clientes nem resultados. O detalhe dos trabalhos fica em "Trabalhos para clientes" (src/data/clients.ts).
    summary: {
      pt: "Desenvolvimento sob demanda para clientes, com trabalhos remunerados já entregues: landing pages, configuração e personalização de lojas Shopify e um mini ERP local para um estabelecimento comercial, entre outros.",
      en: "On-demand development for paying clients, with work already delivered: landing pages, Shopify store setup and customization, and a local mini ERP for a retail business, among others.",
    },
    highlights: {
      pt: ["Nos trabalhos de desenvolvimento, uso React, Node.js, Java, PostgreSQL e Docker."],
      en: ["Development work with React, Node.js, Java, PostgreSQL and Docker."],
    },
    seeClients: true,
  },
  {
    company: { pt: "Solutis Tecnologias", en: "Solutis Tecnologias" },
    // Título oficial, igual nos dois idiomas.
    role: { pt: "Customer Support Analyst II", en: "Customer Support Analyst II" },
    short: { org: { pt: "Solutis · Sabesp", en: "Solutis · Sabesp" }, role: { pt: "Customer Support Analyst II", en: "Customer Support Analyst II" } },
    kind: "support",
    client: "Sabesp",
    start: "2026-01",
    end: "2026-06",
    period: {
      pt: "Janeiro de 2026 — Junho de 2026",
      en: "January 2026 — June 2026",
    },
    summary: {
      pt: "Suporte N2 às unidades da Sabesp atendidas pela Solutis, em campo e a distância, com autonomia para diagnosticar e resolver problemas no próprio local.",
      en: "Tier 2 support for the Sabesp sites served by Solutis, on site and remotely, working independently to diagnose and solve problems on the spot.",
    },
    highlights: {
      pt: [
        "Atendimento presencial e remoto a 84 unidades, em um raio aproximado de 200 km.",
        "Diagnóstico e resolução de incidentes em computadores, sistemas e infraestrutura de TI.",
        "Manutenção, configuração e ajustes de equipamentos e software.",
      ],
      en: [
        "On-site and remote support for 84 sites, within a radius of roughly 200 km.",
        "Diagnosing and resolving incidents in computers, systems and IT infrastructure.",
        "Maintaining, configuring and adjusting equipment and software.",
      ],
    },
  },
  {
    company: { pt: "Prefeitura Municipal de Lins", en: "City of Lins" },
    role: { pt: "Estagiário de TI", en: "IT Intern" },
    short: { org: { pt: "Prefeitura de Lins", en: "City of Lins" }, role: { pt: "Estágio em TI", en: "IT internship" } },
    kind: "support",
    start: "2025-02",
    end: "2025-08",
    period: {
      pt: "Fevereiro de 2025 — Agosto de 2025",
      en: "February 2025 — August 2025",
    },
    summary: {
      pt: "Estágio na equipe de TI da prefeitura, entre o suporte aos usuários e a infraestrutura.",
      en: "Internship on the city's IT team, covering user support and infrastructure.",
    },
    highlights: {
      pt: [
        "Suporte a usuários e manutenção de equipamentos.",
        "Infraestrutura de redes e permissões de acesso.",
        "Operações em bancos de dados.",
        "Criação de formulários e automações com n8n.",
      ],
      en: [
        "User support and equipment maintenance.",
        "Network infrastructure and access permissions.",
        "Database operations.",
        "Forms and workflow automations built with n8n.",
      ],
    },
  },
];
