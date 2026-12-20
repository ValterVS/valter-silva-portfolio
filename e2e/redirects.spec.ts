import { expect, test } from "@playwright/test";

// Endereços de versões anteriores do site: redirecionamento permanente para a home do mesmo idioma.
const legacy = [
  { from: "/v1", to: "/" },
  { from: "/en/v1", to: "/en" },
  { from: "/v2", to: "/" },
  { from: "/en/v2", to: "/en" },
] as const;

test.describe("redirecionamentos permanentes", () => {
  test.skip(({ isMobile }) => isMobile, "Não depende do dispositivo.");

  for (const { from, to } of legacy) {
    test(`${from} leva a ${to}`, async ({ request, baseURL }) => {
      const response = await request.get(from, { maxRedirects: 0 });
      expect(response.status()).toBe(308);
      expect(new URL(response.headers().location, baseURL).pathname).toBe(to);
    });
  }

  test("/pt é o mesmo endereço sem prefixo", async ({ request, baseURL }) => {
    const response = await request.get("/pt/projects/eifreela", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(new URL(response.headers().location, baseURL).pathname).toBe("/projects/eifreela");
  });

  test("a versão antiga não existe mais: /v1 abre a home atual", async ({ page }) => {
    await page.goto("/v1");
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#projects")).toBeVisible();
  });
});
