"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface AboutPhotoItem {
  src: string;
  alt: string;
  caption?: string;
  /** Escala ligera opcional para recortar bordes de captura en fotos verticales. */
  zoomClassName?: string;
  objectPositionClassName?: string;
}

interface AboutPhotoDeckProps {
  photos: AboutPhotoItem[];
}

/**
 * Mazo editorial interactivo para las fotos de "Sobre mí":
 * muestra la foto activa al frente con las siguientes asomándose en
 * perspectiva detrás (profundidad tipo polaroid/editorial), con soporte para
 * clic directo, flechas, swipe táctil en móvil, miniaturas clicables y
 * avance automático suave (pausado al pasar el cursor o con reduced-motion).
 */
export default function AboutPhotoDeck({ photos }: AboutPhotoDeckProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const total = photos.length;

  const next = useCallback(() => {
    setActive((i) => (i + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActive((i) => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(next, 4500);
    return () => window.clearInterval(timer);
  }, [paused, total, next]);

  if (total === 0) return null;

  return (
    <div
      className="mx-auto w-full max-w-sm select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Mazo apilado 3D */}
      <div
        className="relative aspect-[4/5] w-full cursor-pointer touch-pan-y"
        onClick={next}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
          const delta = endX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(delta) > 40) {
            if (delta < 0) next();
            else prev();
          }
        }}
        role="region"
        aria-roledescription="carrusel"
        aria-label="Galería quirúrgica de la doctora"
      >
        {photos.map((photo, index) => {
          const offset = (index - active + total) % total;
          const isFront = offset === 0;
          const isSecond = offset === 1;
          const isThird = offset === 2;
          const isLast = offset === total - 1;

          let transform = "translate3d(0, 18px, 0) scale(0.86) rotate(0deg)";
          let zIndex = 1;
          let opacity = 0;

          if (isFront) {
            transform = "translate3d(0, 0, 0) scale(1) rotate(0deg)";
            zIndex = 30;
            opacity = 1;
          } else if (isSecond) {
            transform = "translate3d(16px, 10px, 0) scale(0.94) rotate(3.5deg)";
            zIndex = 20;
            opacity = 0.85;
          } else if (isThird) {
            transform = "translate3d(-14px, 16px, 0) scale(0.89) rotate(-3.5deg)";
            zIndex = 10;
            opacity = 0.65;
          } else if (isLast) {
            transform = "translate3d(-18px, 6px, 0) scale(0.92) rotate(-4deg)";
            zIndex = 5;
            opacity = 0;
          }

          return (
            <figure
              key={photo.src}
              aria-hidden={!isFront}
              style={{
                transform,
                zIndex,
                opacity,
                transition:
                  "transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms ease-out",
              }}
              className={`absolute inset-0 overflow-hidden rounded-[2rem] border-2 bg-plum shadow-xl ${
                isFront ? "border-primary/50" : "border-plum/30"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 90vw, 384px"
                className={`object-cover ${photo.objectPositionClassName ?? "object-center"} ${
                  photo.zoomClassName ?? ""
                }`}
              />
            </figure>
          );
        })}

        {/* Controles flotantes discretos */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Foto anterior"
          className="absolute -left-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/40 bg-plum/90 text-plum-foreground shadow-lg backdrop-blur transition-transform hover:scale-110 hover:bg-primary"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Siguiente foto"
          className="absolute -right-3 top-1/2 z-40 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-primary/40 bg-plum/90 text-plum-foreground shadow-lg backdrop-blur transition-transform hover:scale-110 hover:bg-primary"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Tira de miniaturas interactivas */}
      <div className="mt-7 flex items-center justify-center gap-2.5" role="tablist" aria-label="Seleccionar fotografía">
        {photos.map((photo, index) => {
          const isCurrent = index === active;
          return (
            <button
              key={photo.src}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Ver foto ${index + 1}`}
              onClick={() => setActive(index)}
              className={`relative h-12 w-12 overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                isCurrent
                  ? "scale-110 border-plum ring-2 ring-primary/60 shadow-md"
                  : "border-transparent opacity-65 hover:opacity-100"
              }`}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                sizes="48px"
                className={`object-cover ${photo.objectPositionClassName ?? "object-center"} ${
                  photo.zoomClassName ?? ""
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
