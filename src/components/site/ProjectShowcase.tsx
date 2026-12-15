import { ArrowRight } from "lucide-react";
import Image from "next/image";
import type { HomeDictionary } from "@/i18n/home";
import { cx } from "@/lib/styles";
import type { ProjectView } from "./content";

/*
 * Vitrine em duas colunas (uma no celular). Com captura real, ela abre o item; sem captura, o item
 * é só tipográfico, com um filete no topo, sem área vazia nem imagem provisória.
 * O título é um link para a página do projeto (funciona sem JS e para buscadores); com JS, o
 * ProjectDialog intercepta o clique em [data-project] e abre o painel na própria home.
 * O link cobre o item inteiro (after:absolute), por isso "Ver detalhes" é só visual.
 */
// Moldura fixa 16:10 para alinhar as duas colunas. Capturas próximas dessa proporção preenchem a
// moldura (corte mínimo, ancorado no topo); as demais (celular, janelas nativas, telas muito largas)
// aparecem inteiras, centralizadas, sem corte nem distorção.
const frame = 16 / 10;
const fillsFrame = (image: { width: number; height: number }) => Math.abs(image.width / image.height / frame - 1) <= 0.12;

export function ProjectShowcase({ projects, ui }: { projects: ProjectView[]; ui: HomeDictionary }) {
  return (
    <ul className="grid gap-x-12 gap-y-12 md:grid-cols-2 lg:gap-y-14">
      {projects.map((project) => {
        const cover = project.cover;
        const status = [project.academic, project.stage].filter(Boolean).join(" · ");
        return (
          <li key={project.slug}>
            <article aria-labelledby={`project-${project.slug}`} className={cx("group relative flex h-full flex-col", !cover && "border-t-2 border-heading pt-5")}>
              {cover && (
                <div className="mb-5 overflow-hidden rounded-media border border-border bg-background-subtle transition-colors group-hover:border-border-strong">
                  <Image
                    src={cover.src}
                    alt=""
                    width={cover.width}
                    height={cover.height}
                    sizes="(min-width: 768px) 34rem, 100vw"
                    className={cx(
                      "aspect-[16/10] w-full",
                      fillsFrame(cover) ? "object-cover object-top" : "object-contain p-4 sm:p-6",
                    )}
                  />
                </div>
              )}
              <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-caption text-foreground-muted">
                {project.category && <span>{project.category}</span>}
                {status && <span>{status}</span>}
              </p>
              <h3 id={`project-${project.slug}`} className="mt-2 text-subtitle font-semibold">
                {project.href ? (
                  <a href={project.href} data-project={project.slug} className="transition-colors after:absolute after:inset-0 group-hover:text-primary">
                    {project.title}
                  </a>
                ) : (
                  project.title
                )}
              </h3>
              <p className="mt-2 max-w-[34rem] text-pretty">{project.description}</p>
              {project.keyTechnologies.length > 0 && (
                <p className="mt-3 text-small text-foreground-muted">
                  <span className="sr-only">{ui.projects.stack}: </span>
                  {project.keyTechnologies.join(" · ")}
                </p>
              )}
              {project.href && (
                <span aria-hidden="true" className="mt-auto inline-flex items-center gap-1.5 pt-4 text-small font-semibold text-primary group-hover:underline group-hover:underline-offset-4">
                  {ui.projects.details}
                  <ArrowRight size={16} />
                </span>
              )}
            </article>
          </li>
        );
      })}
    </ul>
  );
}
