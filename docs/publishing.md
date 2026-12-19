# Prontidão para publicação

O novo portfólio só substitui a versão publicada depois da aprovação do autor. Esta lista separa o que já
está pronto do que ainda depende de material ou confirmação. Enquanto os itens essenciais estiverem
abertos, o portfólio não está finalizado.

## Técnico (pronto)

- [x] Lint, typecheck, build e testes de ponta a ponta (desktop e celular) passando.
- [x] Acessibilidade WCAG 2.1 A/AA verificada com axe nos dois temas, no painel e no menu do celular.
- [x] Canonical com `https://www.valtersilva.dev.br`, hreflang PT/EN, sitemap, robots, Open Graph, Twitter
      Card e JSON-LD (Person, WebSite e projetos).
- [x] Rascunhos (EiTrade, PLN COVID-19) fora da home, sem página e fora do sitemap.
- [x] Redirecionamentos permanentes: `/v1`, `/en/v1`, `/v2`, `/en/v2` e `/pt/...`.
- [x] Interface antiga (V1, cena 3D) e dependências exclusivas dela removidas.
- [x] `npm audit` sem vulnerabilidades.
- [x] Lighthouse medido com as imagens reais (Etapa 05B).

## Materiais essenciais

- [x] Currículo em português: `public/resume/curriculo-valter-silva-pt.pdf` (inclui telefone, autorizado).
- [x] Currículo em inglês: `public/resume/resume-valter-silva-en.pdf`.
- [x] Capturas reais das quatro capas da vitrine (EiFreela, Jurimetria IA, EiFlow, EiPulse) e galeria do EiSena.
- [ ] Capturas de EiAudit e EiFounder (hoje na lista de outros projetos, só com texto).

## Conteúdo pendente de confirmação

- [ ] A frase sobre autonomia no atendimento da Solutis (mantida da Etapa 04C).
- [ ] Revisão dos textos em inglês pelo autor.

## Links

- [ ] EiAudit, EiFounder e EiRadar: levar a implementação para a main antes de exibir o repositório.
- [ ] EiFreela: o repositório é exibido, mas a main ainda não tem o Kanban e os indicadores das capturas
      (PRs #4 e #5).

## Projetos internos (não bloqueiam a publicação)

- EiTrade: só entra com o pacote de materiais descrito em `docs/content.md`.
- PLN COVID-19: participação individual, período e autorização da equipe.

## Antes de publicar

- [ ] Revisar as capturas da home nos dois temas e no celular.
- [ ] Aprovação do autor para homologação, merge e deploy (feitos manualmente pelo autor).
