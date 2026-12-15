import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { listedProjects, featuredProjects, projectCover } from "../src/data/projects";
import { openDialog, projectTitleLink } from "./helpers";

// Os testes usam as capturas reais declaradas em src/data/projects. Sem capturas aprovadas, não há
// galeria para testar e eles são pulados (o caso sem galeria é coberto em project-dialog.spec.ts).
const onHome = [...featuredProjects, ...listedProjects].filter((project) => project.details);
const withGallery = onHome.find((project) => (project.screenshots?.length ?? 0) >= 2);
const withCover = featuredProjects.find((project) => projectCover(project));

test.describe("galeria de capturas", () => {
  test.skip(!withGallery, "Nenhum projeto publicado tem duas ou mais capturas.");
  const shots = withGallery?.screenshots ?? [];

  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await projectTitleLink(page, withGallery!.slug).click();
    await expect(openDialog(page)).toBeVisible();
  });

  test("miniaturas, teclado, texto alternativo e ampliação", async ({ page }) => {
    const gallery = openDialog(page).getByRole("group", { name: "Capturas de tela" });
    const main = gallery.locator("figure img");
    const thumbs = gallery.getByRole("button", { name: /Mostrar captura/ });
    await expect(thumbs).toHaveCount(shots.length);
    await expect(main).toHaveAttribute("alt", shots[0].alt.pt);
    await expect(gallery.getByRole("link", { name: /tamanho original/ })).toHaveAttribute("href", shots[0].src);

    await thumbs.nth(1).click();
    await expect(thumbs.nth(1)).toHaveAttribute("aria-current", "true");
    await expect(main).toHaveAttribute("alt", shots[1].alt.pt);
    await expect(gallery.getByRole("link", { name: /tamanho original/ })).toHaveAttribute("href", shots[1].src);

    await thumbs.nth(1).press("ArrowLeft");
    await expect(main).toHaveAttribute("alt", shots[0].alt.pt);
    await thumbs.nth(0).press("ArrowRight");
    await expect(main).toHaveAttribute("alt", shots[1].alt.pt);
    for (const shot of shots) expect(shot.alt.pt.length && shot.alt.en.length, shot.src).toBeTruthy();
  });

  test("todas as capturas mantêm a proporção original", async ({ page }) => {
    const gallery = openDialog(page).getByRole("group", { name: "Capturas de tela" });
    const thumbs = gallery.getByRole("button", { name: /Mostrar captura/ });
    for (const [index, shot] of shots.entries()) {
      await thumbs.nth(index).click();
      const img = gallery.locator("figure img");
      await expect(img).toHaveJSProperty("complete", true);
      const box = await img.boundingBox();
      expect(box, shot.src).toBeTruthy();
      if (!box) continue;
      expect(Math.abs(box.width / box.height - shot.width / shot.height), shot.src).toBeLessThan(0.03);
      const caption = shot.caption?.pt;
      if (caption) await expect(gallery.locator("figcaption")).toContainText(caption);
    }
  });

  test("sem violações de acessibilidade no tema escuro", async ({ page }) => {
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("capa na vitrine", () => {
  test.skip(!withCover, "Nenhum projeto da vitrine tem capa.");

  test("a capa não distorce a imagem e não desloca o layout", async ({ page }) => {
    await page.goto("/");
    const item = page.locator("#projects article").filter({ has: page.locator(`#project-${withCover!.slug}`) });
    const img = item.locator("img").first();
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveJSProperty("complete", true);
    // Moldura fixa 16:10, com object-fit cover ou contain: nunca estica a imagem.
    const fit = await img.evaluate((element) => getComputedStyle(element).objectFit);
    expect(["cover", "contain"]).toContain(fit);
    const box = await img.boundingBox();
    expect(box && Math.abs(box.width / box.height - 1.6)).toBeLessThan(0.02);
    const cls = await page.evaluate(
      () =>
        new Promise<number>((resolve) => {
          let total = 0;
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries() as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) {
              if (!entry.hadRecentInput) total += entry.value;
            }
          }).observe({ type: "layout-shift", buffered: true });
          setTimeout(() => resolve(total), 500);
        }),
    );
    expect(cls).toBeLessThan(0.05);
  });
});
