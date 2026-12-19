import type { Localized } from "@/i18n/config";

// Competências principais da home, sem níveis de domínio. Cada uma mostra onde foi aplicada:
// clientWork só com uso confirmado em trabalhos para clientes (React, Node.js, Java, PostgreSQL e Docker);
// projects só com projetos publicados no site.
export type CoreSkill = { name: Localized; clientWork?: boolean; projects: string[] };

export const coreSkills: CoreSkill[] = [
  { name: { pt: "Java e Spring Boot", en: "Java and Spring Boot" }, clientWork: true, projects: ["EiFreela", "Orça Aí", "Ei, fala!"] },
  { name: { pt: "JavaScript e Node.js", en: "JavaScript and Node.js" }, clientWork: true, projects: ["Jurimetria IA"] },
  { name: { pt: "React e Next.js", en: "React and Next.js" }, clientWork: true, projects: ["Jurimetria IA", "EiFreela", "EiFlow"] },
  { name: { pt: "TypeScript, em aprofundamento", en: "TypeScript, still deepening" }, projects: ["EiFlow", "EiPulse", "EiSena"] },
  { name: { pt: "SQL e PostgreSQL", en: "SQL and PostgreSQL" }, clientWork: true, projects: ["EiFreela", "Jurimetria IA", "EiAudit"] },
  { name: { pt: "Git, Docker e testes automatizados", en: "Git, Docker and automated testing" }, clientWork: true, projects: ["EiFreela", "EiFlow", "EiSena"] },
  { name: { pt: "Integração de IA em aplicações", en: "AI integration in applications" }, projects: ["Jurimetria IA", "EiFreela", "EiPulse"] },
];
