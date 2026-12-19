"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { useState, type KeyboardEvent } from "react";
import { cx } from "@/lib/styles";

type GalleryLabels = { gallery: string; showImage: string; enlarge: string };

type GalleryImage = { src: string; alt: string; caption?: string | null; width: number; height: number };

// Retrato (captura de celular) quando é claramente mais alta que larga.
const isPortrait = (image: GalleryImage) => image.height > image.width * 1.1;

/*
 * Galeria de capturas reais (declaradas em src/data/projects). Sem imagens, não renderiza nada.
 * - Paisagem (desktop): ocupa a largura disponível, na proporção original.
 * - Retrato (celular): centralizada, com altura limitada, sem esticar.
 * - Várias imagens: imagem principal e miniaturas; setas do teclado trocam a imagem. Sem rotação automática.
 * - Nunca corta nem distorce a imagem principal: largura e altura reais vêm dos dados.
 * - preload: na página completa a primeira captura fica acima da dobra (é o LCP) e carrega com prioridade.
 */
export function ProjectGallery({ images, labels, preload = false }: { images: GalleryImage[]; labels: GalleryLabels; preload?: boolean }) {
  const [index, setIndex] = useState(0);
  const total = images.length;
  if (total === 0) return null;

  const current = images[Math.min(index, total - 1)];
  const portrait = isPortrait(current);

  function onKeyDown(event: KeyboardEvent) {
    if (total < 2) return;
    if (event.key === "ArrowRight") setIndex((value) => (value + 1) % total);
    if (event.key === "ArrowLeft") setIndex((value) => (value - 1 + total) % total);
  }

  return (
    <div role="group" aria-label={labels.gallery} onKeyDown={onKeyDown}>
      <figure className="m-0">
        <div
          className={cx(
            "flex justify-center overflow-hidden rounded-media border border-border bg-background-subtle",
            portrait && "px-4 py-6",
          )}
        >
          <Image
            key={current.src}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            sizes={portrait ? "24rem" : "(min-width: 1024px) 58rem, 100vw"}
            preload={preload && index === 0}
            className={portrait ? "h-auto max-h-[min(70vh,40rem)] w-auto" : "h-auto w-full"}
          />
        </div>
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4">
          {current.caption ? <span className="text-small text-pretty text-foreground-muted">{current.caption}</span> : <span />}
          <a
            href={current.src}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-11 items-center gap-1 text-small text-foreground-muted transition-colors hover:text-primary"
          >
            {labels.enlarge}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </figcaption>
      </figure>

      {total > 1 && (
        <ul className="mt-1 flex gap-3 overflow-x-auto pb-1">
          {images.map((image, position) => (
            <li key={image.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(position)}
                aria-current={position === index ? "true" : undefined}
                aria-label={`${labels.showImage} ${position + 1}: ${image.alt}`}
                className={cx(
                  "grid h-16 w-24 place-items-center overflow-hidden rounded-control border-2 bg-background-subtle transition-colors",
                  position === index ? "border-primary" : "border-border hover:border-border-strong",
                )}
              >
                <Image src={image.src} alt="" width={image.width} height={image.height} sizes="6rem" className="h-full w-full object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
