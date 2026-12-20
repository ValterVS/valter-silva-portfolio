# Conteúdo do site

Todo o conteúdo profissional fica em `src/data`. Os textos de interface ficam em `src/i18n/home.ts`.

| Arquivo | Conteúdo |
|---|---|
| `profile.ts` | Nome, links, apresentação, disponibilidade, texto de "Sobre" e currículos |
| `experience.ts` | Experiências profissionais, da mais recente para a mais antiga |
| `education.ts` | Formação |
| `clients.ts` | Trabalhos para clientes (separados dos projetos próprios) |
| `skills.ts` | Competências técnicas agrupadas por área (sem níveis e sem indicar onde foram usadas) |
| `projects/<slug>.ts` | Um arquivo por projeto; a lista e a ordem ficam em `projects/index.ts` |

## Projetos

Para adicionar um projeto, crie `src/data/projects/<slug>.ts`, importe-o em `projects/index.ts` e
inclua-o em `allProjects`. Os componentes da home não precisam mudar.

A seleção e a ordem da home ficam em um só lugar, `homeLayout` em `projects/index.ts`: `featured` é a
vitrine (duas colunas, com capa) e `list` são os outros projetos. Para trocar a vitrine, basta mover os
slugs. Um slug inexistente ou de rascunho interrompe o build.

| Campo | Uso |
|---|---|
| `visibility` | `"public"` publica; `"draft"` é só interno: fora da home, sem página e fora do sitemap |
| `kind` / `authorship` | Origem (`personal`, `academic`, `team`) e autoria (`solo`, `pair`, `team`, exibida em "Minha contribuição") |
| `category`, `description`, `keyTechnologies` | Linha de categoria, descrição curta e tecnologias principais da vitrine |
| `technologies` | Só as tecnologias relevantes, não a lista de bibliotecas |
| `state` | `stage` (`implemented`, `validated-offline`, `validated-locally`, `online-demo`, `published`), `validation` e `pending` |
| `github`, `live`, `liveKind` | Só links públicos que representam o projeto; `liveKind: "demo"` rotula o link como demonstração |
| `githubBranch` | Branch com a versão apresentada quando a main ainda não a contém: o link abre a branch e o painel explica o motivo. Remova quando a main for atualizada |
| `version` | Versão documentada (aplicativos desktop), exibida no cabeçalho do projeto |
| `pendingLinks` | Registro interno de links que ainda não podem ser publicados; nunca é exibido |
| `cover`, `screenshots` | Capa da vitrine (sem valor, usa a primeira captura; aponte para uma captura da galeria em vez de duplicar o arquivo) e galeria (veja `docs/assets.md`) |
| `galleryNote` | Contexto das capturas (dados fictícios, modo de demonstração, integrações desligadas), abaixo da galeria |
| `evidence` | Registro interno das evidências verificadas; não é exibido |

`details` segue a ordem do painel: `overview` (linguagem simples), `problem`, `solution`, `role`
(contribuição), `features` (só o que está implementado), `architecture` (as decisões de engenharia mais
relevantes). `plannedFeatures`, `challenges` e `learnings` aparecem só na página completa.

Não publique funcionalidades planejadas como implementadas, nem trate testes com serviços simulados como
homologação real: use `validated-offline` e descreva o que falta em `pending`.

## Links

| Projeto | Situação |
|---|---|
| EiFreela | Link aberto na branch `fix/release-readiness` (PR #5, rascunho), que contém o Kanban, os indicadores e a IA das capturas; a main (PRs #1 a #3) não os tem. Mesmo link dos dois currículos. Ao atualizar a main, remova `githubBranch` |
| Jurimetria IA | Repositório e demonstração publicados (Render) |
| EiSena | Repositório e demonstração na Vercel, rotulada como demonstração: o lançamento oficial ainda não aconteceu. A main (ef7bc3b) é a versão descrita; há branches posteriores ainda não integradas |
| EiFlow, EiPulse | Sem repositório, demonstração ou download públicos confirmados; nenhum instalador é publicado |
| EiAudit, EiFounder, EiRadar | Main só com o commit inicial; a implementação está em PRs de rascunho. Depois de levá-la para a main, mova a URL de `pendingLinks.github` para `github` |

## Pendentes de aprovação (rascunhos em `projects/drafts.ts`)

**EiTrade** (repositório privado; a falta de acesso não indica menor maturidade). Para publicar, envie
o mesmo pacote dos outros projetos: `cover.png`, `screenshots/`, `project-info.md` e
`screenshots-manifest.json`, com descrição, funcionalidades implementadas, tecnologias, estado atual
(o que foi validado e como), links autorizados e capturas revisadas.

**PLN COVID-19**: sua participação individual (o que você desenvolveu no projeto em equipe), o período e
a confirmação de que o repositório da equipe pode ser citado.

**EiPetDev**: ainda em planejamento; não deve aparecer até haver implementação.
