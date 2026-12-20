import type { Project, ProjectScreenshot } from "./types";

// Capturas do site publicado, com processos públicos usados no TCC. Divulgação das telas, dos dados e do
// e-mail institucional autorizada pelos autores (confirmação de 19/12/2026, veja docs/publishing.md).
// Só estatísticas agregadas: telas com números de processo ou nomes de julgadores ficaram de fora.
const screenshots: ProjectScreenshot[] = [
  {
    src: "/projects/jurimetria-ia/01-jurimetria-resumo.webp",
    width: 1280,
    height: 810,
    alt: {
      pt: "Tela de resumo com quatro indicadores (pedidos julgados, procedência, improcedência e reforma em 2º grau), gráfico de rosca dos resultados e barra com a taxa de reforma dos acórdãos.",
      en: "Summary screen with four indicators (claims decided, grant rate, denial rate and appellate reversal rate), a donut chart of outcomes and a bar with the reversal rate of appellate rulings.",
    },
    caption: {
      pt: "Visão geral dos resultados e da taxa de reforma das sentenças em 2º grau, com filtros por tribunal, comarca, vara, juiz, pedido e período.",
      en: "Overview of outcomes and the reversal rate of first-instance rulings on appeal, with filters by court, district, judge, claim and period.",
    },
  },
  {
    src: "/projects/jurimetria-ia/02-jurimetria-por-pedido.webp",
    width: 1280,
    height: 810,
    alt: {
      pt: "Painel de jurimetria com barras que mostram, para cada tipo de pedido trabalhista, o percentual histórico de procedente, improcedente e parcialmente procedente.",
      en: "Jurimetrics dashboard with bars showing, for each type of labor claim, the historical share of granted, denied and partially granted outcomes.",
    },
    caption: {
      pt: "Resultados históricos por tipo de pedido (horas extras, insalubridade, danos morais e outros), calculados a partir das decisões analisadas.",
      en: "Historical outcomes by type of claim (overtime, hazard pay, moral damages and others), computed from the analyzed rulings.",
    },
  },
  {
    src: "/projects/jurimetria-ia/03-jurimetria-por-tribunal.webp",
    width: 1280,
    height: 810,
    alt: {
      pt: "Aba Por Tribunal com barras de resultado para três Tribunais Regionais do Trabalho, selo de amostra pequena e tabela com julgados, procedentes, improcedentes e parciais.",
      en: "By Court tab with outcome bars for three Regional Labor Courts, a small-sample badge and a table with decided, granted, denied and partial counts.",
    },
    caption: {
      pt: "Comparação de resultados entre tribunais, sinalizando quando a amostra é pequena para não induzir conclusões.",
      en: "Outcome comparison across courts, flagging small samples to avoid misleading conclusions.",
    },
  },
  {
    src: "/projects/jurimetria-ia/04-mobile-dashboard.webp",
    width: 422,
    height: 843,
    alt: {
      pt: "Dashboard em tela de celular com cartões de processos cadastrados, valor das causas, condenação e benefícios, e aviso sobre processos aguardando o valor da condenação.",
      en: "Mobile dashboard with cards for registered cases, claim value, award and benefits, and a notice about cases awaiting the award amount.",
    },
    caption: {
      pt: "Dashboard responsivo: indicadores financeiros e alerta para o usuário informar valores que a IA não identificou.",
      en: "Responsive dashboard: financial indicators and an alert for the user to enter amounts the AI could not identify.",
    },
  },
  {
    src: "/projects/jurimetria-ia/05-mobile-menu.webp",
    width: 422,
    height: 843,
    alt: {
      pt: "Menu lateral aberto em tela de celular com Dashboard, Processos, Jurimetria e cadastros auxiliares.",
      en: "Side menu open on a phone screen with Dashboard, Cases, Jurimetrics and supporting records.",
    },
    caption: {
      pt: "Navegação completa no celular por meio de um menu em gaveta.",
      en: "Full navigation on mobile through a slide-in drawer menu.",
    },
  },
  {
    src: "/projects/jurimetria-ia/06-mobile-jurimetria-por-pedido.webp",
    width: 422,
    height: 843,
    alt: {
      pt: "Lista de pedidos trabalhistas em tela de celular, cada um com uma barra colorida de procedente, improcedente e parcialmente procedente.",
      en: "List of labor claims on a phone screen, each with a colored bar for granted, denied and partially granted outcomes.",
    },
    caption: {
      pt: "As estatísticas por pedido legíveis no celular, com a mesma informação da versão desktop.",
      en: "Per-claim statistics readable on mobile, with the same information as the desktop version.",
    },
  },
];

