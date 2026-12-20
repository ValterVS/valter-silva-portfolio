# Prontidão para publicação

O novo portfólio só substitui a versão publicada depois da aprovação do autor. Merge, push e deploy são
feitos manualmente pelo autor. Última homologação: Etapa 05C.1 (19/12/2026), branch `redesign/editorial`.

## Requisitos técnicos aprovados

- [x] `npm run lint`, `npm run typecheck` e `npm run build` sem erros.
- [x] `npm run test:e2e`: 223 aprovados e 21 pulados por perfil (desktop e Pixel 7), sem retries.
- [x] `npm audit` e `npm audit --omit=dev`: 0 vulnerabilidades.
- [x] Acessibilidade WCAG 2.1 A/AA com axe nos dois temas, no painel, na galeria e no menu do celular.
- [x] Sem rolagem horizontal em 360, 390, 768, 1024 e 1440 px, nos dois idiomas e temas.
- [x] Painel: URL compartilhável, Escape, foco preso e devolvido, Voltar fecha e Avançar reabre.
- [x] Canonical com `https://www.valtersilva.dev.br`, hreflang PT/EN/x-default, sitemap (28 URLs),
      robots, Open Graph, Twitter Card e JSON-LD (Person, WebSite, SoftwareSourceCode).
- [x] Imagem de compartilhamento das páginas de projeto em PNG (prévias de link não exibem WebP).
- [x] Favicon: `/favicon.ico` (16/32/48 px, gerado do `icon.svg`) e `/icon.svg` respondem 200 e estão
      declarados no `<head>`.
- [x] Rascunhos (EiTrade, PLN COVID-19) fora da home, sem página (404) e fora do sitemap.
- [x] Redirecionamentos permanentes (308): `/v1`, `/v2`, `/en/v1`, `/en/v2`, `/pt/...` e barra final.
- [x] Currículos PT e EN respondem 200 como PDF; links internos dos PDFs conferidos.
- [x] Textos públicos sem jargão interno de homologação; limitações reais continuam visíveis.
- [x] Histórico remoto do Git revisado (19/12/2026): sem credenciais, chaves, arquivos `.env`, CPFs ou
      números de processo. O único telefone encontrado é o exemplo `(14) 99999-9999` da antiga V1.

### Lighthouse (build de produção local, mediana de 3 execuções)

| Página | Celular | Desktop |
|---|---|---|
| `/` | 97 / 100 / 100 / 100, LCP 2,66 s, CLS 0, 286 KiB, JS 150 KiB | 100 / 100 / 100 / 100, LCP 0,57 s |
| `/en` | 97 / 100 / 100 / 100, LCP 2,67 s, CLS 0, 285 KiB, JS 150 KiB | 100 / 100 / 100 / 100, LCP 0,57 s |

Referência da 05B (outro ambiente): celular 100 nas quatro categorias, LCP 0,9 s, 288 KiB, JS 150 KiB.
O peso é o mesmo; a diferença está só no LCP simulado. O elemento de LCP é o parágrafo de apresentação, e
o FCP continua em 0,9 s: o texto é repintado quando a fonte carrega. Não foi otimizado nesta etapa.

### Navegadores

| Navegador | Situação |
|---|---|
| Chromium (Playwright) | Suíte E2E completa e homologação nas 5 larguras, 2 idiomas e 2 temas |
| Firefox (Playwright) | Homologação nas 5 larguras, painel, menu, teclado, páginas e 404: aprovado |
| WebKit (Playwright) | Não validado: o navegador não inicia neste ambiente (macOS 14.5) |
| Safari 17.5 | Não automatizado: o `safaridriver` exige "Permitir automação remota" (Safari > Ajustes > Avançado > mostrar recursos de desenvolvedor; depois Desenvolvedor > Permitir automação remota). Validar pelo checklist abaixo |

Tudo foi feito com emulação de viewport; nenhum teste em aparelho físico.

## Pendências impeditivas

