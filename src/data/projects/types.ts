import type { Localized } from "@/i18n/config";

// Usadas na versão antiga do site (/v1) para filtrar a lista e rotular os cartões.
export type ProjectCategory = "backend" | "fullstack" | "ai" | "games" | "academic";
export type ProjectStatus = "in-progress" | "completed" | "mvp";

/*
 * Estado atual, do menos ao mais validado. Não trate testes simulados como homologação real.
 * implemented        código implementado e testado, ainda sem validação ponta a ponta
 * validated-offline  fluxos validados com dados de teste e serviços externos simulados
 * validated-locally  aplicação executada e testada localmente com banco de dados real
 * published          publicado e acessível on-line
 */
export type ProjectStage = "implemented" | "validated-offline" | "validated-locally" | "published";

export type ProjectState = {
  stage: ProjectStage;
  // Como foi validado (testes, CI, demo), em itens curtos.
  validation?: Localized<string[]>;
  // Funcionalidades ou integrações ainda pendentes.
  pending?: Localized<string[]>;
};

// Desenvolvido sozinho, em dupla ou em equipe (aparece em "Minha contribuição").
export type Authorship = "solo" | "pair" | "team";

// Origem do trabalho (classificação interna, não vira rótulo visual):
// personal = produto próprio · academic = trabalho da graduação · team = projeto em equipe.
// Trabalhos para clientes ficam em src/data/clients.ts.
export type ProjectKind = "personal" | "academic" | "team";

// draft: conteúdo interno, ainda sem evidências aprovadas. Não aparece na home, não ganha página
// nem entra no sitemap. Mude para "public" só depois de revisar o texto e as evidências.
export type ProjectVisibility = "public" | "draft";

// Onde o projeto aparece na home: vitrine principal (duas colunas) ou lista de outros projetos.
// Sem valor, o projeto não aparece na home (mas mantém a página, se tiver details).
export type HomePlacement = "featured" | "list";

export type ProjectDetails = {
  // Visão geral em linguagem simples, para quem não é da área.
  overview?: Localized;
  problem?: Localized;
  solution?: Localized;
  // Engenharia: só as decisões mais relevantes (arquitetura, dados, segurança, testes, integrações).
  architecture?: Localized<string[]>;
  // Funcionalidades já implementadas e funcionando.
  features?: Localized<string[]>;
  // Funcionalidades planejadas: só na página completa, sempre identificadas como próximos passos.
  plannedFeatures?: Localized<string[]>;
  challenges?: Localized<string[]>;
  learnings?: Localized<string[]>;
  // Minha contribuição, em 1 a 3 itens curtos.
  role?: Localized<string[]>;
};

// Captura de tela real do projeto, salva em public/projects/<slug>/ (veja docs/assets.md).
export type ProjectScreenshot = {
  // Caminho público, ex.: "/projects/orca-ai/01-clientes.webp"
  src: string;
  // Dimensões reais do arquivo: definem a composição da galeria e evitam deslocamento de layout.
  width: number;
  height: number;
  // O que a tela mostra, nos dois idiomas (texto alternativo da imagem)
  alt: Localized;
  // Legenda opcional, exibida abaixo da imagem na galeria.
  caption?: Localized;
};

export type Project = {
  slug: string;
  kind: ProjectKind;
  visibility: ProjectVisibility;
  home?: HomePlacement;
  // Ordem dentro da vitrine ou da lista (menor primeiro). Sem valor, vale a ordem de index.ts.
  order?: number;
  authorship?: Authorship;
  title: string | Localized;
  description: Localized;
  categories: ProjectCategory[];
  // Rótulo antigo, usado só em /v1. No site atual vale state.
  status?: ProjectStatus;
  state?: ProjectState;
  technologies: string[];
  plannedTechnologies?: string[];
  // Links públicos. Só os que representam o projeto apresentado (veja pendingLinks).
  github?: string;
  live?: string;
  // Registro interno de links que ainda não podem ser publicados (main vazia, PRs em rascunho,
  // repositório privado). Nunca é exibido.
  pendingLinks?: { github?: string; reason: string };
  // Capa da vitrine. Sem valor, usa a primeira captura da galeria; sem nenhuma, o item é só texto.
  cover?: ProjectScreenshot;
  // Galeria: só capturas reais, já revisadas (sem dados pessoais). Sem capturas, não há galeria.
  screenshots?: ProjectScreenshot[];
  // Destaque na versão antiga (/v1).
  featured?: boolean;
  // Linha de categoria e tecnologias principais da home (subconjunto de technologies).
  category?: Localized;
  keyTechnologies?: string[];
  year?: string;
  authors?: string;
  // Evidências verificadas (testes, CI, demo). Registro interno para revisão; não é exibido.
  evidence?: string[];
  // Com details preenchido (e visibility "public"), o projeto ganha a página /projects/<slug>.
  details?: ProjectDetails;
};
