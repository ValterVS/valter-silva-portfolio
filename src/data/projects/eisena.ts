import type { Project } from "./types";

export const eisena: Project = {
  slug: "eisena",
  kind: "personal",
  visibility: "public",
  home: "list",
  category: { pt: "Front-end · Produto", en: "Front end · Product" },
  keyTechnologies: ["Astro", "TypeScript"],
  title: "EiSena",
  description: {
    pt: "Organizador de combinações de loteria, com quiz, calculadora de gastos e exportação em PDF.",
    en: "A lottery number organizer with a quiz, a spending calculator and PDF export.",
  },
  categories: ["fullstack"],
  status: "in-progress",
  technologies: ["Astro", "TypeScript", "Playwright"],
  github: "https://github.com/ValterVS/EiSena",
  live: "https://ei-sena.vercel.app",
  evidence: ["Demo pública", "Testes de navegador com Playwright"],
  details: {
    features: {
      pt: [
        "Montagem de combinações de 6 a 20 dezenas, com custo estimado.",
        "Quiz com seis perguntas.",
        "Calculadora de gastos com limite pessoal.",
        "Exportação em PDF A4 e cartões em PNG.",
      ],
      en: [
        "Builds combinations of 6 to 20 numbers, with an estimated cost.",
        "Six-question quiz.",
        "Spending calculator with a personal limit.",
        "A4 PDF export and PNG cards.",
      ],
    },
    architecture: {
      pt: ["Site em Astro e TypeScript, com testes de navegador em Playwright."],
      en: ["Astro and TypeScript site, with browser tests in Playwright."],
    },
    role: {
      pt: ["Projeto individual."],
      en: ["Solo project."],
    },
    limitations: {
      pt: ["Lançamento oficial e revisão final dos textos ainda pendentes."],
      en: ["Official launch and final copy review still pending."],
    },
  },
};
