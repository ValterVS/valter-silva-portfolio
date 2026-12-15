import type { Project } from "./types";

export const eifala: Project = {
  slug: "eifala",
  kind: "personal",
  visibility: "public",
  home: "list",
  category: { pt: "Full-stack · Atendimento", en: "Full stack · Customer service" },
  keyTechnologies: ["Java 21", "Spring Boot", "Next.js"],
  title: "Ei, fala!",
  description: {
    pt: "Plataforma de atendimento para pequenas e médias empresas, com a base de autenticação e acesso por empresa já implementada.",
    en: "A customer service platform for small and medium businesses, with authentication and per-company access already in place.",
  },
  categories: ["backend", "fullstack"],
  status: "in-progress",
  technologies: ["Java 21", "Spring Boot", "PostgreSQL", "Next.js", "TypeScript"],
  github: "https://github.com/ValterVS/eifala",
  evidence: ["61 arquivos de teste", "13 registros de decisão (ADRs)"],
  details: {
    features: {
      pt: [
        "Login com sessão no servidor.",
        "Seleção de empresa e autorização por vínculo.",
        "Interface autenticada com componentes acessíveis.",
      ],
      en: [
        "Login with server-side sessions.",
        "Company selection and membership-based authorization.",
        "Authenticated interface built from accessible components.",
      ],
    },
    plannedFeatures: {
      pt: ["Atendimento com IA.", "Integração com WhatsApp."],
      en: ["AI-assisted customer service.", "WhatsApp integration."],
    },
    architecture: {
      pt: ["Decisões de arquitetura registradas em 13 ADRs."],
      en: ["Architecture decisions recorded in 13 ADRs."],
    },
    role: {
      pt: ["Projeto individual."],
      en: ["Solo project."],
    },
    limitations: {
      pt: ["O atendimento com IA e a integração com WhatsApp ainda não foram implementados."],
      en: ["AI-assisted service and the WhatsApp integration are not implemented yet."],
    },
  },
};
