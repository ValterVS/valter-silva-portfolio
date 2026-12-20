import { ImageResponse } from "next/og";
import { defaultLocale, isLocale, locales } from "@/i18n/config";
import { profile } from "@/data/profile";

export const dynamic = "force-static";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

const role = { pt: "Desenvolvedor de Software", en: "Software Developer" };
const subtitle = {
  pt: "Aplicações web · APIs · Sistemas de gestão · IA aplicada",
  en: "Web applications · APIs · Management systems · Applied AI",
};

// Imagem de compartilhamento (Open Graph) gerada no build, na identidade do site:
// azul-marinho chapado, sem gradientes. Cores iguais às da faixa de contato (design-tokens.css).
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale: requested } = await params;
  const locale = isLocale(requested) ? requested : defaultLocale;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0f172a",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#94a3b8" }}>valtersilva.dev.br</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{profile.brand}</div>
          <div style={{ display: "flex", marginTop: 12, fontSize: 36, color: "#a5b8ff" }}>{role[locale]}</div>
          <div style={{ display: "flex", marginTop: 28, paddingTop: 28, borderTop: "2px solid #253249", fontSize: 28, color: "#cbd5e1" }}>
            {subtitle[locale]}
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
