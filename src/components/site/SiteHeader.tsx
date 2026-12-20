import { localePath, type Locale } from "@/i18n/config";
import type { HomeDictionary } from "@/i18n/home";
import { profile } from "@/data/profile";
import { HeaderMenu } from "./HeaderMenu";
import { LanguageLinks } from "./LanguageLinks";
import { ThemeToggle } from "./ThemeToggle";
import { action } from "./ui";

type HeaderProps = {
  locale: Locale;
  ui: HomeDictionary;
  resumeUrl: string | null;
  // Endereço desta página em cada idioma (troca de idioma sem perder a página).
  paths: Record<Locale, string>;
  // Prefixo das âncoras: vazio na home; o endereço da home nas demais páginas.
  anchorBase?: string;
};

// Barra fixa e discreta: nome, seções, idioma, tema e currículo. Abaixo de 1024px, as seções,
// o idioma e o tema vão para o menu; o currículo continua visível.
export function SiteHeader({ locale, ui, resumeUrl, paths, anchorBase = "" }: HeaderProps) {
  const nav = [
    { href: `${anchorBase}#projects`, label: ui.nav.projects },
    { href: `${anchorBase}#experience`, label: ui.nav.experience },
    { href: `${anchorBase}#clients`, label: ui.nav.clients },
    { href: `${anchorBase}#about`, label: ui.nav.about },
    { href: `${anchorBase}#contact`, label: ui.nav.contact },
  ];

  return (
    <header id="top" className="sticky top-0 z-40 border-b border-border bg-background">
      {/* Abaixo de 400px o espaçamento é menor para o nome caber em uma linha ao lado dos botões (360px). */}
      <div className="relative mx-auto flex h-16 max-w-content items-center gap-2 px-gutter min-[400px]:gap-3 lg:gap-10">
        <a href={localePath(locale)} className="mr-auto inline-flex min-h-11 items-center text-[1.0625rem] font-bold tracking-[-0.01em] whitespace-nowrap text-heading lg:mr-0">
          {profile.brand}
        </a>

        <HeaderMenu
          labels={{ menu: ui.nav.menu, closeMenu: ui.nav.closeMenu }}
          trailing={
            resumeUrl && (
              <a href={resumeUrl} download type="application/pdf" className={`${action.primary} h-10 px-3 min-[400px]:px-4`}>
                {ui.nav.resume}
                <span className="sr-only"> (PDF)</span>
              </a>
            )
          }
        >
          <nav aria-label={ui.nav.label}>
            <ul className="flex flex-col lg:flex-row lg:gap-7">
              {nav.map((item) => (
                <li key={item.href} className="border-b border-border lg:border-0">
                  <a
                    href={item.href}
                    className="flex min-h-12 items-center text-lead text-heading transition-colors hover:text-primary lg:inline-flex lg:min-h-11 lg:text-small lg:text-foreground-muted lg:hover:text-heading"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 flex items-center justify-between gap-5 lg:mt-0 lg:ml-auto lg:justify-end">
            <LanguageLinks locale={locale} label={ui.nav.language} paths={paths} />
            <ThemeToggle labels={ui.theme} />
          </div>
        </HeaderMenu>
      </div>
    </header>
  );
}
