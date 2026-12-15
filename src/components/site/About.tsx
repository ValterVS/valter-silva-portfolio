import type { HomeDictionary } from "@/i18n/home";
import type { HomeContent } from "./content";
import { eyebrow } from "./ui";

export function About({ content, ui }: { content: HomeContent; ui: HomeDictionary }) {
  // Formação e experiência já aparecem na seção Experiência; aqui ficam só idiomas e localização.
  const facts = [
    { label: ui.about.languages, value: ui.about.languagesValue },
    { label: ui.about.location, value: ui.about.locationValue },
  ];

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-20">
      <div>
        <div className="max-w-[40rem] space-y-4 text-lead text-pretty">
          {content.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="mt-8 grid gap-2.5 text-small">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-x-4 sm:grid-cols-[7rem_minmax(0,1fr)]">
              <dt className="text-foreground-muted">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div>
        <h3 className={eyebrow}>{ui.about.skills}</h3>
        <p className="mt-1 text-small text-foreground-muted">{ui.about.skillsNote}</p>
        <ul className="mt-5 grid gap-4">
          {content.skills.map((skill) => (
            <li key={skill.name} className="border-l-2 border-border pl-4">
              <p className="font-medium text-heading">{skill.name}</p>
              <p className="mt-0.5 text-small text-foreground-muted">{skill.usedIn}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
