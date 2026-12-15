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

Campos que controlam onde cada projeto aparece:

- `visibility`: `"public"` publica; `"draft"` mantém o projeto só como conteúdo interno. Rascunhos não
  aparecem na home, não ganham página e não entram no sitemap.
- `home`: `"featured"` (vitrine em duas colunas), `"list"` (outros projetos) ou ausente (só a página).
- `details`: com detalhes preenchidos, o projeto ganha a página `/projects/<slug>` e o painel na home.
- `kind`: origem do trabalho (`personal`, `academic`, `team`). Classificação interna, não vira rótulo.

Dentro de `details`, `features` são funcionalidades implementadas; `plannedFeatures` são próximos passos
(só na página completa); `limitations` são as limitações reais do estado atual. `evidence` é um
registro interno das evidências verificadas e não é exibido.

Não publique funcionalidades planejadas como implementadas, nem projetos sem evidências revisadas.

## Pendentes de aprovação (rascunhos em `projects/drafts.ts`)

- EiTrade e AiPulse: repositórios privados ainda não revisados.
- PLN COVID-19: participação individual no projeto em equipe ainda não descrita.
