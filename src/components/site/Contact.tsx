import { ArrowUpRight, Download } from "lucide-react";
import type { HomeDictionary } from "@/i18n/home";
import { container } from "./ui";

type ContactProps = {
  ui: HomeDictionary;
  email: string;
  availability: string;
  links: { github: string; linkedin: string };
  resumeUrl: string | null;
};

const display = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Faixa inversa (azul-marinho no tema claro; azul mais claro que o fundo, com filete, no escuro).
export function Contact({ ui, email, availability, links, resumeUrl }: ContactProps) {
  const rows = [
    { label: "LinkedIn", href: links.linkedin, text: display(links.linkedin) },
    { label: "GitHub", href: links.github, text: display(links.github) },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-inverse-border bg-inverse text-inverse-foreground">
      <div className={`${container} grid gap-12 py-section lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end lg:gap-20`}>
        <div className="min-w-0">
          <h2 id="contact-title" className="text-title font-semibold text-inverse-heading">
            {ui.contact.title}
          </h2>
          <p className="mt-3 max-w-[32rem] text-lead text-pretty">{availability}</p>
          <p className="mt-8 text-caption text-inverse-muted">{ui.contact.email}</p>
          <a
            href={`mailto:${email}`}
            className="mt-1 block w-fit max-w-full text-[clamp(1.375rem,0.95rem+1.6vw,2.125rem)] font-semibold tracking-[-0.02em] [overflow-wrap:anywhere] text-inverse-heading underline decoration-inverse-primary decoration-2 underline-offset-8 transition-colors hover:decoration-inverse-heading"
          >
            {email}
          </a>
        </div>

        <div>
          {resumeUrl && (
            <a
              href={resumeUrl}
              download
              type="application/pdf"
              className="mb-6 inline-flex h-11 items-center gap-2 rounded-control bg-inverse-heading px-5 text-small font-semibold text-inverse transition-colors hover:bg-inverse-foreground"
            >
              <Download size={16} aria-hidden="true" />
              {ui.contact.resume}
            </a>
          )}
          <ul className="border-t border-inverse-border">
            {rows.map((row) => (
              <li key={row.label} className="border-b border-inverse-border">
                <a
                  href={row.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex min-h-14 items-center justify-between gap-4 py-2 transition-colors hover:text-inverse-heading"
                >
                  <span className="font-semibold text-inverse-heading">{row.label}</span>
                  <span className="flex min-w-0 items-center gap-1.5 text-small text-inverse-muted group-hover:text-inverse-heading">
                    <span className="truncate">{row.text}</span>
                    <ArrowUpRight size={14} aria-hidden="true" className="shrink-0" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
