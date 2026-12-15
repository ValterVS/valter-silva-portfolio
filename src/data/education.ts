import type { Localized } from "@/i18n/config";

export type Education = {
  institution: string;
  shortName: string;
  course: Localized;
  // Nome curto do curso, para a síntese da apresentação
  courseShort: Localized;
  status: Localized;
  location: Localized;
  // Ano de conclusão confirmado.
  conclusion?: string;
  note?: Localized;
};

export type Course = {
  title: string;
  instructor: string;
  topics: string[];
};

export const education: Education[] = [
  {
    institution: "Unilins — Centro Universitário de Lins",
    shortName: "Unilins",
    course: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's degree in Software Engineering" },
    courseShort: { pt: "Engenharia de Software", en: "Software Engineering" },
    status: { pt: "Concluída em 2026", en: "Completed in 2026" },
    location: { pt: "Lins, São Paulo", en: "Lins, São Paulo, Brazil" },
    conclusion: "2026",
    note: {
      pt: "Trabalho de conclusão: Jurimetria IA, desenvolvido em dupla com Marcelo Cruz Caceraghi.",
      en: "Capstone project: Jurimetria IA, built as a pair with Marcelo Cruz Caceraghi.",
    },
  },
];

// Usados só na versão antiga (/v1).
export const courses: Course[] = [
  {
    title: "Full-Stack Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    topics: ["React", "Node.js", "Express.js", "PostgreSQL", "Web Development", "Software Engineering fundamentals"],
  },
  {
    title: "Java: do iniciante ao profissional",
    instructor: "Leonardo Moura",
    topics: ["Java", "Spring Boot", "CRUD", "Database Applications", "Backend Development"],
  },
];
