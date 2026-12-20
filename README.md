# Valter Silva — Portfólio

Portfólio profissional de Valter Silva, desenvolvedor de software: apresentação, experiência, trabalhos
para clientes, projetos em destaque e contato, em português e inglês.

🌐 [valtersilva.dev.br](https://www.valtersilva.dev.br)

## Tecnologias

- Next.js (App Router, geração estática), React e TypeScript
- Tailwind CSS 4, com design tokens próprios e temas claro e escuro
- lucide-react (ícones)
- Playwright e axe-core (testes de ponta a ponta e acessibilidade)

## Arquitetura

| Caminho | Conteúdo |
|---|---|
| `src/app/[locale]` | Home, páginas de projeto (`projects/[slug]`), 404 e metadados. O português fica na raiz (`/`) e o inglês em `/en` |
| `src/proxy.ts` | Reescreve a raiz para o idioma padrão e redireciona `/pt/...` para o endereço sem prefixo |
| `src/app/sitemap.ts`, `robots.ts`, `og/[locale]` | Sitemap com hreflang, robots e imagens Open Graph |
| `src/components/site` | Componentes da interface (vitrine, painel de projeto, galeria, menu, tema) |
| `src/data` | Todo o conteúdo profissional: perfil, experiência, formação, clientes, competências e projetos |
| `src/i18n` | Idiomas e textos fixos da interface |
| `src/lib` | JSON-LD, tema e currículo |
| `src/app/design-tokens.css` | Cores, tipografia e espaçamento semânticos, com o contraste documentado |
| `e2e` | Testes Playwright |

Os detalhes do conteúdo ficam em [docs/content.md](docs/content.md).

## Instalação e execução local

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

## Build e verificações

```bash
npm run lint
npm run typecheck
npm run build
npm start        # serve o build de produção
```

## Testes

Na primeira vez, instale o navegador usado pelos testes (fica no cache do Playwright, fora do repositório):

```bash
npx playwright install chromium
```

Depois:

```bash
npm run test:e2e
```

O comando gera o build de produção, sobe o site na porta 3100 (ou na definida em `E2E_PORT`) e roda os
testes em dois perfis: desktop (1440 px) e celular (Pixel 7). Em caso de falha, screenshots e traces ficam
em `test-results/`, que não vai para o Git.

## Adicionar um projeto

1. Crie `src/data/projects/<slug>.ts` (use um projeto existente como modelo).
2. Importe-o em `src/data/projects/index.ts` e defina `visibility`, `home` e `order`.
3. Com `details` preenchido e `visibility: "public"`, o projeto ganha painel na home, página própria e
   entrada no sitemap. Com `visibility: "draft"`, fica só no repositório.

Os campos estão descritos em [docs/content.md](docs/content.md).

## Imagens e currículos

Capturas de tela, imagens de clientes e PDFs dos currículos: veja [docs/assets.md](docs/assets.md).
O que ainda falta para publicar está em [docs/publishing.md](docs/publishing.md).
As imagens são otimizadas com:

```bash
npm run image -- <arquivo.png> projects/<slug>/<nome>
```
