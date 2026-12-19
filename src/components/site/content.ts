import { htmlLang, localePath, text, type Locale } from "@/i18n/config";
import { getHomeDictionary } from "@/i18n/home";
import { getDictionary } from "@/i18n/ui";
import { clientWork } from "@/data/clients";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { featuredProjects, listedProjects, projectCover, type Project, type ProjectScreenshot } from "@/data/projects";
import { skillGroups } from "@/data/skills";

function formatMonth(value: string, locale: Locale) {
  const [year, month] = value.split("-").map(Number);
  // Só mês abreviado e ano ("set. 2025" / "Sep 2025"), sem o "de" que o pt-BR insere.
  const parts = new Intl.DateTimeFormat(htmlLang[locale], { month: "short", year: "numeric", timeZone: "UTC" }).formatToParts(
    new Date(Date.UTC(year, month - 1, 1)),
  );
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? "";
  return `${part("month")} ${part("year")}`;
}

// Visão de um projeto no idioma atual: usada na home, no painel e na página do projeto.
export function buildProjectView(project: Project, locale: Locale) {
  const labels = getHomeDictionary(locale).project;
  const details = project.details;
  const screenshot = (shot: ProjectScreenshot) => ({
    src: shot.src,
    alt: shot.alt[locale],
    caption: shot.caption?.[locale] ?? null,
    width: shot.width,
    height: shot.height,
  });
  const cover = projectCover(project);
  return {
    slug: project.slug,
    title: text(project.title, locale),
    description: project.description[locale],
    category: project.category?.[locale] ?? null,
    // Estado atual em uma linha curta (vitrine, lista e cabeçalho do painel).
    stage: project.state ? labels.stage[project.state.stage] : null,
    validation: project.state?.validation?.[locale] ?? [],
    pending: project.state?.pending?.[locale] ?? [],
    authorship: project.authorship ? labels.authorship[project.authorship] : null,
    academic: project.kind === "academic" ? getDictionary(locale).projects.academic : null,
    year: project.year ?? null,
    authors: project.authors ?? null,
    keyTechnologies: project.keyTechnologies ?? project.technologies.slice(0, 4),
    technologies: project.technologies,
    plannedTechnologies: project.plannedTechnologies ?? [],
    github: project.github ? (project.githubBranch ? `${project.github}/tree/${project.githubBranch}` : project.github) : null,
    githubNote: project.github && project.githubBranch ? labels.branchNote.replace("{branch}", project.githubBranch) : null,
    live: project.live ?? null,
    liveLabel: project.liveKind === "demo" ? labels.demo : labels.live,
    version: project.version ? `${labels.version} ${project.version}` : null,
    galleryNote: project.galleryNote?.[locale] ?? null,
    href: details ? localePath(locale, `/projects/${project.slug}`) : null,
    // Só capturas reais declaradas em src/data/projects.
    cover: cover ? screenshot(cover) : null,
    gallery: (project.screenshots ?? []).map(screenshot),
    overview: details?.overview?.[locale] ?? null,
    problem: details?.problem?.[locale] ?? null,
    solution: details?.solution?.[locale] ?? null,
    decisions: details?.architecture?.[locale] ?? [],
    role: details?.role?.[locale] ?? [],
    features: details?.features?.[locale] ?? [],
    plannedFeatures: details?.plannedFeatures?.[locale] ?? [],
    challenges: details?.challenges?.[locale] ?? [],
    learnings: details?.learnings?.[locale] ?? [],
  };
}

export type ProjectView = ReturnType<typeof buildProjectView>;

const range = (start: string | undefined, end: string | undefined, locale: Locale) => ({
  start: start ? { iso: start, label: formatMonth(start, locale) } : null,
  end: end ? { iso: end, label: formatMonth(end, locale) } : null,
});

export function buildHomeContent(locale: Locale) {
  const featured = featuredProjects.map((project) => buildProjectView(project, locale));
  const others = listedProjects.map((project) => buildProjectView(project, locale));
  const school = education[0];

  return {
    name: profile.brand,
    email: profile.email,
    links: profile.links,
    intro: profile.intro[locale],
    availability: profile.availability[locale],
    about: profile.about[locale],
    featured,
    others,
    // Tudo o que abre no painel da home.
    dialogProjects: [...featured, ...others].filter((project) => project.href),
    experience: experience.map((job) => ({
      company: job.company[locale],
      role: job.role[locale],
      client: job.client ?? null,
      current: !job.end,
      ...range(job.start, job.end, locale),
      summary: job.summary[locale],
      highlights: job.highlights[locale],
      seeClients: Boolean(job.seeClients),
    })),
    education: education.map((item) => ({
      course: item.course[locale],
      institution: item.shortName,
      location: item.location[locale],
      status: item.status[locale],
      conclusion: item.conclusion ?? null,
      ...range(item.start, item.end, locale),
      note: item.note?.[locale] ?? null,
    })),
    // Síntese da apresentação: atuação atual, experiências e formação.
    path: [
      ...experience.map((job) => ({
        org: job.short.org[locale],
        role: job.short.role[locale],
        current: !job.end,
        ...range(job.start, job.end, locale),
        note: null as string | null,
      })),
      {
        org: school.shortName,
        role: school.courseShort[locale],
        current: false,
        start: null,
        end: null,
        note: school.status[locale],
      },
    ],
    clients: clientWork.map((work) => ({
      id: work.id,
      title: work.title[locale],
      description: work.description[locale],
      technologies: work.technologies ?? [],
      link: work.link ? { href: work.link, label: getHomeDictionary(locale).clients.link } : null,
      image: work.image ? { src: work.image.src, alt: work.image.alt[locale], width: work.image.width, height: work.image.height } : null,
    })),
    // Competências por área, em uma frase curta ("Java, Spring Boot e Node.js").
    skills: skillGroups.map((group) => ({
      area: group.area[locale],
      items: new Intl.ListFormat(htmlLang[locale], { type: "conjunction" }).format(group.items[locale]),
    })),
  };
}

export type HomeContent = ReturnType<typeof buildHomeContent>;
