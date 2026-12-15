// Tema claro/escuro: <html data-theme="light|dark">, escolhido antes da primeira pintura.
// Claro é o padrão; a escolha do visitante fica no localStorage.
export type Theme = "light" | "dark";

export const themeStorageKey = "theme";
export const themeChangeEvent = "themechange";

// Cor da barra do navegador em cada tema (mesmo valor de --background em design-tokens.css).
export const themeColor: Record<Theme, string> = { light: "#ffffff", dark: "#0b1120" };

/*
 * Roda no <head>, antes da pintura: aplica o tema salvo (sem flash do tema errado) e marca
 * <html class="js"> para o menu do celular. A meta theme-color só é trocada quando ainda tem a
 * cor do tema claro, para não alterar a versão antiga (/v1), que define a própria cor.
 */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add("js");var t="light";try{if(localStorage.getItem("${themeStorageKey}")==="dark")t="dark"}catch(e){}d.dataset.theme=t;if(t!=="dark")return;function s(){var m=document.querySelector('meta[name="theme-color"]');if(m&&m.content.toLowerCase()==="${themeColor.light}")m.content="${themeColor.dark}"}s();document.addEventListener("DOMContentLoaded",s)})();`;

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

export function applyTheme(theme: Theme, { persist = true } = {}) {
  const root = document.documentElement;
  // Transição curta só durante a troca (desligada por prefers-reduced-motion em globals.css).
  root.classList.add("theme-transition");
  root.dataset.theme = theme;
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const current = meta?.content.toLowerCase();
  if (meta && (current === themeColor.light || current === themeColor.dark)) meta.content = themeColor[theme];
  if (persist) {
    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // Sem armazenamento (modo privado restrito): o tema vale só para esta página.
    }
  }
  window.dispatchEvent(new Event(themeChangeEvent));
  window.setTimeout(() => root.classList.remove("theme-transition"), 250);
}
