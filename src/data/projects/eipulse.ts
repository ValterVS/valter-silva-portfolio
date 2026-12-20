import type { Project, ProjectScreenshot } from "./types";

// Janelas reais em um perfil isolado. As atividades com o selo "Demo" vêm do modo de demonstração;
// os limites de uso são reais. A capa compõe duas capturas reais sobre um fundo de apresentação.
const screenshots: ProjectScreenshot[] = [
  {
    src: "/projects/eipulse/00-cover.webp",
    width: 1920,
    height: 1200,
    alt: {
      pt: "Widget do EiPulse em tema escuro ao lado da janela de configurações de utilização, mostrando limites de uso e atividades de várias ferramentas de IA.",
      en: "EiPulse widget in dark theme next to the Usage settings window, showing usage limits and activities from several AI tools.",
    },
    caption: {
      pt: "Composição de duas capturas reais (widget e configurações), sem alteração da interface. As atividades vêm do modo de demonstração.",
      en: "A composition of two real screenshots (widget and settings), with no changes to the interface. Activities come from demo mode.",
    },
  },
  {
    src: "/projects/eipulse/01-overview-widget.webp",
    width: 320,
    height: 411,
    alt: {
      pt: "Widget do EiPulse em tema escuro mostrando limites de 5 horas e semanais de Claude e Codex e três atividades: uma requer atenção e duas concluídas.",
      en: "EiPulse widget in dark theme showing 5-hour and weekly limits for Claude and Codex, and three activities: one needs attention, two completed.",
    },
    caption: {
      pt: "Atividades, estados e limites de uso em um só widget. Atividades do modo de demonstração; limites reais.",
      en: "Activities, states and usage limits in one widget. Activities from demo mode; real limits.",
    },
  },
  {
    src: "/projects/eipulse/02-usage-limits-settings.webp",
    width: 480,
    height: 1001,
    alt: {
      pt: "Janela de configurações do EiPulse na aba Utilização, com opções de exibição e origens dos limites: Claude Code e codex app-server atualizados e limites do chat do ChatGPT não suportados.",
      en: "EiPulse settings window, Usage tab, with display options and limit sources: Claude Code and codex app-server up to date, ChatGPT chat limits unsupported.",
    },
    caption: {
      pt: "Limites lidos de fontes oficiais, indicando com clareza o que não é suportado.",
      en: "Limits read from official sources, with clear notes on what is unsupported.",
    },
  },
  {
    src: "/projects/eipulse/03-light-theme-widget.webp",
    width: 320,
    height: 411,
    alt: {
      pt: "Widget do EiPulse em tema claro com os mesmos limites de uso e atividades de demonstração.",
      en: "EiPulse widget in light theme with the same usage limits and demo activities.",
    },
    caption: {
      pt: "Temas claro e escuro, com o estado sempre indicado por texto além da cor.",
      en: "Light and dark themes, with every state labeled in text as well as color.",
    },
  },
  {
    src: "/projects/eipulse/04-notifications-sounds.webp",
    width: 480,
    height: 655,
    alt: {
      pt: "Aba Notificações do EiPulse com sons, notificações da área de trabalho, volume e testes dos sons de conclusão, atenção e erro.",
      en: "EiPulse Notifications tab with sounds, desktop notifications, volume, and tests for completion, attention and error sounds.",
    },
    caption: {
      pt: "Alertas sonoros e notificações do Windows configuráveis.",
      en: "Configurable sound alerts and Windows notifications.",
    },
  },
  {
    src: "/projects/eipulse/05-general-settings.webp",
    width: 480,
    height: 655,
    alt: {
      pt: "Aba Geral do EiPulse com idioma, tema, sempre visível, iniciar com o Windows, modo do widget e histórico de atividades.",
      en: "EiPulse General tab with language, theme, always on top, start with Windows, widget mode and activity history.",
    },
    caption: {
      pt: "Idioma, tema e comportamento do widget no Windows.",
      en: "Language, theme and widget behavior on Windows.",
    },
  },
];

