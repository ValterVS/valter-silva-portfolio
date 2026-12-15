import type { Project } from "./types";

export const taBarato: Project = {
  slug: "ta-barato",
  kind: "academic",
  visibility: "public",
  title: "Tá Barato",
  description: {
    pt: "Pesquisa de preços de produtos em mercados, com dados inseridos pelos próprios estabelecimentos. Cada busca mostra o mercado mais barato no topo.",
    en: "Product price search across supermarkets, with data entered by the stores themselves. Every search shows the cheapest store first.",
  },
  categories: ["academic"],
  year: "2023",
  technologies: ["PHP", "MySQL / MariaDB", "JavaScript", "HTML", "CSS"],
  github: "https://github.com/ValterVS/tabarato",
  details: {
    features: {
      pt: [
        "Busca por produto com os mercados ordenados do mais barato para o mais caro.",
        "Área do mercado para atualizar preço e estoque dos próprios produtos.",
        "Área administrativa para editar e excluir mercados.",
        "Triggers no banco: a data é atualizada a cada mudança de preço e novos mercados já nascem com o catálogo de produtos.",
        "Formatação e validação de CNPJ no cadastro.",
      ],
      en: [
        "Product search with stores sorted from cheapest to most expensive.",
        "Store area to update the price and stock of its own products.",
        "Admin area to edit and delete stores.",
        "Database triggers: the date updates on every price change and new stores start with the product catalog.",
        "CNPJ formatting and validation on signup.",
      ],
    },
  },
};
