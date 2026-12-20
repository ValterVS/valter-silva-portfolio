import { expect, test } from "@playwright/test";
import { existsSync } from "node:fs";
import { profile } from "../src/data/profile";

const resumeExists = (locale: "pt" | "en") => existsSync(`public${profile.resume[locale]}`);

for (const { locale, path, title, description } of [
  { locale: "pt" as const, path: "/", title: "Valter da Silva | Desenvolvedor de Software", description: /Engenharia de Software.*Java/ },
  { locale: "en" as const, path: "/en", title: "Valter da Silva | Software Developer", description: /Software Engineering.*Java/ },
]) {
  test(`metadados profissionais em ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /valtersilva\.dev\.br/);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /index, follow/);

    const jsonLd = JSON.parse((await page.locator('script[type="application/ld+json"]').first().textContent()) ?? "{}");
    const person = jsonLd["@graph"].find((node: { "@type": string }) => node["@type"] === "Person");
    expect(person.jobTitle).toBe("Software Developer");
    expect(person.alumniOf[0].name).toContain("Unilins");
    expect(person.sameAs).toEqual([profile.links.github, profile.links.linkedin]);
  });

  test(`contato e currículo acessíveis em ${path}`, async ({ page }) => {
    await page.goto(path);
    const contact = page.locator("#contact");
    await expect(contact.getByRole("link", { name: profile.email })).toHaveAttribute("href", `mailto:${profile.email}`);
    await expect(contact.getByRole("link", { name: /LinkedIn/ })).toHaveAttribute("href", profile.links.linkedin);
    await expect(contact.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", profile.links.github);
    // Botões de currículo só quando o PDF do idioma existe.
    await expect(page.locator(`a[href="${profile.resume[locale]}"]`)).toHaveCount(resumeExists(locale) ? 3 : 0);
  });
}

test("cada seção cumpre uma função, sem repetir a apresentação", async ({ page }) => {
  await page.goto("/");
  const intro = (await page.locator("#content p").nth(0).textContent()) ?? "";
  // Contato e Sobre não repetem a apresentação nem a frase de disponibilidade.
  await expect(page.locator("#contact")).not.toContainText(profile.availability.pt);
  await expect(page.locator("#about")).not.toContainText(intro.slice(0, 40));
  await expect(page.locator("#about dl").first()).not.toContainText("Formação");
  // A experiência freelancer leva aos trabalhos para clientes, que ficam detalhados só lá.
  await page.locator("#experience").getByRole("link", { name: "Ver trabalhos para clientes" }).click();
  await expect(page).toHaveURL(/#clients$/);
  await expect(page.locator("#clients h3")).toHaveText(["ERP para comércio local", "E-commerce Shopify", "Landing pages"]);
  // A proteção dos clientes não precisa ser anunciada na interface.
  await expect(page.locator("#clients")).not.toContainText(/preservad|confidencia/i);
});

test("competências agrupadas por área, sem níveis nem atribuição a clientes", async ({ page }) => {
  await page.goto("/");
  const groups = page.locator("#about dl").last();
  await expect(groups.locator("dt")).toHaveText(["Backend", "Frontend", "Dados", "Ferramentas e qualidade", "IA aplicada"]);
  await expect(groups.locator("dd")).toHaveText([
    "Java, Spring Boot e Node.js",
    "JavaScript, React, Next.js e TypeScript",
    "SQL e PostgreSQL",
    "Git, Docker e testes automatizados",
    "Integração de modelos de IA em aplicações",
  ]);
  // O uso em trabalhos para clientes aparece só na experiência, com as tecnologias confirmadas.
  await expect(groups).not.toContainText("Trabalhos para clientes");
  await expect(page.locator("#experience")).toContainText("React, Node.js, Java, PostgreSQL e Docker");
  await expect(page.locator("#about")).not.toContainText(/%|avançado|especialista|expert/i);

  await page.goto("/en");
  await expect(page.locator("#about dl").last().locator("dd")).toHaveText([
    "Java, Spring Boot, and Node.js",
    "JavaScript, React, Next.js, and TypeScript",
    "SQL and PostgreSQL",
    "Git, Docker, and automated testing",
    "Integrating AI models into applications",
  ]);
});

test("experiência na Solutis sem autonomia não confirmada", async ({ page }) => {
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    await expect(page.locator("#experience")).toContainText(/84/);
    await expect(page.locator("#experience")).not.toContainText(/autonomia|independent/i);
  }
});

test("sem clichês nem senioridade acima da real", async ({ page }) => {
  for (const path of ["/", "/en"]) {
    await page.goto(path);
    const text = (await page.locator("main").textContent()) ?? "";
    for (const phrase of [/apaixonado/i, /transformando ideias/i, /inovador/i, /escaláve/i, /passionate/i, /senior|sênior|pleno/i, /\bB1\b|\bB2\b|\bC1\b/]) {
      expect(text, `${path}: ${phrase}`).not.toMatch(phrase);
    }
  }
});

test("robots libera o site e aponta o sitemap do domínio com www", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap: https://www.valtersilva.dev.br/sitemap.xml");
});

for (const { path, canonical, title } of [
  { path: "/projects/eifreela", canonical: "https://www.valtersilva.dev.br/projects/eifreela", title: "EiFreela | Valter da Silva" },
  { path: "/en/projects/jurimetria-ia", canonical: "https://www.valtersilva.dev.br/en/projects/jurimetria-ia", title: "Jurimetria IA | Valter da Silva" },
]) {
  test(`metadados próprios em ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page).toHaveTitle(title);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('link[rel="alternate"][hreflang="pt-BR"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute("content", "article");
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    // Imagem de compartilhamento em formato aceito pelas prévias de link (sem WebP).
    for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
      await expect(page.locator(selector).first()).not.toHaveAttribute("content", /\.webp$/);
    }
  });
}

