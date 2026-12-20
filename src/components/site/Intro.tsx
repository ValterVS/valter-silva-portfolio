import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { HomeDictionary } from "@/i18n/home";
import { cx } from "@/lib/styles";
import type { HomeContent } from "./content";
import { action, arrowLink, container, eyebrow, textLink } from "./ui";

type IntroProps = { ui: HomeDictionary; content: HomeContent; resumeUrl: string | null };

function When({ item, current }: { item: HomeContent["path"][number]; current: string }) {
  if (item.note) return <>{item.note}</>;
  if (!item.start) return <>{item.current ? current : null}</>;
  return (
    <>
      <time dateTime={item.start.iso}>{item.start.label}</time>
      {" – "}
      {item.end ? <time dateTime={item.end.iso}>{item.end.label}</time> : current}
    </>
  );
}

// Apresentação: nome, cargo, texto, disponibilidade e ações; ao lado, a síntese da trajetória.
export function Intro({ ui, content, resumeUrl }: IntroProps) {
  const social = [
    { href: content.links.github, label: "GitHub" },
    { href: content.links.linkedin, label: "LinkedIn" },
  ];

  return (
    <section
      aria-labelledby="intro-title"
      className={cx(container, "grid gap-12 pt-10 pb-14 sm:pt-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-20 lg:pt-14 lg:pb-12")}
    >
      <div>
        <h1 id="intro-title" className="text-display font-bold text-balance">
          {content.name}
        </h1>
        <p className="mt-3 text-subtitle font-medium text-primary">{ui.intro.role}</p>
        <div className="mt-6 max-w-[37rem] space-y-3 text-lead text-pretty">
          {content.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <p className="mt-5 flex items-start gap-2.5 text-small font-medium text-heading">
          <span aria-hidden="true" className="mt-[0.55em] size-2 shrink-0 rounded-full bg-available" />
          {content.availability}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#projects" className={action.primary}>
            {ui.intro.projects}
          </a>
          {resumeUrl && (
            <a href={resumeUrl} download type="application/pdf" className={action.secondary}>
              {ui.nav.resumeLong}
            </a>
          )}
          <a href="#contact" className={cx(arrowLink, "px-2 text-small")}>
            {ui.intro.contact}
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 text-small">
          {social.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noreferrer" className={`${textLink} inline-flex min-h-11 items-center gap-1 text-foreground-muted`}>
                {link.label}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <aside aria-labelledby="path-title" className="border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-1 lg:pl-8">
        <h2 id="path-title" className={eyebrow}>
          {ui.intro.path}
        </h2>
        <ol className="mt-3">
          {content.path.map((item) => (
            <li key={item.org} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 border-b border-border py-3.5">
              <p className="font-semibold text-heading">{item.org}</p>
              <p className="col-start-1 text-small">{item.role}</p>
              <p className="col-start-2 row-start-1 text-right text-caption text-foreground-muted tabular-nums">
                <When item={item} current={ui.intro.current} />
              </p>
            </li>
          ))}
        </ol>
        <a href="#experience" className={cx(arrowLink, "mt-2 text-small")}>
          {ui.intro.fullExperience}
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </aside>
    </section>
  );
}
