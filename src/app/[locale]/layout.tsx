import type { Metadata, Viewport } from "next";
import { DM_Sans, Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { htmlLang, isLocale, localePath, locales, ogLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/ui";
import { profile, siteUrl } from "@/data/profile";
import { themeColor, themeScript } from "@/lib/theme";
import "../globals.css";

// DM Sans em toda a interface (tokens font-text e font-display em design-tokens.css).
// Sem o eixo opsz e sem itálico, para não multiplicar o peso da fonte.
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

// Geist só é usada pela versão antiga em /v1, por isso sem preload.
const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", preload: false });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", preload: false });

type LayoutProps = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

// Tema claro por padrão; o script do <head> troca a cor quando o visitante escolheu o escuro.
// A versão antiga em /v1 sobrescreve com a própria cor no layout dela.
// color-scheme fica no CSS (design-tokens.css), que acompanha data-theme.
export const viewport: Viewport = {
  themeColor: themeColor.light,
};

export async function generateMetadata({ params }: Omit<LayoutProps, "children">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  const image = { url: `/og/${locale}`, width: 1200, height: 630, alt: dict.meta.title };

  return {
    metadataBase: new URL(siteUrl),
    title: { default: dict.meta.title, template: `%s | ${profile.name}` },
    description: dict.meta.description,
    applicationName: profile.brand,
    authors: [{ name: profile.name, url: siteUrl }],
    creator: profile.name,
    keywords: [
      profile.name,
      "Desenvolvedor de Software",
      "Software Developer",
      "Java",
      "Spring Boot",
      "JavaScript",
      "Node.js",
      "React",
      "Next.js",
      "PostgreSQL",
    ],
    alternates: {
      canonical: localePath(locale),
      languages: { "pt-BR": "/", en: "/en", "x-default": "/" },
    },
    openGraph: {
      type: "website",
      url: localePath(locale),
      siteName: profile.brand,
      title: dict.meta.title,
      description: dict.meta.description,
      locale: ogLocale[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((other) => ogLocale[other]),
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [image.url],
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  return (
    // data-theme pode mudar antes da hidratação (script abaixo): por isso suppressHydrationWarning.
    <html lang={htmlLang[locale]} data-theme="light" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${dmSans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#content"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-control bg-primary px-4 py-2 text-small font-medium text-primary-foreground focus:translate-y-0"
        >
          {dict.a11y.skip}
        </a>
        {children}
      </body>
    </html>
  );
}