export const jurimetriaIa: Project = {
  slug: "jurimetria-ia",
  kind: "academic",
  visibility: "public",
  authorship: "pair",
  category: { pt: "IA aplicada · Full-stack", en: "Applied AI · Full stack" },
  keyTechnologies: ["Node.js", "React", "PostgreSQL", "Anthropic API"],
  title: "Jurimetria IA",
  description: {
    pt: "Trabalho de conclusão de curso: lê decisões trabalhistas com IA e transforma o histórico do escritório em estatísticas por tribunal, julgador e tipo de pedido.",
    en: "Capstone project: reads labor-court rulings with AI and turns a firm's history into statistics by court, judge and type of claim.",
  },
  state: {
    stage: "published",
    validation: {
      pt: [
        "Site publicado no Render, com cadastro aberto e verificação por e-mail.",
        "Cerca de 145 testes automatizados no backend com node:test, sem chamar a API real.",
      ],
      en: [
        "Site published on Render, with open sign-up and email verification.",
        "About 145 automated backend tests with node:test that never call the real API.",
      ],
    },
    pending: {
      pt: [
        "Os percentuais são estatísticas históricas descritivas, não previsões de resultado.",
        "A qualidade das estatísticas depende do volume de decisões cadastradas; foco em causas trabalhistas.",
        "Sem testes automatizados no frontend.",
        "A demonstração usa um plano gratuito e pode levar até um minuto para responder no primeiro acesso.",
      ],
      en: [
        "Percentages are descriptive historical statistics, not outcome predictions.",
        "Statistics depend on how many rulings are registered; the focus is labor law.",
        "No automated frontend tests.",
        "The demo runs on a free plan and may take up to a minute to respond on the first visit.",
      ],
    },
  },
  year: "2026",
  authors: "Valter Silva, Marcelo Cruz Caceraghi",
  technologies: ["Node.js", "Express", "PostgreSQL (Supabase)", "React", "Vite", "Tailwind CSS", "Recharts", "Zod", "Anthropic API", "Render"],
  github: "https://github.com/ValterVS/jurimetria-ia",
  live: "https://jurimetria-ia.onrender.com",
  liveKind: "demo",
  screenshots,
  cover: screenshots[1],
  galleryNote: {
    pt: "Capturas do site publicado, com processos públicos usados no desenvolvimento do TCC. As telas mostram só estatísticas agregadas, sem números de processo, partes ou nomes de julgadores.",
    en: "Captured on the published site, using public court cases from the capstone project. The screens show aggregated statistics only, with no case numbers, parties or judges' names.",
  },
  details: {
    overview: {
      pt: "O Jurimetria IA organiza processos judiciais e usa inteligência artificial para ler o texto das decisões. A partir disso, mostra quanto cada tipo de pedido costuma ser aceito por tribunal, comarca ou julgador, para apoiar a estratégia de escritórios e departamentos jurídicos.",
      en: "Jurimetria IA organizes court cases and uses artificial intelligence to read the text of the rulings. From that, it shows how often each type of claim is granted by court, district or judge, to support the strategy of law firms and legal departments.",
    },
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
        "Análise estruturada das decisões por IA: pedidos, resultado de cada um, julgador, valores e se o acórdão reformou a sentença.",
        "Mascaramento de identificadores pessoais, como CPF, CNPJ e e-mail, antes de qualquer envio à IA.",
        "Correção manual de cada resultado extraído, com as estatísticas passando a usar o valor corrigido.",
        "Dashboard com indicadores e jurimetria por pedido, julgador e tribunal, com aviso de amostra pequena.",
        "Contas por empresa, com dados isolados entre escritórios.",
      ],
      en: [
        "CRUD for cases, parties, claims, rulings and appellate decisions, plus supporting catalogs (courts, districts, judges).",
        "PDF and DOCX ruling upload with text extraction.",
        "Structured AI analysis of rulings: claims, the outcome of each one, judge, amounts and whether the appeal reversed the ruling.",
        "Masking of personal identifiers, such as CPF, CNPJ and email, before anything is sent to the AI.",
        "Manual correction of every extracted outcome, with statistics using the corrected value.",
        "Dashboard with indicators and jurimetrics by claim, judge and court, with a small-sample warning.",
        "Company accounts, with data isolated between firms.",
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
      pt: [
        "Trabalho de conclusão de curso desenvolvido em dupla com Marcelo Cruz Caceraghi.",
        "Responsável pelo desenvolvimento técnico do sistema, com apoio de ferramentas de programação assistida por IA.",
      ],
      en: [
        "Capstone project developed with Marcelo Cruz Caceraghi.",
        "Responsible for the system's technical development, supported by AI-assisted programming tools.",
      ],
    },
  },
};
