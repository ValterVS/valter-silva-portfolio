import type { Localized } from "@/i18n/config";

export const siteUrl = "https://www.valtersilva.dev.br";

// Dados pessoais e links exibidos no site. Substitua aqui se algo mudar.
export const profile = {
  name: "Valter da Silva",
  brand: "Valter Silva",
  initials: "VS",
  role: "Software Developer",
  email: "contato@valtersilva.dev.br",
  // Telefone opcional. Preencha (ex.: "+55 14 99999-9999") e ative showPhone para exibir no contato.
  phone: null as string | null,
  showPhone: false,
  location: {
    pt: "Lins, São Paulo, Brasil",
    en: "Lins, São Paulo, Brazil",
  } satisfies Localized,
  links: {
    github: "https://github.com/ValterVS",
    repositories: "https://github.com/ValterVS?tab=repositories",
    linkedin: "https://www.linkedin.com/in/valter-silva-eng/",
  },
  // PDFs em public/resume com estes nomes (veja docs/assets.md). Sem o arquivo do idioma, o link não aparece.
  resume: {
    pt: "/resume/curriculo-valter-silva-pt.pdf",
    en: "/resume/resume-valter-silva-en.pdf",
  } satisfies Localized,

  // Apresentação da home, em dois parágrafos. O primeiro também é a descrição do JSON-LD.
  intro: {
    pt: [
      "Graduado em Engenharia de Software, desenvolvo aplicações web, APIs, sistemas de gestão e soluções com inteligência artificial.",
      "Atuo como freelancer, trabalhando principalmente com Java e o ecossistema JavaScript, desenvolvendo soluções para clientes e produtos próprios.",
    ],
    en: [
      "With a degree in Software Engineering, I build web applications, APIs, management systems and AI-powered solutions.",
      "I work as a freelancer, mainly with Java and the JavaScript ecosystem, building solutions for clients and my own products.",
    ],
  } satisfies Localized<string[]>,

  // Usado só na versão antiga (/v1).
  focus: {
    pt: "Backend com Java e Spring Boot",
    en: "Backend with Java and Spring Boot",
  } satisfies Localized,

  availability: {
    pt: "Disponível para oportunidades profissionais e projetos freelance.",
    en: "Available for job opportunities and freelance projects.",
  } satisfies Localized,

  about: {
    pt: [
      "Sou formado em Engenharia de Software pela Unilins e gosto de entender como a tecnologia pode resolver problemas reais.",
      "Tenho interesse especial em desenvolvimento backend, aplicações web e inteligência artificial aplicada a software. Busco desenvolver soluções bem estruturadas, funcionais e fáceis de manter, aprendendo continuamente ao longo de cada projeto.",
    ],
    en: [
      "I have a degree in Software Engineering from Unilins, and I like understanding how technology can solve real problems.",
      "I'm especially interested in backend development, web applications and AI applied to software. I aim to build solutions that are well structured, functional and easy to maintain, learning continuously along the way.",
    ],
  } satisfies Localized<string[]>,
};
