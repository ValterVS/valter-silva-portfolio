import type { Project, ProjectScreenshot } from "./types";

// Capturas da aplicação real (build de produção local), com combinações, grupo e respostas fictícios.
const screenshots: ProjectScreenshot[] = [
  {
    src: "/projects/eisena/01-montagem-de-dezenas.webp",
    width: 2400,
    height: 1500,
    alt: {
      pt: "Tela do EiSena com grade de 60 dezenas, dez delas selecionadas em verde, e painel lateral mostrando custo estimado de R$ 1.260,00 e total da lista.",
      en: "EiSena screen with a 60-number grid, ten numbers selected in green, and a side panel showing an estimated cost of R$ 1,260.00 and the list total.",
    },
    caption: {
      pt: "Montagem de 6 a 20 dezenas com custo combinatório calculado em tempo real, em centavos inteiros.",
      en: "Build combinations of 6 to 20 numbers with the combinatorial cost calculated in real time, in integer cents.",
    },
  },
  {
    src: "/projects/eisena/02-quiz-resposta-livre.webp",
    width: 2400,
    height: 1500,
    alt: {
      pt: "Pergunta 3 de 6 do quiz com barra de progresso, alternativas e a opção Outra resposta preenchida com texto livre.",
      en: "Quiz question 3 of 6 with a progress bar, answer options and the Other answer option filled with free text.",
    },
    caption: {
      pt: "Quiz de seis perguntas sorteadas de um catálogo de 120, com resposta livre e processamento local.",
      en: "Six-question quiz drawn from a 120-question catalog, with free-text answers processed locally.",
    },
  },
  {
    src: "/projects/eisena/03-cartao-digital-do-quiz.webp",
    width: 2400,
    height: 1500,
    alt: {
      pt: "Prévia de cartão vertical verde com a combinação simbólica do quiz, seletores de formato e aparência e botões Baixar PNG e Copiar resumo.",
      en: "Preview of a green vertical card with the quiz's symbolic combination, format and appearance selectors, and Download PNG and Copy summary buttons.",
    },
    caption: {
      pt: "Cartões 1080×1080 ou 1080×1920 renderizados com Canvas, sem servidor e sem metadados pessoais.",
      en: "1080×1080 or 1080×1920 cards rendered with Canvas, with no server and no personal metadata.",
    },
  },
  {
    src: "/projects/eisena/04-meus-jogos-e-limite.webp",
    width: 2400,
    height: 1500,
    alt: {
      pt: "Tela Meus jogos com combinações salvas, botão de exportar PDF e resumo com total de R$ 222,00 acima do limite pessoal de R$ 200,00.",
      en: "My games screen with saved combinations, a PDF export button and a summary showing a R$ 222.00 total above the R$ 200.00 personal limit.",
    },
    caption: {
      pt: "Combinações salvas no navegador, exportação em PDF A4 e alerta de limite pessoal de gastos.",
      en: "Combinations stored in the browser, A4 PDF export and a personal spending limit alert.",
    },
  },
  {
    src: "/projects/eisena/05-organizador-em-grupo.webp",
    width: 2400,
    height: 1500,
    alt: {
      pt: "Organizador em grupo no tema verde com grupo de exemplo, sete participantes e divisão estimada de R$ 54,00 em 4 × R$ 7,71 e 3 × R$ 7,72.",
      en: "Group organizer in the green theme with a sample group, seven participants and an estimated R$ 54.00 split into 4 × R$ 7.71 and 3 × R$ 7.72.",
    },
    caption: {
      pt: "Divisão informativa de despesas que distribui centavos residuais sem perdas.",
      en: "Informational expense split that distributes leftover cents without losses.",
    },
  },
  {
    src: "/projects/eisena/06-conferencia-de-resultados.webp",
    width: 2400,
    height: 1500,
    alt: {
      pt: "Conferência de resultados no tema verde com seis dezenas digitadas e coincidências destacadas nas combinações salvas.",
      en: "Results check in the green theme with six typed numbers and matches highlighted in the saved combinations.",
    },
    caption: {
      pt: "Conferência local com destaque das dezenas coincidentes; o resultado é informado pelo usuário.",
      en: "Local check highlighting matching numbers; the draw result is entered by the user.",
    },
  },
  {
    src: "/projects/eisena/07-mobile-combinacao-aleatoria.webp",
    width: 1170,
    height: 2532,
    alt: {
      pt: "Tela mobile do EiSena no tema verde exibindo uma combinação aleatória de seis dezenas e os botões Gerar combinação e Adicionar à lista.",
      en: "EiSena mobile screen in the green theme showing a random six-number combination and the Generate combination and Add to list buttons.",
    },
    caption: {
      pt: "Experiência mobile-first: sorteio uniforme de seis dezenas sem reposição.",
      en: "Mobile-first experience: uniform draw of six numbers without replacement.",
    },
  },
];

