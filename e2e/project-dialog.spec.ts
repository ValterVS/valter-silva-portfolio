import { expect, test, type Page } from "@playwright/test";
import { focusIsInsideDialog, openDialog, projectTitleLink } from "./helpers";

async function openFromList(page: Page, slug = "orca-ai") {
  await page.goto("/");
  const opener = projectTitleLink(page, slug);
  await opener.click();
  await expect(openDialog(page)).toBeVisible();
  return opener;
}

test("abre pela lista, atualiza a URL e foca o botão Fechar", async ({ page }) => {
  await openFromList(page);
  await expect(page).toHaveURL(/\?project=orca-ai$/);
  await expect(openDialog(page).getByRole("heading", { level: 2, name: "Orça Aí" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Fechar" })).toBeFocused();
  // Resumo do projeto: status e seções principais
  await expect(openDialog(page).locator("header p").first()).toContainText("Em desenvolvimento");
  for (const section of ["Problema", "Solução", "Engenharia", "Tecnologias", "Estado atual"]) {
    await expect(openDialog(page).getByRole("heading", { level: 3, name: section })).toBeVisible();
  }
});

const closeMethods: { name: string; close: (page: Page) => Promise<unknown>; desktopOnly?: boolean }[] = [
  { name: "Escape", close: (page) => page.keyboard.press("Escape") },
  { name: "botão Fechar", close: (page) => page.getByRole("button", { name: "Fechar" }).click() },
  { name: "Voltar do navegador", close: (page) => page.goBack() },
  // Clique no fundo escurecido, à esquerda do painel (no celular o painel ocupa a tela toda).
  { name: "clique fora", close: (page) => page.mouse.click(20, 450), desktopOnly: true },
];

for (const method of closeMethods) {
  test(`fecha com ${method.name}, limpa a URL e devolve o foco ao link`, async ({ page, isMobile }) => {
    test.skip(Boolean(method.desktopOnly && isMobile), "No celular o painel cobre a tela inteira.");
    const opener = await openFromList(page);
    await method.close(page);
    await expect(openDialog(page)).toHaveCount(0);
    await expect(page).not.toHaveURL(/project=/);
    await expect(opener).toBeFocused();
  });
}

test("histórico: Voltar fecha e Avançar reabre o painel", async ({ page }) => {
  await openFromList(page, "eitanol");
  await page.goBack();
  await expect(openDialog(page)).toHaveCount(0);
  await page.goForward();
  await expect(openDialog(page).getByRole("heading", { level: 2, name: "EiTanol" })).toBeVisible();
});

test("URL compartilhada abre o painel; ao fechar, o foco vai para o projeto na lista", async ({ page }) => {
  await page.goto("/?project=jurimetria-ia");
  await expect(openDialog(page).getByRole("heading", { level: 2, name: "Jurimetria IA" })).toBeVisible();
  await page.getByRole("button", { name: "Fechar" }).click();
  await expect(openDialog(page)).toHaveCount(0);
  await expect(page).toHaveURL(/\/$/);
  await expect(projectTitleLink(page, "jurimetria-ia")).toBeFocused();
});

test("foco fica preso no painel enquanto ele está aberto", async ({ page }) => {
  await openFromList(page);
  for (let step = 0; step < 12; step++) {
    await page.keyboard.press("Tab");
    // O foco pode passar pela interface do navegador (body), mas nunca pela página atrás do painel.
    const focus = await focusIsInsideDialog(page);
    expect(focus.inside || focus.onBody, `Tab ${step + 1} saiu do painel`).toBe(true);
  }
});

test("preserva a rolagem da home e rola só o painel", async ({ page, isMobile }) => {
  await page.goto("/");
  const opener = projectTitleLink(page, "eitanol");
  await opener.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(0);

  await opener.click();
  await expect(openDialog(page)).toBeVisible();
  await expect(page.locator("html")).toHaveCSS("overflow", "hidden");

  // Rolagem dentro do painel não move a página atrás
  if (isMobile) {
    await openDialog(page).evaluate((dialog) => dialog.scrollBy(0, 600));
  } else {
    await page.mouse.move(1000, 500);
    await page.mouse.wheel(0, 600);
  }
  await expect.poll(() => openDialog(page).evaluate((dialog) => dialog.scrollTop)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);

  await page.keyboard.press("Escape");
  await expect(openDialog(page)).toHaveCount(0);
  expect(await page.evaluate(() => window.scrollY)).toBe(before);
});

test("links do painel: GitHub em nova aba e página completa", async ({ page }) => {
  await openFromList(page);
  const github = openDialog(page).getByRole("link", { name: /Código no GitHub/ });
  await expect(github).toHaveAttribute("href", "https://github.com/ValterVS/OrcaAi");
  await expect(github).toHaveAttribute("target", "_blank");
  await expect(github).toHaveAttribute("rel", /noreferrer/);

  await openDialog(page).getByRole("link", { name: /Página completa/ }).click();
  await expect(page).toHaveURL(/\/projects\/orca-ai$/);
  await expect(page.getByRole("heading", { level: 1, name: "Orça Aí" })).toBeVisible();
});

test("no celular o painel ocupa a largura toda", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Só no perfil de celular.");
  await openFromList(page);
  const box = await openDialog(page).boundingBox();
  expect(box?.width).toBe(page.viewportSize()?.width);
});

test("sem capturas, o painel não mostra galeria nem imagem provisória", async ({ page }) => {
  // EiAudit ainda aguarda as capturas definitivas.
  await openFromList(page, "eiaudit");
  await expect(openDialog(page).getByRole("group", { name: "Capturas de tela" })).toHaveCount(0);
  await expect(openDialog(page).locator("img")).toHaveCount(0);
});

test("o painel segue a ordem de leitura e separa o que foi validado do que falta", async ({ page }) => {
  await openFromList(page, "eifreela");
  const dialog = openDialog(page);
  const order = ["Visão geral", "Problema", "Solução", "Minha contribuição", "Funcionalidades", "Engenharia", "Tecnologias", "Estado atual"];
  const headings = await dialog.getByRole("heading", { level: 3 }).allInnerTexts();
  expect(headings.map((heading) => heading.trim().toLowerCase())).toEqual(order.map((heading) => heading.toLowerCase()));
  const contribution = dialog.getByRole("region", { name: "Minha contribuição" });
  await expect(contribution).toContainText("Projeto individual");
  const state = dialog.getByRole("region", { name: "Estado atual" });
  await expect(state).toContainText("Validado localmente");
  await expect(state).toContainText("Validação");
  await expect(state).toContainText("Ainda pendente");
  // Integrações pendentes não aparecem como concluídas.
  await expect(state).toContainText("Telegram ainda não testadas em uso real");
  await expect(state).toContainText("não é um serviço público");
  // Repositório público autorizado pelo autor, aberto na branch da versão apresentada (a main ainda
  // não a inclui), com o motivo visível; sem link de demonstração (uso local).
  await expect(dialog.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/ValterVS/EiFreela/tree/fix/release-readiness");
  await expect(dialog.locator("header")).toContainText("branch fix/release-readiness; a main ainda não a inclui");
  await expect(dialog.getByRole("link", { name: /Ver (projeto|demonstração)/ })).toHaveCount(0);
});

test("projeto em dupla e publicado mostra a autoria e o link da demonstração", async ({ page }) => {
  await openFromList(page, "jurimetria-ia");
  const dialog = openDialog(page);
  await expect(dialog.getByRole("region", { name: "Minha contribuição" })).toContainText("Desenvolvido em dupla");
  await expect(dialog.getByRole("region", { name: "Estado atual" })).toContainText("Publicado");
  await expect(dialog.getByRole("link", { name: /Ver demonstração/ })).toHaveAttribute("href", "https://jurimetria-ia.onrender.com");
  // Estatísticas históricas, nunca apresentadas como previsão.
  await expect(dialog).toContainText("não previsões");
  await expect(dialog.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/ValterVS/jurimetria-ia");
});

test("no desktop o painel fica centralizado, com cerca de 1000px", async ({ page, isMobile }) => {
  test.skip(isMobile, "Só no perfil de desktop.");
  await openFromList(page);
  const box = await openDialog(page).boundingBox();
  const viewport = page.viewportSize();
  expect(box && viewport).toBeTruthy();
  if (!box || !viewport) return;
  expect(box.width).toBeLessThanOrEqual(1000);
  expect(box.width).toBeGreaterThan(900);
  expect(Math.abs(box.x + box.width / 2 - viewport.width / 2)).toBeLessThan(2);
});

for (const [slug, version] of [
  ["eiflow", "Versão 1.0.0"],
  ["eipulse", "Versão 0.3.0"],
]) {
  test(`${slug}: aplicativo desktop com versão e sem link de download ou repositório`, async ({ page }) => {
    await openFromList(page, slug);
    const dialog = openDialog(page);
    await expect(dialog.locator("header")).toContainText("Desktop Windows");
    await expect(dialog.locator("header")).toContainText(version);
    await expect(dialog.locator('a[href^="http"]')).toHaveCount(0);
    await expect(dialog.locator('a[href$=".exe"], a[href$=".msi"]')).toHaveCount(0);
  });
}

test("EiPulse diferencia integrações reais das experimentais e identifica a capa composta", async ({ page }) => {
  await openFromList(page, "eipulse");
  const dialog = openDialog(page);
  const state = dialog.getByRole("region", { name: "Estado atual" });
  await expect(state).toContainText("observados em uso real");
  await expect(state).toContainText("Experimental");
  await expect(dialog.locator("figcaption")).toContainText("Composição de duas capturas reais");
  await expect(dialog).toContainText("modo de demonstração");
});

test("EiSena aparece como demonstração, sem promessa de ganho", async ({ page }) => {
  await openFromList(page, "eisena");
  const dialog = openDialog(page);
  await expect(dialog.getByRole("region", { name: "Estado atual" })).toContainText("Demonstração on-line");
  await expect(dialog.getByRole("link", { name: /Ver demonstração/ })).toHaveAttribute("href", "https://ei-sena.vercel.app");
  await expect(dialog).toContainText("nenhuma escolha altera as probabilidades");
  await expect(dialog).not.toContainText(/aumente suas chances|garant/i);
});
