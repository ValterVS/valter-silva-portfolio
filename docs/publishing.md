# Prontidão para publicação

O novo portfólio só substitui a versão publicada depois da aprovação do autor. Merge, push e deploy são
feitos manualmente pelo autor. Última homologação: Etapa 05C (19/12/2026), branch `redesign/editorial`.

## Requisitos técnicos aprovados

- [x] `npm run lint`, `npm run typecheck` e `npm run build` sem erros.
- [x] `npm run test:e2e`: 221 aprovados e 21 pulados por perfil (desktop e Pixel 7), em duas rodadas
      consecutivas, sem retries.
- [x] `npm audit` e `npm audit --omit=dev`: 0 vulnerabilidades (semver atualizado só no lockfile).
- [x] Acessibilidade WCAG 2.1 A/AA com axe nos dois temas, no painel, na galeria e no menu do celular.
- [x] Sem rolagem horizontal em 360, 390, 768, 1024 e 1440 px, nos dois idiomas e temas.
- [x] Painel: URL compartilhável, Escape, foco preso e devolvido, Voltar fecha e Avançar reabre.
- [x] Canonical com `https://www.valtersilva.dev.br`, hreflang PT/EN/x-default, sitemap (28 URLs),
      robots, Open Graph, Twitter Card e JSON-LD (Person, WebSite, SoftwareSourceCode).
- [x] Imagem de compartilhamento das páginas de projeto em PNG (prévias de link não exibem WebP).
- [x] Rascunhos (EiTrade, PLN COVID-19) fora da home, sem página (404) e fora do sitemap.
- [x] Redirecionamentos permanentes (308): `/v1`, `/v2`, `/en/v1`, `/en/v2`, `/pt/...` e barra final.
- [x] Currículos PT e EN respondem 200 como PDF; links internos dos PDFs conferidos.
- [x] Lighthouse em build de produção (mediana de 3 execuções, `/`, `/en` e uma página de projeto):
      celular 97 / 100 / 100 / 100 (LCP 2,65 s, CLS 0); desktop 100 / 100 / 100 / 100.

### Navegadores

| Navegador | Situação |
|---|---|
| Chromium (Playwright) | Suíte E2E completa e homologação nas 5 larguras, 2 idiomas e 2 temas |
| Firefox (Playwright) | Homologação nas 5 larguras, painel, menu, teclado, páginas e 404: aprovado |
| WebKit (Playwright) | Não validado: o navegador não inicia neste ambiente (macOS 14.5). Conferir no Safari |

Tudo foi feito com emulação de viewport; nenhum teste em aparelho físico.

## Pendências impeditivas

- [ ] **Capturas do Jurimetria IA (bloqueio editorial).** As 6 capturas vêm da conta de testes do site
      publicado e mostram estatísticas de 41 processos nos TRTs da 15ª, 9ª e 4ª Regiões (R$ 7,5 mi em
      causas), além do nome da conta (Marcelo&Valter) e do e-mail `jurimetria.ia.oficial@gmail.com`.
      Esses dados não são o `seed.sql` fictício do repositório (6 processos, só TRT-15). Não há registro
      de origem nem de autorização para divulgá-los. Antes de publicar, confirmar:
      1. de onde vieram as decisões cadastradas e se são fictícias, públicas ou de terceiros;
      2. a autorização do coautor e de quem forneceu os documentos;
      3. se o e-mail da conta pode aparecer.

      Sem confirmação, as capturas não podem ser publicadas: recapture com o `seed.sql` fictício (ou outra
      base sabidamente fictícia) ou remova `screenshots` de `src/data/projects/jurimetria-ia.ts` e os
      arquivos de `public/projects/jurimetria-ia/`. A vitrine exige capa nos quatro projetos (teste
      `gallery.spec.ts`); sem capturas, o Jurimetria IA deve trocar de lugar com um projeto da lista.
- [ ] Aprovação do autor para merge e deploy.

## Pendências editoriais

- [ ] Frase sobre autonomia na Solutis: removida até aprovação; a descrição atual é objetiva.
- [ ] LinkedIn: o link responde 999 (bloqueio a robôs). Abrir manualmente no navegador.
- [ ] EiFreela: "aprovada com ressalva editorial" (PT e EN) é linguagem interna; reescrever se desejar.
- [ ] Revisão final do inglês pelo autor (a 05C ajustou poucas frases, sem mudar fatos).

## Melhorias opcionais

- Ícones PNG (`apple-icon`, `favicon.ico`): hoje só há `icon.svg`; `/favicon.ico` responde 404.
- Imagem de compartilhamento própria por projeto (PNG 1200×630).
- Levar o EiFreela para a main; depois, remover `githubBranch` de `src/data/projects/eifreela.ts`.
- Teste em aparelhos físicos (iPhone/Safari e Android).

## Projetos que podem ser adicionados depois

Nenhum bloqueia o lançamento.

- EiAudit e EiFounder: capturas para voltar à vitrine (hoje na lista, só com texto).
- EiAudit, EiFounder e EiRadar: implementação na main antes de exibir o repositório (`pendingLinks`).
- EiTrade: pacote completo descrito em `docs/content.md`.
- PLN COVID-19: participação individual, período e autorização da equipe.

## Links verificados (19/12/2026)

| Link | Situação |
|---|---|
| GitHub (perfil e repositórios exibidos) | 200 |
| EiFreela | Aberto na branch `fix/release-readiness`, igual aos currículos; a main não tem a versão das capturas |
| EiSena (repositório e ei-sena.vercel.app) | 200; a main é a versão descrita |
| EiTanol | 200; a main tem a fundação descrita (a branch `feat/web-relaunch` não é apresentada) |
| Jurimetria IA (repositório e jurimetria-ia.onrender.com) | 200 |
| PDFs: site, GitHub, EiFreela (branch), EiAudit (`feat/commercial-readiness`), Jurimetria IA, e-mail | Corretos |
| LinkedIn | 999 (robô bloqueado); conferir manualmente |

## Testes de ponta a ponta

O Playwright gera o build em `.next-e2e` (variável `E2E_DIST_DIR`) e sobe o servidor na porta 3100. Um
`npm run build` em paralelo reescrevia o `.next` do servidor de testes e provocava erros 500 em quase toda
a suíte (causa provável da falha da Etapa 05B, reproduzida na 05C). A configuração de produção continua
usando `.next`.

## Publicação na Vercel (feita pelo autor)

Não há `vercel.json`; as configurações ficam no painel do projeto. Nada foi alterado.

1. Resolver as pendências impeditivas.
2. Conferir no painel: framework Next.js, comando `npm run build`, Node.js 20.9 ou superior (Next 16) e
   nenhuma variável `E2E_DIST_DIR` definida.
3. Fazer push do branch `redesign/editorial` e abrir a prévia gerada pela Vercel.
4. Na prévia: home PT/EN, um painel, uma página de projeto, download dos dois currículos, tema escuro e
   menu no celular (Safari e Chrome).
5. Fazer o merge na `main` e acompanhar o deploy de produção.
6. Depois do deploy: `https://valtersilva.dev.br` redireciona para `www`, `/v1` e `/v2` redirecionam,
   `/robots.txt` e `/sitemap.xml` respondem, e o Search Console recebe o sitemap.
7. Se algo falhar, use "Promote to Production" no deploy anterior (rollback instantâneo).
