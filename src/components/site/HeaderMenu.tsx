"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cx } from "@/lib/styles";

type HeaderMenuProps = {
  labels: { menu: string; closeMenu: string };
  // Navegação e controles (idioma, tema): em linha no desktop, num painel no celular.
  children: ReactNode;
  // Fica sempre visível na barra, entre o painel e o botão Menu (ex.: currículo).
  trailing?: ReactNode;
};

const panelId = "site-menu";

// Menu compacto abaixo de 1024px. Sem JS (html sem a classe "js"), o painel fica sempre aberto (globals.css).
export function HeaderMenu({ labels, children, trailing }: HeaderMenuProps) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    // Foco no primeiro link do painel ao abrir.
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();

    function close(returnFocus: boolean) {
      setOpen(false);
      if (returnFocus) button.current?.focus();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close(true);
    }
    function onPointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !button.current?.contains(target)) close(false);
    }
    // Ao passar para o layout de desktop, o painel deixa de existir como menu.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && close(false);

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <div
        ref={panel}
        id={panelId}
        data-menu-panel
        data-open={open}
        // Clique num link do menu: navega e fecha.
        onClick={(event) => (event.target as Element).closest("a") && setOpen(false)}
        className={cx(
          "absolute inset-x-0 top-full border-b border-border bg-background px-gutter pt-2 pb-5",
          "lg:static lg:flex lg:flex-1 lg:items-center lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0",
          open ? "block" : "hidden",
        )}
      >
        {children}
      </div>
      {trailing}
      <button
        ref={button}
        type="button"
        data-menu-button
        aria-expanded={open}
        aria-controls={panelId}
        // O texto visível não muda (só o ícone): "Fechar menu" quebrava a linha e deslocava o cabeçalho.
        // O nome acessível informa a ação e contém o texto visível.
        aria-label={open ? labels.closeMenu : labels.menu}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-control border border-border-strong px-3 text-small font-medium whitespace-nowrap text-heading transition-colors hover:border-heading lg:hidden"
      >
        {open ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
        {labels.menu}
      </button>
    </>
  );
}
