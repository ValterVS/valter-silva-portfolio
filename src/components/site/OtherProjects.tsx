import { ArrowRight } from "lucide-react";
import type { HomeDictionary } from "@/i18n/home";
import type { ProjectView } from "./content";

// Lista compacta: nome, descrição, tecnologias principais e status. Sem tabela, sem medidores.
export function OtherProjects({ projects, ui }: { projects: ProjectView[]; ui: HomeDictionary }) {
  return (
    <ul className="border-t border-border">
      {projects.map((project) => {
        const status = [project.academic, project.status].filter(Boolean).join(" · ");
        return (
          <li key={project.slug} className="border-b border-border">
            <article
              aria-labelledby={`project-${project.slug}`}
              className="group relative grid gap-x-8 gap-y-1.5 py-5 md:grid-cols-[11rem_minmax(0,1fr)] lg:grid-cols-[12rem_minmax(0,1fr)_15rem_1.25rem]"
            >
              <h3 id={`project-${project.slug}`} className="text-heading font-semibold">
                {project.href ? (
                  <a href={project.href} data-project={project.slug} className="transition-colors after:absolute after:inset-0 group-hover:text-primary">
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="text-pretty md:col-start-2">{project.description}</p>
              <p className="flex flex-wrap gap-x-3 text-small text-foreground-muted md:col-start-2 lg:col-start-3 lg:row-start-1 lg:flex-col lg:text-right">
                {project.keyTechnologies.length > 0 && (
                  <span>
                    <span className="sr-only">{ui.projects.stack}: </span>
                    {project.keyTechnologies.join(" · ")}
                  </span>
                )}
                {status && <span className="text-caption">{status}</span>}
              </p>
              {project.href && (
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="hidden text-foreground-muted transition-colors group-hover:text-primary lg:col-start-4 lg:row-start-1 lg:mt-1 lg:block"
                />
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
