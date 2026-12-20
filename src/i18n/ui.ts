import type { Locale } from "./config";

// Textos fixos do layout e dos metadados. Os textos da home ficam em home.ts; o conteúdo, em src/data.
const pt = {
  meta: {
    title: "Valter da Silva | Desenvolvedor de Software",
    description:
      "Valter da Silva, desenvolvedor de software formado em Engenharia de Software. Desenvolvimento backend e full-stack com Java e JavaScript, IA aplicada, projetos e experiência profissional.",
  },
  a11y: {
    skip: "Pular para o conteúdo",
  },
  projects: {
    academic: "Projeto acadêmico",
  },
};

export type Dictionary = typeof pt;

const en: Dictionary = {
  meta: {
    title: "Valter da Silva | Software Developer",
    description:
      "Valter da Silva, software developer with a degree in Software Engineering. Backend and full-stack development with Java and JavaScript, applied AI, projects and work experience.",
  },
  a11y: {
    skip: "Skip to content",
  },
  projects: {
    academic: "Academic project",
  },
};

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale) {
  return dictionaries[locale];
}
