import { ArrowRight } from "lucide-react";
import type { HomeDictionary } from "@/i18n/home";
import type { HomeContent } from "./content";
import { arrowLink } from "./ui";

const row = "grid gap-x-8 gap-y-1.5 border-b border-border py-7 first:pt-0 sm:grid-cols-[12rem_minmax(0,1fr)]";

// Mais recente primeiro, com a formação no fim. Mostra só o que está documentado em src/data.
export function ExperienceList({ content, ui }: { content: HomeContent; ui: HomeDictionary }) {
  return (
    <ol className="max-w-[60rem]">
      {content.experience.map((job) => (
        <li key={`${job.company}-${job.role}`} className={row}>
          <p className="text-small text-foreground-muted tabular-nums sm:pt-1">
            {job.start ? (
              <>
                <time dateTime={job.start.iso}>{job.start.label}</time>
                {" – "}
                {job.end ? <time dateTime={job.end.iso}>{job.end.label}</time> : ui.intro.current}
              </>
            ) : (
              job.current && ui.intro.current
            )}
          </p>
          <div>
            <h3 className="text-heading font-semibold">{job.role}</h3>
            <p className="mt-0.5 text-small font-medium text-primary">
              {job.company}
              {job.client && ` · ${ui.experience.client}: ${job.client}`}
            </p>
            <p className="mt-3 max-w-measure text-pretty">{job.summary}</p>
            {job.highlights.length > 0 && (
              <ul className="mt-2 max-w-measure space-y-1">
                {job.highlights.map((item) => (
                  <li key={item} className="grid grid-cols-[1rem_minmax(0,1fr)] text-pretty">
                    <span aria-hidden="true" className="text-foreground-muted">
                      –
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            {job.seeClients && (
              <a href="#clients" className={`${arrowLink} mt-3`}>
                {ui.experience.seeClients}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </div>
        </li>
      ))}
      {content.education.map((item) => (
        <li key={item.course} className={`${row} last:border-b-0 last:pb-0`}>
          <p className="text-small text-foreground-muted tabular-nums sm:pt-1">
            {item.start && item.end ? (
              <>
                <time dateTime={item.start.iso}>{item.start.label}</time>
                {" – "}
                <time dateTime={item.end.iso}>{item.end.label}</time>
              </>
            ) : (
              item.status
            )}
          </p>
          <div>
            <h3 className="text-heading font-semibold">{item.course}</h3>
            <p className="mt-0.5 text-small font-medium text-primary">
              {ui.experience.education} · {item.institution}, {item.location}
            </p>
            {item.note && <p className="mt-3 max-w-measure text-pretty">{item.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
