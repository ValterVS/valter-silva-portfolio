import type { Project } from "./types";

export const centralDeCurriculos: Project = {
  slug: "central-de-curriculos",
  kind: "academic",
  visibility: "public",
  title: "Central de Currículos",
  description: {
    pt: "Projeto acadêmico da Unilins para aproximar empresas de alunos em fase final ou já formados, com cadastro e gestão de currículos.",
    en: "Academic project at Unilins connecting companies with students close to graduating or already graduated, through résumé registration and management.",
  },
  categories: ["academic"],
  year: "2023",
  technologies: ["PHP", "MySQL / MariaDB", "JavaScript", "HTML", "CSS"],
  github: "https://github.com/ValterVS/Central-de-Curriculos",
  details: {
    features: {
      pt: [
        "Listagem pública dos alunos com currículo preenchido: nome, curso e tipo de vaga desejada.",
        "Cadastro, login, edição e exclusão do próprio currículo.",
        "Experiência profissional e qualificações técnicas como campos opcionais.",
      ],
      en: [
        "Public list of students with a completed résumé: name, course and desired position type.",
        "Signup, login, editing and deletion of one's own résumé.",
        "Professional experience and technical skills as optional fields.",
      ],
    },
  },
};
