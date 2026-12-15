import type { HomeContent } from "./content";

// Trabalhos para clientes, separados dos projetos próprios. Sem nomes, métricas ou depoimentos.
export function ClientWork({ items }: { items: HomeContent["clients"] }) {
  return (
    <ul className="grid gap-8 md:grid-cols-3 md:gap-10">
      {items.map((item) => (
        <li key={item.id} className="border-t-2 border-heading pt-5">
          <h3 className="text-heading font-semibold">{item.title}</h3>
          <p className="mt-2 text-pretty text-foreground-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