export const eipulse: Project = {
  slug: "eipulse",
  kind: "personal",
  visibility: "public",
  authorship: "solo",
  category: { pt: "Desktop Windows · Ferramentas de IA", en: "Windows desktop · AI tools" },
  keyTechnologies: ["Tauri", "Rust", "React", "TypeScript"],
  title: "EiPulse",
  version: "0.3.0",
  description: {
    pt: "Widget para Windows que mostra o que as ferramentas de IA estão fazendo, avisa quando algo termina ou precisa de atenção e exibe os limites de uso do plano.",
    en: "A Windows widget that shows what your AI tools are doing, alerts you when something finishes or needs attention, and displays plan usage limits.",
  },
  state: {
    stage: "validated-locally",
    validation: {
      pt: [
        "Limites de uso do Claude e do Codex e eventos dos hooks do Claude Code observados em uso real.",
        "Testes unitários em TypeScript e Rust, com typecheck, lint, formatação e clippy.",
      ],
      en: [
        "Claude and Codex usage limits and Claude Code hook events observed in real use.",
        "Unit tests in TypeScript and Rust, with typecheck, lint, formatting and clippy.",
      ],
    },
    pending: {
      pt: [
        "Experimental: extensão para ChatGPT, Claude e Codex Cloud, testada só com páginas simuladas.",
        "Parcial: Codex CLI sem sinal de falha; app do ChatGPT para Windows opcional.",
        "O clique na notificação ainda não abre a conversa; o app do Claude não é acompanhado.",
        "Instalador gerado localmente, sem download público.",
      ],
      en: [
        "Experimental: browser extension for ChatGPT, Claude and Codex Cloud, tested against simulated pages only.",
        "Partial: Codex CLI without a failure signal; ChatGPT Windows app support is opt-in.",
        "Clicking a notification does not open the conversation yet; the Claude app is not tracked.",
        "Installer built locally, with no public download.",
      ],
    },
  },
  technologies: ["Tauri 2", "Rust", "React 19", "TypeScript", "Vite", "WebExtensions (MV3)", "Vitest"],
  screenshots,
  galleryNote: {
    pt: "Capturas das janelas reais em um perfil isolado, sem dados pessoais. As atividades com o selo “Demo” vêm do modo de demonstração.",
    en: "Captured from the real windows on an isolated profile, with no personal data. Activities with the “Demo” badge come from demo mode.",
  },
  evidence: [
    "Material de 18/12/2026: EiPulse 0.3.0, main em cfa31f7.",
    "Integrações reais: limites do Claude (statusline) e do Codex (codex app-server) e hooks do Claude Code.",
    "Repositório, demonstração e download público não confirmados.",
  ],
  details: {
    overview: {
      pt: "O EiPulse é um widget para Windows que acompanha várias ferramentas de IA ao mesmo tempo: mostra o que cada uma está fazendo, toca um som curto quando algo termina, precisa de atenção ou falha, leva de volta à conversa e exibe quanto resta dos limites de uso.",
      en: "EiPulse is a Windows widget that follows several AI tools at once: it shows what each one is doing, plays a short sound when something finishes, needs attention or fails, takes you back to the conversation and shows how much of your usage limits remain.",
    },
    problem: {
      pt: "Com ChatGPT, Claude, Claude Code e Codex abertos ao mesmo tempo, saber se uma tarefa terminou, precisa de atenção ou falhou, e quanto resta do plano, exige verificar cada janela.",
      en: "With ChatGPT, Claude, Claude Code and Codex open at once, knowing whether a task finished, needs attention or failed, and how much of the plan is left, means checking every window.",
    },
    solution: {
      pt: "Um widget compacto ou expandido consolida as atividades em um só lugar, com alertas, notificações e os limites de uso lidos das fontes oficiais disponíveis.",
      en: "A compact or expanded widget brings activities together in one place, with alerts, notifications and usage limits read from the official sources available.",
    },
    features: {
      pt: [
        "Widget de monitoramento expandido ou compacto, arrastável e opcionalmente sempre visível, com posição lembrada.",
        "Acompanhamento de atividades por estado (em execução, requer atenção, concluída, falha) e histórico das últimas 100, só com metadados.",
        "Alertas sonoros e notificações do Windows.",
        "Limites de uso de 5 horas e semanais do Claude e do Codex, com indicação de atualização.",
        "Bandeja do sistema, temas claro e escuro e interface em português e inglês.",
      ],
      en: [
        "Expanded or compact monitoring widget, draggable and optionally always on top, with a remembered position.",
        "Activity tracking by state (running, needs attention, completed, failed) and a history of the last 100, metadata only.",
        "Sound alerts and Windows notifications.",
        "5-hour and weekly usage limits for Claude and Codex, with freshness indicators.",
        "System tray, light and dark themes and an interface in Portuguese and English.",
      ],
    },
    architecture: {
      pt: [
        "Núcleo em Rust com todo o estado (atividades, alertas, persistência, janelas e bandeja); a interface React só exibe o estado.",
        "Arquitetura de eventos: extensão, hooks de linha de comando e UI usam um contrato único e versionado, validado, deduplicado e ordenado em um só ponto de entrada.",
        "Canal local por named pipe restrito ao usuário, sem servidor HTTP nem porta aberta.",
        "Privacidade por construção: só metadados são lidos e guardados, nunca prompts ou respostas, e só links HTTPS de domínios oficiais são abertos.",
      ],
      en: [
        "Rust core holding all state (activities, alerts, persistence, windows and tray); the React interface only renders it.",
        "Event architecture: the extension, command-line hooks and UI share a single versioned contract, validated, de-duplicated and ordered at one entry point.",
        "Local channel over a user-restricted named pipe, with no HTTP server or open port.",
        "Privacy by design: only metadata is read and stored, never prompts or responses, and only HTTPS links to official domains are opened.",
      ],
    },
    challenges: {
      pt: [
        "Não existe um evento padrão de “a IA terminou”: cada fonte usa o sinal oficial disponível.",
        "Eventos duplicados e fora de ordem vindos de várias integrações.",
        "Instalar e remover hooks sem tocar na configuração do usuário.",
      ],
      en: [
        "There is no standard “the AI finished” event: each source uses the official signal available.",
        "Duplicate and out-of-order events coming from several integrations.",
        "Installing and removing hooks without touching the user's configuration.",
      ],
    },
    role: {
      pt: [
        "Concepção, arquitetura, núcleo em Rust, interface, extensão, hooks e empacotamento.",
        "Desenvolvimento com apoio de ferramentas de programação assistida por IA.",
      ],
      en: [
        "Concept, architecture, Rust core, interface, extension, hooks and packaging.",
        "Development supported by AI-assisted programming tools.",
      ],
    },
  },
};
