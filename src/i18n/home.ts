import type { Locale } from "./config";

// Textos de interface do site. Conteúdo profissional (apresentação, sobre, experiência,
// projetos, clientes) continua em src/data; aqui ficam rótulos e frases da página.
const pt = {
  nav: {
    label: "Navegação principal",
    projects: "Projetos",
    experience: "Experiência",
    clients: "Clientes",
    about: "Sobre",
    contact: "Contato",
    language: "Idioma",
    menu: "Menu",
    closeMenu: "Fechar menu",
    resume: "Currículo",
    resumeLong: "Baixar currículo (PDF)",
  },
  theme: {
    toDark: "Ativar tema escuro",
    toLight: "Ativar tema claro",
    dark: "Tema escuro",
    light: "Tema claro",
  },
  intro: {
    role: "Desenvolvedor de Software",
    projects: "Conhecer projetos",
    contact: "Entrar em contato",
    path: "Trajetória",
    fullExperience: "Ver experiência completa",
    current: "Atual",
  },
  projects: {
    title: "Projetos selecionados",
    description: "Aplicações e produtos que desenvolvi, explorando diferentes desafios de engenharia de software.",
    details: "Ver detalhes",
    stack: "Tecnologias principais",
  },
  others: {
    title: "Outros projetos",
    description: "Produtos em fase inicial, estudos e trabalhos acadêmicos.",
  },
  experience: {
    title: "Experiência",
    client: "Cliente",
    education: "Formação",
  },
  clients: {
    title: "Trabalhos para clientes",
    description: "Além dos produtos próprios, desenvolvo soluções sob medida para negócios.",
  },
  about: {
    title: "Sobre",
    skills: "Competências principais",
    education: "Formação",
    languages: "Idiomas",
    languagesValue: "Português nativo · inglês básico a intermediário",
    location: "Base",
    locationValue: "Lins, São Paulo",
  },
  contact: {
    title: "Contato",
    email: "E-mail",
    resume: "Baixar currículo (PDF)",
  },
  footer: {
    top: "Voltar ao topo",
  },
  project: {
    back: "Todos os projetos",
    page: "Página completa",
    close: "Fechar",
    code: "Código no GitHub",
    live: "Ver projeto",
    problem: "Problema",
    solution: "Solução",
    decisions: "Decisões técnicas",
    role: "Minha participação",
    features: "Funcionalidades implementadas",
    planned: "Próximos passos",
    challenges: "Desafios técnicos",
    learnings: "Aprendizados",
    stack: "Tecnologias",
    plannedStack: "Tecnologias planejadas",
    status: "Status",
    limitations: "Limitações atuais",
    authors: "Autoria",
    gallery: "Capturas de tela",
    showImage: "Mostrar captura",
    enlarge: "Abrir captura em tamanho original",
  },
};

export type HomeDictionary = typeof pt;

const en: HomeDictionary = {
  nav: {
    label: "Main navigation",
    projects: "Projects",
    experience: "Experience",
    clients: "Clients",
    about: "About",
    contact: "Contact",
    language: "Language",
    menu: "Menu",
    closeMenu: "Close menu",
    resume: "Résumé",
    resumeLong: "Download résumé (PDF)",
  },
  theme: {
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    dark: "Dark theme",
    light: "Light theme",
  },
  intro: {
    role: "Software Developer",
    projects: "See projects",
    contact: "Get in touch",
    path: "Career",
    fullExperience: "See full experience",
    current: "Current",
  },
  projects: {
    title: "Selected projects",
    description: "Applications and products I've built, each exploring a different software engineering challenge.",
    details: "View details",
    stack: "Main technologies",
  },
  others: {
    title: "Other projects",
    description: "Early-stage products, studies and academic work.",
  },
  experience: {
    title: "Experience",
    client: "Client",
    education: "Education",
  },
  clients: {
    title: "Client work",
    description: "Alongside my own products, I build tailored solutions for businesses.",
  },
  about: {
    title: "About",
    skills: "Core skills",
    education: "Education",
    languages: "Languages",
    languagesValue: "Portuguese (native) · English (basic to intermediate)",
    location: "Based in",
    locationValue: "Lins, São Paulo, Brazil",
  },
  contact: {
    title: "Contact",
    email: "Email",
    resume: "Download résumé (PDF)",
  },
  footer: {
    top: "Back to top",
  },
  project: {
    back: "All projects",
    page: "Full page",
    close: "Close",
    code: "Code on GitHub",
    live: "View project",
    problem: "Problem",
    solution: "Solution",
    decisions: "Technical decisions",
    role: "My role",
    features: "Implemented features",
    planned: "Next steps",
    challenges: "Technical challenges",
    learnings: "Learnings",
    stack: "Technologies",
    plannedStack: "Planned technologies",
    status: "Status",
    limitations: "Current limitations",
    authors: "Authors",
    gallery: "Screenshots",
    showImage: "Show screenshot",
    enlarge: "Open screenshot at full size",
  },
};

const dictionaries: Record<Locale, HomeDictionary> = { pt, en };

export function getHomeDictionary(locale: Locale) {
  return dictionaries[locale];
}