- [ ] Validação manual no Safari (checklist abaixo) ou na prévia da Vercel.
- [ ] Aprovação do autor para merge e deploy.

## Jurimetria IA: aprovação editorial (19/12/2026)

Bloqueio da Etapa 05C **resolvido** por confirmação do responsável pelo portfólio:

- os processos das capturas são processos públicos usados no desenvolvimento do TCC (não são dados
  fictícios);
- o coautor, Marcelo Cruz Caceraghi, autoriza a divulgação do projeto e das capturas;
- a exibição do e-mail institucional `jurimetria.ia.oficial@gmail.com` está autorizada.

Revisão final das 6 capturas: só estatísticas agregadas. Não há identificação de partes, CPF, RG ou
outros documentos, números de processo, nomes de julgadores, documentos judiciais abertos, credenciais
ou informações privadas. Os nomes dos tribunais (TRT 15ª, 9ª e 4ª Regiões) e os totais agregados não
identificam processos. A origem pública não elimina por si só restrições de divulgação; nenhuma tela
mostra conteúdo de processo individual. A legenda informa a origem, e o painel mantém "estatísticas
históricas, não previsões", a autoria em dupla e a responsabilidade de Valter pelo desenvolvimento
técnico.

## Pendências editoriais

- [ ] Frase sobre autonomia na Solutis: fora do site até aprovação; a descrição atual é objetiva.
- [ ] LinkedIn: o link responde 999 (bloqueio a robôs). Abrir manualmente no navegador.
- [ ] Revisão final do inglês pelo autor.

## Melhorias opcionais

- Ícone para a tela inicial do iPhone (`apple-icon`, 180 px).
- LCP no celular: pré-carregar a fonte do texto de apresentação, se a métrica de campo justificar.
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

## Checklist manual no Safari (macOS e iPhone)

1. Home PT e EN carregam sem erro; nenhuma rolagem lateral.
2. Alternar tema claro/escuro; recarregar e abrir outra página: o tema persiste.
3. Janela estreita (ou iPhone): menu abre, Escape/toque fecha, cabeçalho não muda de altura.
4. Abrir EiFreela e Jurimetria IA na vitrine: painel abre, URL ganha `?project=`, Escape fecha e o foco
   volta ao título.
5. Galeria: miniaturas e setas trocam a imagem; "tamanho original" abre a captura.
6. Voltar fecha o painel e Avançar reabre; colar `/?project=eiflow` em outra aba abre o painel.
7. "Baixar currículo" em PT e EN baixa o PDF correto.
8. A aba mostra o ícone "VS".

## Publicação na Vercel (feita pelo autor)

Não há `vercel.json`; as configurações ficam no painel do projeto. Nada foi alterado.

1. Conferir no painel: framework Next.js, comando `npm run build`, Node.js 20.9 ou superior (Next 16) e
   nenhuma variável `E2E_DIST_DIR` definida.
2. Fazer push do branch `redesign/editorial` e abrir a prévia gerada pela Vercel.
3. Na prévia, seguir o checklist do Safari acima e conferir também no Chrome do celular:
   - favicon na aba e `/favicon.ico` com 200;
   - `/robots.txt`, `/sitemap.xml`, `/og/pt` e `/og/en` respondem;
   - `/v1`, `/v2` e `/pt` redirecionam;
   - prévia de link (LinkedIn Post Inspector) da home e de uma página de projeto.
   As prévias da Vercel não devem ser indexadas; o canonical aponta para `www`.
4. Fazer o merge na `main` e acompanhar o deploy de produção.
5. Depois do deploy: `https://valtersilva.dev.br` redireciona para `www`, a home PT/EN abre, os dois
   currículos baixam, e o sitemap é enviado ao Search Console.

### Rollback

- Na Vercel: Deployments > deploy de produção anterior > "Promote to Production" (instantâneo, sem build).
- No Git, se necessário: `git revert` do merge na `main` e novo deploy. Não reescrever o histórico.
- A versão atual do domínio continua no deploy anterior até a promoção do novo.
