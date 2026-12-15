import type { Localized } from "@/i18n/config";

// Usadas na versão antiga do site (/v1) para filtrar a lista.
export type ProjectCategory = "backend" | "fullstack" | "ai" | "games" | "academic";
export type ProjectStatus = "in-progress" | "completed" | "mvp";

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
  problem?: Localized;
  solution?: Localized;
  architecture?: Localized<string[]>;
  // Funcionalidades já implementadas e funcionando.
  features?: Localized<string[]>;
  // Funcionalidades planejadas: só na página completa, sempre identificadas como próximos passos.
  plannedFeatures?: Localized<string[]>;
  challenges?: Localized<string[]>;
  learnings?: Localized<string[]>;
  // Minha participação, em 1 a 3 itens curtos.
  role?: Localized<string[]>;
  // Limitações reais do estado atual (integrações simuladas, módulos pendentes…).
  limitations?: Localized<string[]>;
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
};

export type Project = {
  slug: string;
  kind: ProjectKind;
  visibility: ProjectVisibility;
  home?: HomePlacement;
  title: string | Localized;
  description: Localized;
  categories: ProjectCategory[];
  status?: ProjectStatus;
  technologies: string[];
  plannedTechnologies?: string[];
  github?: string;
  live?: string;
  // Só capturas reais, já revisadas (sem dados pessoais). A primeira também é a imagem de
  // compartilhamento da página do projeto. Sem capturas, o projeto aparece só com texto.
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
