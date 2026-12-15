import type { HomeDictionary } from "@/i18n/home";
import { profile } from "@/data/profile";
import { container } from "./ui";

// Rodapé na faixa inversa: continua a seção de contato na home e fecha as páginas de projeto.
export function SiteFooter({ ui }: { ui: HomeDictionary }) {
  return (
    <footer className="bg-inverse text-inverse-muted">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 border-t border-inverse-border py-5 text-small`}>
        <p>
          © {new Date().getFullYear()} {profile.brand}
        </p>
        <a href="#top" className="inline-flex min-h-11 items-center transition-colors hover:text-inverse-heading">
          {ui.footer.top} ↑
        </a>
      </div>
    </footer>
  );
}
