import type { Page } from "@playwright/test";

// Vitrine da home, na ordem exibida (home: "featured" e order em src/data/projects).
export const selectedProjects = [
  { slug: "eifreela", title: "EiFreela" },
  { slug: "jurimetria-ia", title: "Jurimetria IA" },
  { slug: "eiaudit", title: "EiAudit" },
  { slug: "eifounder", title: "EiFounder" },
] as const;

// Lista de outros projetos (home: "list").
export const otherProjects = [
  { slug: "orca-ai", title: "Orça Aí" },
  { slug: "eifala", title: "Ei, fala!" },
  { slug: "eisena", title: "EiSena" },
  { slug: "eiradar", title: "EiRadar" },
  { slug: "eitanol", title: "EiTanol" },
] as const;

// Rascunhos internos: nunca publicados.
export const draftProjects = [
  { slug: "eitrade", title: "EiTrade" },
  { slug: "aipulse", title: "AiPulse" },
  { slug: "pln-covid", title: "PLN COVID-19" },
] as const;

// Link do título do projeto na home (abre o painel).
export const projectTitleLink = (page: Page, slug: string) => page.locator(`#project-${slug} a`);

// Painel aberto (um <dialog> fechado não tem o atributo open).
export const openDialog = (page: Page) => page.locator("dialog[open]");

// Diz se o elemento com foco está dentro do painel.
export const focusIsInsideDialog = (page: Page) =>
  page.evaluate(() => {
    const active = document.activeElement;
    const dialog = document.querySelector("dialog");
    return { inside: Boolean(dialog && active && dialog.contains(active)), onBody: active === document.body };
  });

// Abaixo de 1024px a navegação fica no menu: abre antes de usar os links do cabeçalho.
export async function openMenuIfCompact(page: Page) {
  const button = page.locator("[data-menu-button]");
  if (await button.isVisible()) {
    if ((await button.getAttribute("aria-expanded")) !== "true") await button.click();
  }
}
