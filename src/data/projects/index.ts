import { archivedProjects } from "./archived";
import { centralDeCurriculos } from "./central-de-curriculos";
import { draftProjects } from "./drafts";
import { eiaudit } from "./eiaudit";
import { eifala } from "./eifala";
import { eifounder } from "./eifounder";
import { eifreela } from "./eifreela";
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
 * Um arquivo por projeto. Para adicionar um projeto: crie <slug>.ts, importe aqui e inclua na lista.
 * Para adicionar um projeto: crie <slug>.ts, importe aqui e defina visibility, home e order.
 * Os componentes da home não precisam mudar. Sem order, vale a posição nesta lista.
 */
export const allProjects: Project[] = [
  // Vitrine
  jurimetriaIa,
  eifreela,
  eiaudit,
  eifounder,
  // Outros projetos
  orcaAi,
  eifala,
  eisena,
  eiradar,
  eitanol,
  // Só página própria (projetos acadêmicos antigos)
  taBarato,
  centralDeCurriculos,
  // Só na versão antiga (/v1)
  ...archivedProjects,
  // Internos, não publicados
  ...draftProjects,
];

// Tudo o que pode ser publicado. Rascunhos nunca saem daqui.
export const projects: Project[] = allProjects.filter((project) => project.visibility === "public");

// Ordem: campo order (menor primeiro); sem order, vale a posição em allProjects.
const byOrder = (list: Project[]) =>
  list
    .map((project, index) => ({ project, rank: project.order ?? Number.MAX_SAFE_INTEGER, index }))
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map(({ project }) => project);

export const featuredProjects = byOrder(projects.filter((project) => project.home === "featured"));
export const listedProjects = byOrder(projects.filter((project) => project.home === "list"));

// Projetos com página /projects/<slug> (e painel na home).
export const projectsWithPages = projects.filter((project) => project.details);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
