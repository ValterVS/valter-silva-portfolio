import type { Localized } from "@/i18n/config";

// Competências principais da home, sem níveis de domínio. Cada uma mostra onde foi aplicada:
// "professional" só com uso confirmado em trabalho; "projects" só com projetos publicados no site.
export type CoreSkill = { name: Localized; professional?: string[]; projects: string[] };

export const coreSkills: CoreSkill[] = [
  { name: { pt: "Java e Spring Boot", en: "Java and Spring Boot" }, projects: ["EiFreela", "Orça Aí", "Ei, fala!", "EiTanol"] },
  { name: { pt: "JavaScript e Node.js", en: "JavaScript and Node.js" }, professional: ["Linx"], projects: ["Jurimetria IA"] },
  { name: { pt: "React e Next.js", en: "React and Next.js" }, projects: ["Jurimetria IA", "EiFreela", "EiAudit"] },
  { name: { pt: "TypeScript, em aprofundamento", en: "TypeScript, still deepening" }, projects: ["EiAudit", "EiFreela", "EiSena"] },
  { name: { pt: "SQL e PostgreSQL", en: "SQL and PostgreSQL" }, projects: ["EiFreela", "Jurimetria IA", "EiAudit"] },
  { name: { pt: "Git, Docker e testes automatizados", en: "Git, Docker and automated testing" }, projects: ["EiFreela", "EiAudit", "Orça Aí"] },
  { name: { pt: "Integração de IA em aplicações", en: "AI integration in applications" }, projects: ["Jurimetria IA", "EiFreela"] },
];
