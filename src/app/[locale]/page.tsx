import { notFound } from "next/navigation";
import { About } from "@/components/site/About";
import { ClientWork } from "@/components/site/ClientWork";
import { Contact } from "@/components/site/Contact";
import { ExperienceList } from "@/components/site/ExperienceList";
import { Intro } from "@/components/site/Intro";
import { OtherProjects } from "@/components/site/OtherProjects";
import { ProjectDialog } from "@/components/site/ProjectDialog";
import { ProjectShowcase } from "@/components/site/ProjectShowcase";
import { Section } from "@/components/site/Section";
import { SiteShell } from "@/components/site/SiteShell";
import { buildHomeContent } from "@/components/site/content";
import { isLocale, localePath, locales, type Locale } from "@/i18n/config";
import { getHomeDictionary } from "@/i18n/home";
import { jsonLdScript, siteJsonLd } from "@/lib/jsonld";
import { getResumeUrl } from "@/lib/resume";

type PageProps = { params: Promise<{ locale: string }> };

// Home. Tudo é renderizado no servidor; só o menu do celular, o tema e o painel de projeto rodam no cliente.
// Metadata, canonical e hreflang vêm do layout de [locale].
export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const ui = getHomeDictionary(locale);
  const content = buildHomeContent(locale);
  // Sem o PDF em public/resume, retorna null e os links de currículo não aparecem.
  const resumeUrl = getResumeUrl(locale);
  const homePaths = Object.fromEntries(locales.map((option) => [option, localePath(option)])) as Record<Locale, string>;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(siteJsonLd(locale))} />
      <SiteShell locale={locale} ui={ui} resumeUrl={resumeUrl} paths={homePaths}>
        <Intro ui={ui} content={content} resumeUrl={resumeUrl} />
        <Section id="projects" title={ui.projects.title} description={ui.projects.description}>
          <ProjectShowcase projects={content.featured} ui={ui} />
        </Section>
        <Section id="experience" title={ui.experience.title}>
          <ExperienceList content={content} ui={ui} />
        </Section>
        <Section id="clients" title={ui.clients.title} description={ui.clients.description} band>
          <ClientWork items={content.clients} />
        </Section>
        <Section id="other-projects" title={ui.others.title} description={ui.others.description}>
          <OtherProjects projects={content.others} ui={ui} />
        </Section>
        <Section id="about" title={ui.about.title}>
          <About content={content} ui={ui} />
        </Section>
        <Contact ui={ui} email={content.email} availability={content.availability} links={content.links} resumeUrl={resumeUrl} />
      </SiteShell>
      <ProjectDialog projects={content.dialogProjects} labels={ui.project} />
    </>
  );
}
