import type { Project, ProjectScreenshot } from "./types";

// Capturas do executável Windows 1.0.0 com um perfil novo e dados fictícios (projeto "Atlas").
const screenshots: ProjectScreenshot[] = [
  {
    src: "/projects/eiflow/01-kanban.webp",
    width: 1792,
    height: 1120,
    alt: {
      pt: "Quadro Kanban do projeto fictício Atlas, com cinco colunas e cartões com etiquetas, prioridades e prazos.",
      en: "Kanban board for the fictional Atlas project, with five columns and cards showing labels, priorities and due dates.",
    },
    caption: {
      pt: "O quadro reúne planejamento, execução e revisão da primeira versão do Atlas.",
      en: "The board brings planning, execution and review for the first Atlas release into one view.",
    },
  },
  {
    src: "/projects/eiflow/02-visao-geral.webp",
    width: 1792,
    height: 1120,
    alt: {
      pt: "Painel do EiFlow com tarefas de hoje, atrasos, próximos vencimentos, ideias e publicações.",
      en: "EiFlow dashboard showing today's tasks, overdue work, upcoming deadlines, ideas and publications.",
    },
    caption: {
      pt: "A visão geral reúne as próximas decisões de trabalho e conteúdo a partir dos mesmos cartões dos quadros.",
      en: "The dashboard brings upcoming work and editorial decisions together from the same cards used on the boards.",
    },
  },
  {
    src: "/projects/eiflow/03-calendario.webp",
    width: 1792,
    height: 1120,
    alt: {
      pt: "Calendário mensal com tarefas, vencimentos, publicações e uma agenda detalhada do dia selecionado.",
      en: "Monthly calendar with tasks, deadlines, publications and a detailed agenda for the selected day.",
    },
    caption: {
      pt: "O calendário distingue datas planejadas, vencimentos, recorrências e publicações, com detalhes na agenda lateral.",
      en: "The calendar distinguishes planned dates, deadlines, recurring tasks and publications, with details in the side agenda.",
    },
  },
  {
    src: "/projects/eiflow/04-checklist.webp",
    width: 1792,
    height: 1120,
    alt: {
      pt: "Cartão aberto no Kanban com um checklist de revisão e três de cinco itens concluídos.",
      en: "Open Kanban card with a review checklist and three of five items completed.",
    },
    caption: {
      pt: "O roteiro de verificação acompanha o cartão e mostra o progresso também no Kanban.",
      en: "The review checklist stays with its card and shows its progress directly on the Kanban board.",
    },
  },
  {
    src: "/projects/eiflow/05-editorial.webp",
    width: 1792,
    height: 1120,
    alt: {
      pt: "Editor em tema escuro com LinkedIn e YouTube selecionados, data planejada, roteiro e legenda preenchidos.",
      en: "Dark-mode editor with LinkedIn and YouTube selected, a planned publication date, script and caption.",
    },
    caption: {
      pt: "O editor reúne o roteiro e a legenda de uma publicação planejada para diferentes plataformas. A publicação é manual.",
      en: "The editor keeps the script and caption for a post planned across multiple platforms. Publishing is manual.",
    },
  },
  {
    src: "/projects/eiflow/06-backup-verificado.webp",
    width: 1792,
    height: 1120,
    alt: {
      pt: "Configurações de backup com o resumo de uma cópia verificada antes da restauração.",
      en: "Backup settings showing a verified copy summary before restoration.",
    },
    caption: {
      pt: "O EiFlow mostra a versão, o esquema e os itens incluídos no backup antes de pedir confirmação para restaurar.",
      en: "EiFlow shows the backup version, schema and included items before asking for confirmation to restore.",
    },
  },
];

