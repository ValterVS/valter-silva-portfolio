import { expect, test } from "@playwright/test";
import { draftProjects, openMenuIfCompact, otherProjects, selectedProjects } from "./helpers";

const locales = [
  {
    path: "/",
    lang: "pt-BR",
    role: "Desenvolvedor de Software",
    nav: ["Projetos", "Experiência", "Clientes", "Sobre", "Contato"],
    clients: ["ERP para comércio local", "E-commerce Shopify", "Landing pages"],
  },
  {
    path: "/en",
    lang: "en",
    role: "Software Developer",
    nav: ["Projects", "Experience", "Clients", "About", "Contact"],
    clients: ["ERP for a local business", "Shopify e-commerce", "Landing pages"],
  },
];

for (const locale of locales) {
  test(`home ${locale.path}: idioma, título, menu, projetos e clientes`, async ({ page }) => {
    await page.goto(locale.path);
    await expect(page.locator("html")).toHaveAttribute("lang", locale.lang);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Valter da Silva");
    await expect(page.locator("#intro-title + p")).toHaveText(locale.role);
    await expect(page.locator("header nav a")).toHaveText(locale.nav);
    await expect(page.locator("#projects h3")).toHaveText(selectedProjects.map((project) => project.title));
    await expect(page.locator("#other-projects h3")).toHaveText(otherProjects.map((project) => project.title));
    await expect(page.locator("#clients h3")).toHaveText(locale.clients);
  });
}

test("menu leva a cada seção da página", async ({ page }) => {
  await page.goto("/");
  for (const id of ["projects", "experience", "clients", "about", "contact"]) {
    await openMenuIfCompact(page);
    await page.locator(`header nav a[href="#${id}"]`).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id} h2`)).toBeInViewport();
  }
});

test("links dos projetos apontam para as páginas individuais", async ({ page }) => {
  await page.goto("/");
  for (const project of [...selectedProjects, ...otherProjects]) {
    await expect(page.locator(`#project-${project.slug} a`)).toHaveAttribute("href", `/projects/${project.slug}`);
  }
  await page.goto("/en");
  await expect(page.locator("#project-eifreela a")).toHaveAttribute("href", "/en/projects/eifreela");
});

test("conteúdo interno e provisório não é publicado", async ({ page }) => {
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const text = await page.locator("body").innerText();
    for (const draft of draftProjects) expect(text, `${path}: ${draft.title}`).not.toContain(draft.title);
    for (const internal of ["Informação preliminar", "Espaço reservado", "Outros trabalhos", "pendente"]) {
      expect(text, `${path}: ${internal}`).not.toContain(internal);
    }
  }
});

test("troca de idioma grava a preferência e não redireciona de volta", async ({ page, context }) => {
  await page.goto("/");
  await openMenuIfCompact(page);
  await page.locator('header a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/en$/);
  expect((await context.cookies()).find((cookie) => cookie.name === "lang")?.value).toBe("en");

  await openMenuIfCompact(page);
  await page.locator('header a[hreflang="pt-BR"]').click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});

test("primeiro Tab é o link para pular ao conteúdo, com foco visível", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Pular para o conteúdo" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});
