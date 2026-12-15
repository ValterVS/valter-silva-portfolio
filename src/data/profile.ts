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
      "Sou formado em Engenharia de Software pela Unilins e atuo como desenvolvedor freelancer, criando aplicações web, sistemas de gestão e produtos digitais.",
      "Meu foco está em Java, no ecossistema JavaScript e na integração de inteligência artificial em aplicações.",
    ],
    en: [
      "I hold a degree in Software Engineering from Unilins and work as a freelance developer, building web applications, management systems and digital products.",
      "My focus is on Java, the JavaScript ecosystem and integrating artificial intelligence into applications.",
    ],
  } satisfies Localized<string[]>,

  // Usado só na versão antiga (/v1).
  focus: {
    pt: "Backend com Java e Spring Boot",
    en: "Backend with Java and Spring Boot",
  } satisfies Localized,

  availability: {
    pt: "Disponível para oportunidades em backend, full-stack e IA aplicada, no Brasil e no exterior, além de projetos freelance.",
    en: "Open to backend, full-stack and applied AI opportunities, in Brazil and abroad, as well as freelance projects.",
  } satisfies Localized,

  // Maneira de trabalhar. Não repete apresentação, formação nem experiências.
  about: {
    pt: [
      "Antes de escrever código, procuro entender o problema: quem vai usar, o que precisa funcionar desde o início e o que pode esperar. Foi essa parte da engenharia de software que mais mudou a forma como eu desenvolvo.",
      "Gosto de construir sistemas e produtos completos, do banco de dados à interface, e de deixá-los organizados para quem for mantê-los depois. Testes, documentação e decisões registradas fazem parte do trabalho, não de uma etapa final.",
      "Cada projeto é também uma oportunidade de aprender, e os produtos próprios são onde coloco em prática o que estudo.",
    ],
    en: [
      "Before writing code, I try to understand the problem: who will use it, what has to work from day one and what can wait. That part of software engineering changed the way I build software more than anything else.",
      "I like building complete systems and products, from the database to the interface, and leaving them organized for whoever maintains them next. Tests, documentation and recorded decisions are part of the work, not a final step.",
      "Every project is also a chance to learn, and my own products are where I put what I study into practice.",
    ],
  } satisfies Localized<string[]>,
};
