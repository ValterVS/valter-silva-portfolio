import type { ReactNode } from "react";
import { cx } from "@/lib/styles";
import { container } from "./ui";

type SectionProps = {
  id: string;
  title: string;
  description?: string;
  // Faixa em surface (fundo levemente acinzentado), para dar destaque a uma seção.
  band?: boolean;
  children: ReactNode;
};

// Seção da home: título à esquerda e descrição curta à direita no desktop, conteúdo abaixo.
export function Section({ id, title, description, band = false, children }: SectionProps) {
  const headingId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cx("py-section", band ? "surface-band bg-background-subtle" : "border-t border-border")}
    >
      <div className={container}>
        <div className="mb-block grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end lg:gap-12">
          <h2 id={headingId} className="text-title font-semibold text-balance">
            {title}
          </h2>
          {description && <p className="max-w-[34rem] text-pretty text-foreground-muted lg:justify-self-end">{description}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
