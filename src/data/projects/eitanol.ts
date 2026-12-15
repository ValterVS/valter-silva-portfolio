import type { Project } from "./types";

export const eitanol: Project = {
  slug: "eitanol",
  kind: "personal",
  visibility: "public",
  home: "list",
  authorship: "solo",
  category: { pt: "Backend · Dados geográficos", en: "Backend · Geospatial data" },
  keyTechnologies: ["Java 25", "Spring Boot 4", "PostgreSQL", "PostGIS"],
  title: "EiTanol",
  description: {
    pt: "Plataforma que compara preços de combustíveis por região para mostrar onde realmente compensa abastecer.",
    en: "A platform that compares fuel prices by region to show where it actually pays to fill up.",
  },
  categories: ["backend", "fullstack"],
  status: "in-progress",
  state: {
    stage: "implemented",
    pending: {
      pt: ["Ainda sem integração com fontes reais de preço: o projeto está na fundação e na modelagem do domínio."],
      en: ["No integration with real price sources yet: the project is at the foundation and domain modeling stage."],
    },
  },
  featured: true,
  technologies: ["Java 25", "Spring Boot 4", "PostgreSQL", "PostGIS", "Docker Compose", "Next.js", "TypeScript", "Tailwind CSS", "JUnit"],
  plannedTechnologies: ["Spring Data JPA", "Flyway", "Testcontainers"],
  github: "https://github.com/ValterVS/Eitanol",
  details: {
    problem: {
      pt: "Muita gente abastece sempre no mesmo posto por hábito, sem saber se outro um pouco mais longe compensaria pelo preço. As informações de preço estão espalhadas, desatualizadas ou dependem de uma única fonte.",
      en: "Many drivers always fill up at the same station out of habit, without knowing whether one a little farther away would be worth it. Price information is scattered, outdated or depends on a single source.",
    },
    solution: {
      pt: "Agregar múltiplas fontes de preço e transformar isso em uma decisão simples: localizar postos, consultar preços por tipo de combustível e comparar as opções, considerando preço e distância.",
      en: "Aggregate multiple price sources and turn them into a simple decision: find stations, check prices by fuel type and compare options, considering price and distance.",
    },
    architecture: {
      pt: [
        "Monólito modular em Spring Boot, organizado por domínio (station, price, location, user, vehicle…), sem microsserviços antes de existir necessidade.",
        "PostgreSQL com PostGIS para buscas geográficas, como postos próximos e distância até o usuário.",
        "Múltiplas fontes de preço previstas desde o modelo de dados: cada observação guarda a origem e o nível de confiança.",
        "Monorepo com backend, web, docs e infra; ambiente local com Docker Compose.",
      ],
      en: [
        "Modular monolith in Spring Boot, organized by domain (station, price, location, user, vehicle…), with no microservices before there is a need for them.",
        "PostgreSQL with PostGIS for geographic queries such as nearby stations and distance to the user.",
        "Multiple price sources supported from the data model up: each observation stores its source and confidence level.",
        "Monorepo with backend, web, docs and infra; local environment with Docker Compose.",
      ],
    },
    features: {
      pt: [
        "Fundação concluída: backend Spring Boot com health check, frontend Next.js e PostgreSQL + PostGIS via Docker Compose.",
        "Modelagem do domínio com Station, FuelType, PriceSource, PriceConfidence e PriceObservation como classes imutáveis, cobertas por testes unitários.",
        "Histórico de preços preservado: uma observação nunca é sobrescrita.",
        "Roadmap público em etapas, da integração com dados da ANP até um aplicativo mobile.",
      ],
      en: [
        "Foundation complete: Spring Boot backend with a health check, Next.js frontend and PostgreSQL + PostGIS via Docker Compose.",
        "Domain model with Station, FuelType, PriceSource, PriceConfidence and PriceObservation as immutable classes covered by unit tests.",
        "Price history preserved: an observation is never overwritten.",
        "Public, staged roadmap, from ANP data integration to a mobile app.",
      ],
    },
    challenges: {
      pt: [
        "Modelar preço como uma observação histórica com fonte e confiança, e não como um campo do posto.",
        "Adiar ferramentas como Redis, filas e observabilidade até haver necessidade real, registrando cada decisão em ADRs.",
      ],
      en: [
        "Modeling price as a historical observation with source and confidence, rather than a field on the station.",
        "Deferring tools like Redis, queues and observability until there is a real need, recording each decision in ADRs.",
      ],
    },
    role: {
      pt: [
        "Arquitetura e roadmap, com cada decisão registrada em ADRs.",
        "Modelagem do domínio de postos e preços, com testes unitários.",
        "Fundação com Spring Boot, Next.js e PostgreSQL + PostGIS via Docker Compose.",
      ],
      en: [
        "Architecture and roadmap, with each decision recorded in ADRs.",
        "Domain modeling for stations and prices, with unit tests.",
        "Foundation with Spring Boot, Next.js and PostgreSQL + PostGIS via Docker Compose.",
      ],
    },
  },
};
