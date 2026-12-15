# Conteúdo do site

Todo o conteúdo profissional fica em `src/data`. Os textos de interface ficam em `src/i18n/home.ts`.

| Arquivo | Conteúdo |
|---|---|
| `profile.ts` | Nome, links, apresentação, disponibilidade, texto de "Sobre" e currículos |
| `experience.ts` | Experiências profissionais, da mais recente para a mais antiga |
| `education.ts` | Formação |
| `clients.ts` | Trabalhos para clientes (separados dos projetos próprios) |
| `skills.ts` | Competências principais da home (sem níveis de domínio) |
| `projects/<slug>.ts` | Um arquivo por projeto; a lista e a ordem ficam em `projects/index.ts` |

## Projetos

Para adicionar um projeto, crie `src/data/projects/<slug>.ts`, importe-o em `projects/index.ts` e
defina `visibility`, `home` e `order`. Os componentes da home não precisam mudar.

| Campo | Uso |
|---|---|
| `visibility` | `"public"` publica; `"draft"` é só interno: fora da home, sem página e fora do sitemap |
| `home` / `order` | `"featured"` (vitrine) ou `"list"` (outros projetos); `order` define a posição (menor primeiro) |
| `kind` / `authorship` | Origem (`personal`, `academic`, `team`) e autoria (`solo`, `pair`, `team`, exibida em "Minha contribuição") |
| `category`, `description`, `keyTechnologies` | Linha de categoria, descrição curta e tecnologias principais da vitrine |
| `technologies` | Só as tecnologias relevantes, não a lista de bibliotecas |
| `state` | `stage` (`implemented`, `validated-offline`, `validated-locally`, `published`), `validation` e `pending` |
| `github`, `live` | Só links públicos que representam o projeto apresentado |
| `pendingLinks` | Registro interno de links que ainda não podem ser publicados; nunca é exibido |
| `cover`, `screenshots` | Capa da vitrine (sem valor, usa a primeira captura) e galeria (veja `docs/assets.md`) |
| `evidence` | Registro interno das evidências verificadas; não é exibido |

`details` segue a ordem do painel: `overview` (linguagem simples), `problem`, `solution`, `role`
(contribuição), `features` (só o que está implementado), `architecture` (as decisões de engenharia mais
relevantes). `plannedFeatures`, `challenges` e `learnings` aparecem só na página completa.

Não publique funcionalidades planejadas como implementadas, nem trate testes com serviços simulados como
homologação real: use `validated-offline` e descreva o que falta em `pending`.

## Links que precisam ser regularizados

| Projeto | Situação | Para publicar o link |
|---|---|---|
| EiFreela | PRs #1 a #3 já estão na main; notificações, backup e testes finais estão nos PRs #4 e #5, em rascunho | Concluir os PRs #4 e #5 |
| EiAudit | Main só com o commit inicial; implementação nos PRs #1 a #3, em rascunho | Levar a implementação para a main |
| EiFounder | Main só com o commit inicial; implementação nos PRs #1 a #5, em rascunho | Levar a implementação para a main |
| EiRadar | Main só com o commit inicial; implementação em PRs em rascunho | Levar a implementação para a main |

Depois de regularizar, mova a URL de `pendingLinks.github` para `github`.

## Pendentes de aprovação (rascunhos em `projects/drafts.ts`)

**EiTrade e AiPulse** (repositórios privados; a falta de acesso não indica menor maturidade). Para publicar:

1. Descrição curta e visão geral: para quem é e que problema resolve.
2. Funcionalidades realmente implementadas.
3. Tecnologias principais e decisões de engenharia que quer destacar.
4. Estado atual: o que foi validado, como (testes, CI, uso real) e o que falta.
5. Links: se o repositório continua privado, se há demonstração pública ou se só haverá capturas.
6. Capturas reais revisadas (sem dados pessoais, chaves ou contas).
7. Para o AiPulse: versão do Windows testada e se existe instalador ou build distribuível.

**PLN COVID-19**: sua participação individual (o que você desenvolveu no projeto em equipe), o período e
a confirmação de que o repositório da equipe pode ser citado.

**EiPetDev**: ainda em planejamento; não deve aparecer até haver implementação.
