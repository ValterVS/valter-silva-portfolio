import type { Localized } from "@/i18n/config";

/*
 * Trabalhos realizados para clientes, separados dos projetos próprios (src/data/projects).
 * Sem nomes de clientes, resultados, depoimentos, tecnologias ou imagens não autorizados.
 * Campos opcionais ficam prontos para detalhes aprovados na próxima etapa.
 */
export type ClientWork = {
  id: string;
  title: Localized;
  description: Localized;
  // Preencha só com autorização do cliente.
  client?: string;
  technologies?: string[];
  link?: string;
};

export const clientWork: ClientWork[] = [
  {
    id: "erp",
    title: { pt: "ERP para comércio local", en: "ERP for a local store" },
    description: {
      pt: "Desenvolvimento de um sistema de gestão para atender às necessidades de um mercado.",
      en: "A management system built to meet the needs of a local market.",
    },
  },
  {
    id: "shopify",
    title: { pt: "E-commerce Shopify", en: "Shopify e-commerce" },
    description: {
      pt: "Configuração e ajustes de lojas virtuais.",
      en: "Setting up and adjusting online stores.",
    },
  },
  {
    id: "landing-pages",
    title: { pt: "Landing pages", en: "Landing pages" },
    description: {
      pt: "Desenvolvimento de páginas de apresentação e divulgação para negócios.",
      en: "Presentation and promotional pages for businesses.",
    },
  },
];
