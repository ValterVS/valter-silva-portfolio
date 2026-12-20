// Classes compartilhadas do site. Tudo vem dos tokens de design-tokens.css.

const control =
  "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-control px-5 text-small font-semibold whitespace-nowrap transition-colors duration-150";

export const action = {
  primary: `${control} bg-primary text-primary-foreground hover:bg-primary-hover`,
  secondary: `${control} border border-border-strong text-heading hover:border-heading`,
};

// Link de texto: sublinhado discreto que ganha a cor de destaque no hover.
export const textLink =
  "underline decoration-border-strong decoration-1 underline-offset-[0.2em] transition-colors hover:text-primary hover:decoration-primary";

// Link de ação em destaque ("Ver detalhes →", "Entrar em contato →").
export const arrowLink = "inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary transition-colors hover:text-primary-hover";

// Rótulo de grupo pequeno (Trajetória, Competências…), sem fonte monoespaçada.
export const eyebrow = "text-caption font-semibold tracking-[0.06em] text-foreground-muted uppercase";

// Container das seções: largura máxima e margens laterais.
export const container = "mx-auto w-full max-w-content px-gutter";
