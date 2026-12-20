import { centralDeCurriculos } from "./central-de-curriculos";
import { draftProjects } from "./drafts";
import { eiaudit } from "./eiaudit";
import { eifala } from "./eifala";
import { eiflow } from "./eiflow";
import { eifounder } from "./eifounder";
import { eifreela } from "./eifreela";
import { eipulse } from "./eipulse";
import { eiradar } from "./eiradar";
import { eisena } from "./eisena";
import { eitanol } from "./eitanol";
import { jurimetriaIa } from "./jurimetria-ia";
import { orcaAi } from "./orca-ai";
import { taBarato } from "./ta-barato";
import type { Project } from "./types";

export type * from "./types";

// Capa do projeto: a capa declarada ou, sem ela, a primeira captura da galeria.
export const projectCover = (project: Project) => project.cover ?? project.screenshots?.[0];

/*
 * Um arquivo por projeto. Para adicionar um projeto: crie <slug>.ts, importe aqui e inclua em
 * allProjects. Para exibi-lo na home, inclua o slug em homeLayout.
 */
export const allProjects: Project[] = [
  eifreela,
  jurimetriaIa,
  eiflow,
  eipulse,
  eiaudit,
  eifounder,
  eisena,
  orcaAi,
  eifala,
  eiradar,
  eitanol,
  // Só página própria (projetos acadêmicos antigos)
  taBarato,
  centralDeCurriculos,
  // Internos, não publicados
  ...draftProjects,
];

/*
 * Seleção e ordem da home, em um só lugar: para trocar a vitrine ou reordenar, mova os slugs.
 * featured: vitrine principal (duas colunas, com capa) · list: outros projetos.
 * Projetos públicos fora daqui continuam com a página própria, se tiverem details.
 */
export const homeLayout = {
  featured: ["eifreela", "jurimetria-ia", "eiflow", "eipulse"],
  list: ["eiaudit", "eifounder", "eisena", "orca-ai", "eifala", "eiradar", "eitanol"],
};

// Tudo o que pode ser publicado. Rascunhos nunca saem daqui.
export const projects: Project[] = allProjects.filter((project) => project.visibility === "public");

// Slug inexistente ou de rascunho na home quebra o build, em vez de sumir em silêncio.
const resolve = (slugs: string[]) =>
  slugs.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) throw new Error(`homeLayout: "${slug}" não existe ou não é público.`);
    return project;
  });

export const featuredProjects = resolve(homeLayout.featured);
export const listedProjects = resolve(homeLayout.list);

// Projetos com página /projects/<slug> (e painel na home).
export const projectsWithPages = projects.filter((project) => project.details);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
