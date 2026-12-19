import type { Localized } from "@/i18n/config";

// Competências da home, agrupadas por área e sem níveis de domínio.
// Não indicar aqui onde cada uma foi usada: o contexto aparece nas experiências e nos projetos.
// Uso em trabalhos para clientes confirmado só para Java, React, Node.js, PostgreSQL e Docker
// (src/data/experience.ts); não atribuir Spring Boot, Next.js, Git ou testes a trabalhos remunerados.
export type SkillGroup = { area: Localized; items: Localized<string[]> };

export const skillGroups: SkillGroup[] = [
  {
    area: { pt: "Backend", en: "Backend" },
    items: { pt: ["Java", "Spring Boot", "Node.js"], en: ["Java", "Spring Boot", "Node.js"] },
  },
  {
    area: { pt: "Frontend", en: "Frontend" },
    items: { pt: ["JavaScript", "React", "Next.js", "TypeScript"], en: ["JavaScript", "React", "Next.js", "TypeScript"] },
  },
  {
    area: { pt: "Dados", en: "Data" },
    items: { pt: ["SQL", "PostgreSQL"], en: ["SQL", "PostgreSQL"] },
  },
  {
    area: { pt: "Ferramentas e qualidade", en: "Tools and quality" },
    items: { pt: ["Git", "Docker", "testes automatizados"], en: ["Git", "Docker", "automated testing"] },
  },
  {
    area: { pt: "IA aplicada", en: "Applied AI" },
    items: { pt: ["Integração de modelos de IA em aplicações"], en: ["Integrating AI models into applications"] },
  },
];
