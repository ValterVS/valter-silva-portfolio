import type { Project } from "./types";

export const jurimetriaIa: Project = {
  slug: "jurimetria-ia",
  kind: "academic",
  visibility: "public",
  home: "featured",
  category: { pt: "IA aplicada · Full-stack", en: "Applied AI · Full stack" },
  keyTechnologies: ["Node.js", "React", "PostgreSQL", "Anthropic API"],
  title: "Jurimetria IA",
  description: {
    pt: "TCC: sistema de acompanhamento de processos que usa IA para resumir decisões judiciais e alimentar um painel de jurimetria.",
    en: "Capstone project: a case tracking system that uses AI to summarize court rulings and feed a jurimetrics dashboard.",
  },
  categories: ["fullstack", "ai", "academic"],
  status: "mvp",
  featured: true,
  year: "2026",
  authors: "Valter Silva, Marcelo Cruz Caceraghi",
  technologies: ["Node.js", "Express", "PostgreSQL", "React", "Vite", "Tailwind CSS", "Zod", "Anthropic API", "Recharts"],
  github: "https://github.com/ValterVS/jurimetria-ia",
  live: "https://jurimetria-ia.onrender.com",
  details: {
    problem: {
      pt: "Escritórios e departamentos jurídicos precisam acompanhar processos e entender resultados históricos por tribunal, comarca, vara, julgador e tipo de pedido — informação que está no texto das decisões.",
      en: "Law firms and legal departments need to track cases and understand historical outcomes by court, district, judge and type of claim — information that lives inside the text of the rulings.",
    },
    solution: {
      pt: "Cadastro de processos, partes e pedidos; envio do texto da decisão para análise por IA com saída estruturada; e um painel de jurimetria calculado pelo banco de dados. Princípio central: a IA lê um documento por vez e nunca calcula estatística.",
      en: "Case, party and claim management; ruling text sent for AI analysis with structured output; and a jurimetrics dashboard computed by the database. Core principle: the AI reads one document at a time and never computes statistics.",
    },
    architecture: {
      pt: [
        "Frontend React + Vite → API Node.js/Express → PostgreSQL. A chave da IA existe apenas no backend.",
        "Backend em camadas (routes → controllers → services → repositories) e uma camada de IA isolada, o que permitiu trocar de provedor sem tocar em controllers e services.",
        "Análise assíncrona: o registro é criado como Pendente antes da chamada externa, a API responde 202 e o frontend acompanha o status por polling.",
        "Structured Outputs com schema Zod, validado novamente no backend antes de persistir.",
      ],
      en: [
        "React + Vite frontend → Node.js/Express API → PostgreSQL. The AI key exists only on the backend.",
        "Layered backend (routes → controllers → services → repositories) plus an isolated AI layer, which made it possible to switch providers without touching controllers or services.",
        "Asynchronous analysis: the record is created as Pending before the external call, the API answers 202 and the frontend polls the status.",
        "Structured Outputs with a Zod schema, validated again on the backend before persisting.",
      ],
    },
    features: {
      pt: [
        "CRUD de processos, partes, pedidos, sentenças e acórdãos, além de catálogos auxiliares (tribunais, comarcas, varas, julgadores).",
        "Upload de decisões em PDF e DOCX com extração de texto.",
        "Anonimização (LGPD) de CPF, CNPJ, e-mail, telefone, CEP, RG e dados bancários antes de qualquer envio à IA.",
        "Painel de jurimetria por julgador, por pedido e por tribunal.",
      ],
      en: [
        "CRUD for cases, parties, claims, rulings and appellate decisions, plus supporting catalogs (courts, districts, judges).",
        "PDF and DOCX ruling upload with text extraction.",
        "Anonymization (LGPD) of CPF, CNPJ, email, phone, postal code, ID and banking data before anything is sent to the AI.",
        "Jurimetrics dashboard by judge, by claim and by court.",
      ],
    },
    challenges: {
      pt: [
        "Nenhuma decisão fica sem análise registrada: se a chamada à IA falha, o status vira Erro com log e o usuário pode tentar de novo.",
        "Separar leitura semântica (IA) de agregação (SQL), para que os números sejam sempre estatística descritiva e auditável.",
        "Testes automatizados com node:test que não chamam a API real nem exigem um banco rodando.",
      ],
      en: [
        "No ruling is left without a recorded analysis: if the AI call fails, the status becomes Error with a log and the user can retry.",
        "Separating semantic reading (AI) from aggregation (SQL), so the numbers are always descriptive, auditable statistics.",
        "Automated tests with node:test that never call the real API or require a running database.",
      ],
    },
    role: {
      pt: ["Trabalho de conclusão de curso desenvolvido em dupla com Marcelo Cruz Caceraghi."],
      en: ["Capstone project built as a pair with Marcelo Cruz Caceraghi."],
    },
    limitations: {
      pt: ["As estatísticas dependem do volume de decisões cadastradas na base."],
      en: ["The statistics depend on how many rulings have been registered."],
    },
  },
};
