# Prontidão para publicação

O novo portfólio só substitui a versão publicada depois da aprovação do autor. Esta lista separa o que já
está pronto do que ainda depende de material ou confirmação. Enquanto os itens essenciais estiverem
abertos, o portfólio não está finalizado.

## Técnico (pronto)

- [x] Lint, typecheck, build e testes de ponta a ponta (desktop e celular) passando.
- [x] Acessibilidade WCAG 2.1 A/AA verificada com axe nos dois temas, no painel e no menu do celular.
- [x] Canonical com `https://www.valtersilva.dev.br`, hreflang PT/EN, sitemap, robots, Open Graph, Twitter
      Card e JSON-LD (Person, WebSite e projetos).
- [x] Rascunhos (EiTrade, AiPulse, PLN COVID-19) fora da home, sem página e fora do sitemap.
- [x] Redirecionamentos permanentes: `/v1`, `/en/v1`, `/v2`, `/en/v2` e `/pt/...`.
- [x] Interface antiga (V1, cena 3D) e dependências exclusivas dela removidas.
- [x] `npm audit` sem vulnerabilidades.
- [x] Lighthouse 100 nas quatro categorias (home e página de projeto, celular e desktop), ainda sem as
      imagens definitivas.

## Materiais essenciais (pendentes)

- [ ] Currículo em português: `public/resume/curriculo-valter-silva-pt.pdf` (conteúdo em `docs/resume.md`).
- [ ] Currículo em inglês: `public/resume/resume-valter-silva-en.pdf`.
- [ ] Capturas reais das quatro capas da vitrine (EiFreela, Jurimetria IA, EiAudit, EiFounder), publicadas
      juntas (veja `docs/assets.md`).

## Conteúdo pendente de confirmação

- [ ] Título oficial do cargo na Linx (hoje: "Desenvolvimento e suporte").
- [ ] Título oficial na Solutis (hoje: "Analista de Suporte Técnico N2") e a frase sobre autonomia no
      atendimento.
- [ ] Data de início como freelancer (hoje: só "Atual").
- [ ] Revisão dos textos em inglês pelo autor.

## Links a regularizar

- [ ] EiFreela: concluir os PRs #4 e #5.
- [ ] EiAudit, EiFounder e EiRadar: levar a implementação para a main.

Depois, mova a URL de `pendingLinks.github` para `github` (veja `docs/content.md`).

## Projetos internos (não bloqueiam a publicação)

- EiTrade e AiPulse: só entram com as informações listadas em `docs/content.md`.
- PLN COVID-19: participação individual, período e autorização da equipe.

## Antes de publicar

- [ ] Integrar as imagens com `npm run image`, rodar os testes e repetir o Lighthouse.
- [ ] Revisar as capturas da home nos dois temas e no celular.
- [ ] Aprovação do autor para homologação, merge e deploy (feitos manualmente pelo autor).
