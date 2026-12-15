import { expect, test } from "@playwright/test";

const html = (page: import("@playwright/test").Page) => page.locator("html");
const themeMeta = (page: import("@playwright/test").Page) => page.locator('meta[name="theme-color"]');

test.describe("tema", () => {
  test("claro é o padrão, mesmo com o sistema em modo escuro", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    await expect(html(page)).toHaveAttribute("data-theme", "light");
    await expect(themeMeta(page)).toHaveAttribute("content", "#ffffff");
  });

  test("alternância pelo teclado, com persistência entre páginas e recargas", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator("[data-theme-toggle]");
    if (!(await toggle.isVisible())) await page.locator("[data-menu-button]").click();
    await expect(toggle).toHaveAccessibleName("Ativar tema escuro");
    await toggle.focus();
    await page.keyboard.press("Enter");

    await expect(html(page)).toHaveAttribute("data-theme", "dark");
    await expect(toggle).toHaveAccessibleName("Ativar tema claro");
    await expect(themeMeta(page)).toHaveAttribute("content", "#0b1120");
    expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe("dark");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 17, 32)");

    await page.reload();
    await expect(html(page)).toHaveAttribute("data-theme", "dark");
    await page.goto("/en/projects/eifreela");
    await expect(html(page)).toHaveAttribute("data-theme", "dark");
  });

  test("o tema salvo é aplicado antes da hidratação (sem flash do tema errado)", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    // Sem os scripts do Next.js, só o script inline do <head> pode aplicar o tema.
    // O CSS continua carregando; só o JavaScript é bloqueado.
    await page.route(/\/_next\/static\/.+\.js(\?|$)/, (route) => route.abort());
    await page.goto("/");
    await expect(html(page)).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("body")).toHaveCSS("background-color", "rgb(11, 17, 32)");
    await expect(themeMeta(page)).toHaveAttribute("content", "#0b1120");
  });

  test("a versão antiga mantém a própria cor de tema", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto("/v1");
    await expect(themeMeta(page)).toHaveAttribute("content", "#06080c");
  });
});

test.describe("menu do celular", () => {
  test.skip(({ isMobile }) => !isMobile, "Só no perfil de celular.");

  test("abre e fecha pelo botão e pelo Escape, devolvendo o foco", async ({ page }) => {
    await page.goto("/");
    const button = page.locator("[data-menu-button]");
    const panel = page.locator("#site-menu");
    await expect(panel).toBeHidden();
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.click();
    await expect(panel).toBeVisible();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(panel.locator("nav a").first()).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(button).toBeFocused();

    await button.click();
    await button.click();
    await expect(panel).toBeHidden();
  });

  test("link do menu navega e fecha o painel", async ({ page }) => {
    await page.goto("/");
    await page.locator("[data-menu-button]").click();
    await page.locator('#site-menu a[href="#about"]').click();
    await expect(page).toHaveURL(/#about$/);
    await expect(page.locator("#site-menu")).toBeHidden();
    await expect(page.locator("#about h2")).toBeInViewport();
  });

  test("toque fora fecha o painel", async ({ page }) => {
    await page.goto("/");
    await page.locator("[data-menu-button]").click();
    await page.mouse.click(200, 780);
    await expect(page.locator("#site-menu")).toBeHidden();
  });
});
