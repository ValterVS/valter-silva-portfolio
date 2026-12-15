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

/*
 * Um arquivo por projeto. Para adicionar um projeto: crie <slug>.ts, importe aqui e inclua na lista.
 * A ordem da lista é a ordem no site (vitrine e lista de outros projetos).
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

export const featuredProjects = projects.filter((project) => project.home === "featured");
export const listedProjects = projects.filter((project) => project.home === "list");

// Projetos com página /projects/<slug> (e painel na home).
export const projectsWithPages = projects.filter((project) => project.details);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
