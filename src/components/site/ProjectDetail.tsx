import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { HomeDictionary } from "@/i18n/home";
import { cx } from "@/lib/styles";
import type { ProjectView } from "./content";
import { ProjectGallery } from "./ProjectGallery";
import { action, eyebrow } from "./ui";

type Labels = HomeDictionary["project"];

type ProjectDetailProps = {
  project: ProjectView;
  labels: Labels;
  // "dialog": painel da home (título h2, seções h3).
  // "page": página completa do projeto (título h1, seções h2, inclui próximos passos, desafios e aprendizados).
  variant: "dialog" | "page";
  titleId: string;
};

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="grid grid-cols-[1rem_minmax(0,1fr)] text-pretty">
          <span aria-hidden="true" className="text-foreground-muted">
            –
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

type Row = { key: string; title: string; content: ReactNode; show: boolean };

// Conteúdo de um projeto, compartilhado entre o painel da home e a página /projects/<slug>.
// Sem hooks: pode ser renderizado no servidor (página) ou dentro do painel (cliente).
export function ProjectDetail({ project, labels, variant, titleId }: ProjectDetailProps) {
  const page = variant === "page";
  const Title = page ? "h1" : "h2";
  const Heading = page ? "h2" : "h3";
  const meta = [project.category, project.status, project.academic, project.year].filter(Boolean).join(" · ");
  const status = [project.status, project.academic].filter(Boolean).join(" · ");

  // Coluna principal: o produto e o que foi feito.
  const main: Row[] = [
    { key: "problem", title: labels.problem, content: <p className="text-pretty">{project.problem}</p>, show: Boolean(project.problem) },
    { key: "solution", title: labels.solution, content: <p className="text-pretty">{project.solution}</p>, show: Boolean(project.solution) },
    { key: "features", title: labels.features, content: <List items={project.features} />, show: project.features.length > 0 },
    { key: "role", title: labels.role, content: <List items={project.role} />, show: project.role.length > 0 },
    { key: "decisions", title: labels.decisions, content: <List items={project.decisions} />, show: project.decisions.length > 0 },
    { key: "planned", title: labels.planned, content: <List items={project.plannedFeatures} />, show: page && project.plannedFeatures.length > 0 },
    { key: "challenges", title: labels.challenges, content: <List items={project.challenges} />, show: page && project.challenges.length > 0 },
    { key: "learnings", title: labels.learnings, content: <List items={project.learnings} />, show: page && project.learnings.length > 0 },
  ];

  // Coluna lateral: ficha curta.
  const side: Row[] = [
    { key: "stack", title: labels.stack, content: <p>{project.technologies.join(" · ")}</p>, show: project.technologies.length > 0 },
    {
      key: "planned-stack",
      title: labels.plannedStack,
      content: <p className="text-foreground-muted">{project.plannedTechnologies.join(" · ")}</p>,
      show: project.plannedTechnologies.length > 0,
    },
    { key: "status", title: labels.status, content: <p className="font-medium text-heading">{status}</p>, show: Boolean(status) },
    { key: "limitations", title: labels.limitations, content: <List items={project.limitations} />, show: project.limitations.length > 0 },
    { key: "authors", title: labels.authors, content: <p>{project.authors}</p>, show: Boolean(project.authors) },
  ];

  const links = [
    project.live && { href: project.live, label: labels.live, primary: true },
    project.github && { href: project.github, label: labels.code, primary: !project.live },
  ].filter((link): link is { href: string; label: string; primary: boolean } => Boolean(link));

  const render = (rows: Row[]) =>
    rows
      .filter((row) => row.show)
      .map((row) => (
        <section key={row.key} aria-labelledby={`${titleId}-${row.key}`} className="min-w-0">
          <Heading id={`${titleId}-${row.key}`} className={cx(eyebrow, "mb-2.5")}>
            {row.title}
          </Heading>
          {row.content}
        </section>
      ));

  return (
    <div className="@container">
      <header>
        {meta && <p className="text-caption text-foreground-muted">{meta}</p>}
        <Title id={titleId} className={cx("mt-2 font-bold text-balance", page ? "text-display" : "text-title")}>
          {project.title}
        </Title>
        <p className="mt-4 max-w-measure text-lead text-pretty">{project.description}</p>
        {links.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noreferrer" className={cx(link.primary ? action.primary : action.secondary, "h-10 px-4")}>
                  {link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      {project.gallery.length > 0 && (
        <div className="mt-8">
          <ProjectGallery images={project.gallery} labels={labels} />
        </div>
      )}

      <div className="mt-8 grid gap-x-12 gap-y-8 border-t border-border pt-8 @3xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="max-w-measure space-y-7">{render(main)}</div>
        <div className="space-y-7 border-t border-border pt-8 @3xl:border-t-0 @3xl:border-l @3xl:pt-0 @3xl:pl-8">{render(side)}</div>
      </div>
    </div>
  );
}
