"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { HomeDictionary } from "@/i18n/home";
import { applyTheme, readTheme, themeChangeEvent, themeStorageKey } from "@/lib/theme";
import { cx } from "@/lib/styles";

function subscribe(callback: () => void) {
  // Troca feita em outra aba: aplica aqui também, sem gravar de novo.
  function onStorage(event: StorageEvent) {
    if (event.key === themeStorageKey) applyTheme(event.newValue === "dark" ? "dark" : "light", { persist: false });
  }
  window.addEventListener(themeChangeEvent, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(themeChangeEvent, callback);
    window.removeEventListener("storage", onStorage);
  };
}

type ThemeToggleProps = {
  labels: HomeDictionary["theme"];
  className?: string;
};

// O servidor sempre renderiza o estado claro; o script do <head> já aplicou o tema certo às cores,
// e este botão se ajusta logo após a hidratação.
// Rótulo visível no menu do celular; no desktop, só o ícone (com o nome acessível e uma dica).
export function ThemeToggle({ labels, className }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "light");
  const dark = theme === "dark";
  const label = dark ? labels.toLight : labels.toDark;
  const Icon = dark ? Sun : Moon;

  return (
    <button
      type="button"
      onClick={() => applyTheme(dark ? "light" : "dark")}
      aria-label={label}
      title={label}
      data-theme-toggle
      className={cx(
        "inline-flex min-h-11 items-center gap-2 rounded-control text-small text-foreground-muted transition-colors hover:text-heading lg:min-w-11 lg:justify-center",
        className,
      )}
    >
      <Icon size={18} aria-hidden="true" />
      <span className="lg:sr-only">{dark ? labels.light : labels.dark}</span>
    </button>
  );
}