export const eiflow: Project = {
  slug: "eiflow",
  kind: "personal",
  visibility: "public",
  authorship: "solo",
  category: { pt: "Desktop Windows · Produtividade pessoal", en: "Windows desktop · Personal productivity" },
  keyTechnologies: ["Electron", "React", "TypeScript", "SQLite"],
  title: "EiFlow",
  version: "1.0.0",
  description: {
    pt: "Aplicativo Windows que funciona offline e reúne projetos, tarefas, agenda e produção de conteúdo, com Kanban, calendário e dados sob controle local.",
    en: "An offline Windows app for projects, tasks, scheduling and content planning, with a Kanban board, a calendar and data kept under local control.",
  },
  state: {
    stage: "validated-locally",
    validation: {
      pt: [
        "25 testes Vitest e 12 cenários Playwright, no desenvolvimento e no executável empacotado.",
        "Migração da versão 0.2.0, restauração com anexos, backup inválido e rollback cobertos por testes.",
        "Integrações com o Windows verificadas: inicialização, bandeja e notificações sem repetição.",
      ],
      en: [
        "25 Vitest tests and 12 Playwright scenarios, in development and in the packaged executable.",
        "Migration from 0.2.0, restore with attachments, invalid backups and rollback covered by tests.",
        "Windows integrations verified: startup, system tray and de-duplicated notifications.",
      ],
    },
    pending: {
      pt: [
        "Desenvolvido para uso pessoal; instalador local sem assinatura digital e sem download público.",
        "Instalação interativa e clique nas notificações fora dos testes automatizados.",
      ],
      en: [
        "Built for personal use; local installer without a code signature or a public download.",
        "Interactive installation and notification clicks are outside the automated tests.",
      ],
    },
  },
  technologies: ["Electron", "React", "TypeScript", "Vite", "Tailwind CSS", "dnd-kit", "SQLite", "Vitest", "Playwright", "Electron Builder"],
  screenshots,
  galleryNote: {
    pt: "Capturas do executável Windows 1.0.0 com um perfil novo. O projeto Atlas, os cartões e os anexos são fictícios; o banco, o backup e a verificação foram executados pelo aplicativo real.",
    en: "Captured on the Windows 1.0.0 executable with a fresh profile. The Atlas project, cards and attachments are fictional; the database, backup and verification ran in the real app.",
  },
  evidence: [
    "Material de 18/12/2026: EiFlow 1.0.0, código da versão distribuída em 6ce6660.",
    "25 testes Vitest e 12 cenários Playwright no desenvolvimento e no executável empacotado.",
    "Sem repositório público, demonstração ou URL de download confirmados.",
  ],
  details: {
    overview: {
      pt: "O EiFlow é um aplicativo para Windows que organiza projetos, tarefas, agenda e produção de conteúdo em um só lugar. Funciona offline e guarda dados e anexos no próprio computador. Foi desenvolvido para uso pessoal.",
      en: "EiFlow is a Windows app that organizes projects, tasks, scheduling and content production in one place. It works offline and keeps data and attachments on the computer itself. It was built for personal use.",
    },
    problem: {
      pt: "Quando tarefas, calendário, ideias e materiais de produção ficam em ferramentas diferentes, o andamento do trabalho se perde entre listas e arquivos.",
      en: "When tasks, calendar, ideas and production materials live in different tools, progress gets lost between lists and files.",
    },
    solution: {
      pt: "Um único cartão conserva checklist, etiquetas, links, anexos, prazo e data planejada, e aparece no Kanban, no planejamento do dia e no calendário.",
      en: "A single card keeps the checklist, labels, links, attachments, due date and planned date, and appears on the Kanban board, in the daily plan and on the calendar.",
    },
    features: {
      pt: [
        "Quadros Kanban, caixa de entrada, pesquisa global e arquivamento.",
        "Visão geral, Meu Dia, Minha Semana e calendário, com data planejada separada do vencimento.",
        "Gestão de ideias e conteúdos: conversão de ideias em tarefas, conteúdos ou projetos e editor com roteiro, legenda e datas de publicação.",
        "Recorrências, lembretes nativos, atalhos, bandeja e inicialização opcional com o Windows.",
        "Backups manuais ou automáticos do banco e dos anexos, com retenção configurável e restauração integral.",
      ],
      en: [
        "Kanban boards, inbox, global search and archiving.",
        "Overview, My Day, My Week and a calendar, with the planned date kept apart from the due date.",
        "Ideas and content management: turning ideas into tasks, content or projects, and an editor with script, caption and publication dates.",
        "Recurring tasks, native reminders, shortcuts, system tray and optional start with Windows.",
        "Manual or automatic backups of the database and attachments, with configurable retention and full restore.",
      ],
    },
    architecture: {
      pt: [
        "Interface React em um renderer isolado; o preload expõe uma API pequena por IPC e o processo principal valida os comandos.",
        "Uma fonte de verdade: Kanban e calendário consultam os mesmos cartões no SQLite, com migrações aditivas que preservam dados de versões anteriores.",
        "Privilégios restritos: isolamento de contexto, integração Node desativada no renderer e controle de anexos, caminhos e links no processo principal.",
        "Backup recuperável: cópia consistente pela API do SQLite, SHA-256 por arquivo e restauração verificada em cópia isolada, com backup prévio e rollback.",
      ],
      en: [
        "React interface in a sandboxed renderer; the preload exposes a small IPC API and the main process validates every command.",
        "Single source of truth: the Kanban board and the calendar read the same cards from SQLite, with additive migrations that keep data from earlier versions.",
        "Restricted privileges: context isolation, Node integration disabled in the renderer, and attachments, paths and links handled by the main process.",
        "Recoverable backups: consistent copies through the SQLite backup API, SHA-256 per file and restores verified on an isolated copy, with a prior backup and rollback.",
      ],
    },
    challenges: {
      pt: [
        "Manter banco e anexos consistentes durante a restauração.",
        "Preservar a compatibilidade dos dados entre versões.",
        "Recuperar recorrências após períodos sem uso sem repetir notificações já enviadas.",
      ],
      en: [
        "Keeping the database and attachments consistent during a restore.",
        "Preserving data compatibility across versions.",
        "Catching up on recurring tasks after idle periods without repeating notifications already sent.",
      ],
    },
    role: {
      pt: [
        "Definição do problema, do escopo, dos fluxos prioritários e dos critérios de aceitação e lançamento.",
        "Desenvolvimento, testes e empacotamento com apoio de ferramentas de programação assistida por IA.",
      ],
      en: [
        "Defined the problem, scope, priority flows and acceptance and release criteria.",
        "Development, testing and packaging supported by AI-assisted programming tools.",
      ],
    },
  },
};