export const eisena: Project = {
  slug: "eisena",
  kind: "personal",
  visibility: "public",
  authorship: "solo",
  category: { pt: "Front-end · Ferramenta recreativa", en: "Front end · Recreational tool" },
  keyTechnologies: ["Astro", "TypeScript"],
  title: "EiSena",
  description: {
    pt: "Ferramenta recreativa de organização pessoal para montar, organizar e conferir combinações da Mega-Sena, com quiz, controle de gastos e exportação em PDF e PNG, tudo no navegador.",
    en: "A recreational personal-organization tool to build, organize and check Mega-Sena combinations, with a quiz, spending control and PDF and PNG export, all in the browser.",
  },
  state: {
    stage: "online-demo",
    validation: {
      pt: [
        "142 testes unitários com Vitest e build de produção com 12 páginas.",
        "Testes de navegador com Playwright e auditoria de acessibilidade com axe-core.",
      ],
      en: [
        "142 Vitest unit tests and a 12-page production build.",
        "Browser tests with Playwright and accessibility checks with axe-core.",
      ],
    },
    pending: {
      pt: [
        "Lançamento oficial, domínio próprio e revisão jurídica dos textos ainda pendentes.",
        "Validação visual feita em Chromium; outros navegadores e aparelhos físicos ainda pendentes.",
      ],
      en: [
        "Official launch, custom domain and legal review of the copy still pending.",
        "Visual checks done in Chromium; other browsers and physical devices still pending.",
      ],
    },
  },
  technologies: ["Astro", "React", "TypeScript", "pdf-lib", "Canvas API", "Web Crypto", "Vitest", "Playwright", "axe-core"],
  github: "https://github.com/ValterVS/EiSena",
  live: "https://ei-sena.vercel.app",
  liveKind: "demo",
  screenshots,
  galleryNote: {
    pt: "Capturas da aplicação real, com combinações e respostas fictícias. O EiSena não registra apostas, não processa pagamentos e nenhuma escolha altera as probabilidades.",
    en: "Captured from the real application, with fictional combinations and answers. EiSena does not place bets or process payments, and no choice changes the odds.",
  },
  evidence: [
    "Material de 18/12/2026: main em ef7bc3b; 142 testes unitários e build de 12 páginas.",
    "A suíte E2E não foi reexecutada para o material; consta dos relatórios das etapas anteriores.",
    "O material indica demonstração indisponível, mas ei-sena.vercel.app responde com as rotas atuais (verificado em 18/12/2026).",
  ],
  details: {
    overview: {
      pt: "O EiSena é uma ferramenta gratuita e recreativa para quem joga na Mega-Sena organizar as próprias combinações e acompanhar os gastos. Não exige cadastro, todos os dados ficam no navegador e a aplicação deixa claro que nenhuma escolha altera as chances.",
      en: "EiSena is a free, recreational tool for Mega-Sena players to organize their own combinations and keep track of spending. It needs no sign-up, all data stays in the browser and the app makes clear that no choice changes the odds.",
    },
    problem: {
      pt: "Quem joga em grupo ou faz várias combinações costuma organizar tudo em papel ou planilhas: perde o controle do custo, repete combinações e confere resultados manualmente.",
      en: "People who play in groups or make several combinations usually keep everything on paper or spreadsheets: they lose track of the cost, repeat combinations and check results by hand.",
    },
    solution: {
      pt: "Uma aplicação sem cadastro e com privacidade por padrão, que calcula custos com precisão, evita duplicidades e transforma a escolha dos números em uma experiência lúdica.",
      en: "A no-sign-up, private-by-default app that calculates costs precisely, avoids duplicates and turns picking numbers into a playful experience.",
    },
    features: {
      pt: [
        "Montagem de 6 a 20 dezenas, com custo estimado calculado combinatoriamente.",
        "Meus jogos: lista local com edição, detecção de duplicidade, total estimado e limite pessoal de gastos.",
        "Quiz com seis perguntas de um catálogo de 120, com resposta livre.",
        "Exportação em PDF A4 e cartões PNG nos formatos quadrado e vertical.",
        "Organizador em grupo, combinação aleatória e conferência com dezenas informadas pelo usuário.",
      ],
      en: [
        "Builds combinations of 6 to 20 numbers, with a combinatorially calculated estimated cost.",
        "My games: a local list with editing, duplicate detection, an estimated total and a personal spending limit.",
        "Quiz with six questions from a 120-question catalog, with free-text answers.",
        "A4 PDF export and PNG cards in square and vertical formats.",
        "Group organizer, random combinations and checking against numbers entered by the user.",
      ],
    },
    architecture: {
      pt: [
        "Site estático em Astro com ilhas React só nas ferramentas de cada rota; regras de negócio em módulos de domínio puros e testáveis.",
        "Valores em centavos inteiros: o custo usa uma recorrência multiplicativa, sem enumerar subconjuntos nem erros de ponto flutuante.",
        "Quiz determinístico e versionado: a combinação deriva das respostas por SHA-256, com distribuição uniforme verificada por vetores de teste.",
        "Persistência local resiliente: dados versionados no localStorage, preservação de registros corrompidos e coordenação entre abas.",
      ],
      en: [
        "Static Astro site with React islands only in each route's tools; business rules live in pure, testable domain modules.",
        "Integer cents: the cost uses a multiplicative recurrence, with no subset enumeration and no floating-point errors.",
        "Deterministic, versioned quiz: the combination is derived from the answers with SHA-256, with a uniform distribution checked by test vectors.",
        "Resilient local persistence: versioned data in localStorage, corrupted records kept for recovery and coordination across tabs.",
      ],
    },
    challenges: {
      pt: [
        "Sincronizar o estado entre ilhas React e entre abas, sem backend.",
        "Gerar PDF e imagens no próprio navegador, sem incluir respostas do quiz nos arquivos.",
        "Manter acessibilidade em 12 rotas, dois temas e larguras de 320 px a 3440 px.",
      ],
      en: [
        "Syncing state across React islands and browser tabs without a backend.",
        "Generating PDFs and images in the browser without including quiz answers in the files.",
        "Keeping accessibility across 12 routes, two themes and widths from 320 px to 3440 px.",
      ],
    },
    role: {
      pt: [
        "Concepção do produto, escopo, arquitetura front-end e identidade visual.",
        "Implementação em etapas com apoio de ferramentas de programação assistida por IA, com especificação, revisão e aprovação de cada entrega.",
      ],
      en: [
        "Product concept, scope, front-end architecture and visual identity.",
        "Built in stages with AI-assisted programming tools, with every delivery specified, reviewed and approved.",
      ],
    },
  },
};