test("experiência confirmada, da mais recente para a mais antiga, sem a Linx", async ({ page }) => {
  await page.goto("/");
  const experience = page.locator("#experience");
  await expect(experience.locator("h3")).toHaveText([
    "Desenvolvedor de Software Freelancer",
    "Customer Support Analyst II",
    "Estagiário de TI",
    "Bacharelado em Engenharia de Software",
  ]);
  await expect(experience).toContainText("Prefeitura Municipal de Lins");
  await expect(experience).toContainText("84 unidades");
  await expect(experience.locator('time[datetime="2024-01"]')).toHaveCount(1);
  await expect(experience.locator('time[datetime="2022-01"]')).toHaveCount(1);
  await expect(page.locator("main")).not.toContainText("Linx");
  // Nome antigo do EiPulse.
  await expect(page.locator("main")).not.toContainText("AiPulse");
  await page.goto("/en");
  await expect(page.locator("#experience h3")).toHaveText(["Freelance Software Developer", "Customer Support Analyst II", "IT Intern", "Bachelor's degree in Software Engineering"]);
});

for (const { locale, path, label, file } of [
  { locale: "pt" as const, path: "/", label: "Baixar currículo (PDF)", file: "curriculo-valter-silva-pt.pdf" },
  { locale: "en" as const, path: "/en", label: "Download résumé (PDF)", file: "resume-valter-silva-en.pdf" },
]) {
  test(`o currículo de ${path} baixa direto o PDF do idioma`, async ({ page, request }) => {
    test.skip(!resumeExists(locale), "PDF ainda não adicionado.");
    await page.goto(path);
    const button = page.locator("#content").getByRole("link", { name: label }).first();
    await expect(button).toHaveAttribute("download", "");
    const [download] = await Promise.all([page.waitForEvent("download"), button.click()]);
    expect(download.suggestedFilename()).toBe(file);
    // Só o currículo geral: os especializados não são publicados.
    await expect(page.locator('a[href*="/resume/"]')).toHaveCount(3);
    const response = await request.get(profile.resume[locale]);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
  });
}

test("favicon: /favicon.ico e o ícone SVG respondem e estão declarados", async ({ page, request }) => {
  const ico = await request.get("/favicon.ico");
  expect(ico.status()).toBe(200);
  expect(ico.headers()["content-type"]).toContain("image/x-icon");
  expect((await request.get("/icon.svg")).status()).toBe(200);
  await page.goto("/en");
  await expect(page.locator('link[rel="icon"][href^="/favicon.ico"]')).toHaveCount(1);
  await expect(page.locator('link[rel="icon"][href^="/icon.svg"]')).toHaveCount(1);
});
