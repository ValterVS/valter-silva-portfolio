import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { HomeContent } from "./content";
import { textLink } from "./ui";

// Trabalhos para clientes, separados dos projetos próprios. Sem nomes, métricas ou depoimentos.
// Imagem, tecnologias e link só aparecem quando forem autorizados e declarados em src/data/clients.ts.
export function ClientWork({ items }: { items: HomeContent["clients"] }) {
  return (
    <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
      {items.map((item) => (
        <li key={item.id} className={item.image ? "" : "border-t-2 border-heading pt-5"}>
          {item.image && (
            <div className="mb-5 overflow-hidden rounded-media border border-border bg-background">
              <Image
                src={item.image.src}
                alt={item.image.alt}
                width={item.image.width}
                height={item.image.height}
                sizes="(min-width: 768px) 22rem, 100vw"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>
          )}
          <h3 className="text-heading font-semibold">{item.title}</h3>
          <p className="mt-2 text-pretty text-foreground-muted">{item.description}</p>
          {item.technologies.length > 0 && <p className="mt-3 text-small text-foreground-muted">{item.technologies.join(" · ")}</p>}
          {item.link && (
            <a href={item.link.href} target="_blank" rel="noreferrer" className={`${textLink} mt-3 inline-flex items-center gap-1 text-small`}>
              {item.link.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
