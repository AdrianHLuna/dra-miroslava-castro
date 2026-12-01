"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface DiseaseCurtainCardProps {
  index: number;
  children: ReactNode;
  className?: string;
}

/**
 * Tarjeta de enfermedad con animación real tipo cortina al entrar en pantalla:
 * - Pares (1, 3, 5…): la cortina se descorre de derecha a izquierda (revela el
 *   contenido de derecha a izquierda mientras la tarjeta desliza suavemente).
 * - Impares (2, 4, 6…): alterna de izquierda a derecha.
 * Usa únicamente `transform` GPU (`translate3d`) + velo sólido degradado en
 * morado oscuro/lila sin `clip-path`, garantizando visibilidad y fluidez en
 * todos los navegadores.
 */
export default function DiseaseCurtainCard({
  index,
  children,
  className = "",
}: DiseaseCurtainCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const isRtl = index % 2 === 0;
  const delayMs = (index % 3) * 140;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      const frame = requestAnimationFrame(() => {
        setReducedMotion(true);
        setVisible(true);
      });
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
          setVisible(true);
        } else if (!entry.isIntersecting) {
          const rect = entry.boundingClientRect;
          if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
            setVisible(false);
          }
        }
      },
      { threshold: [0, 0.12] }
    );

    observer.observe(node);

    // Respaldo inmediato si la tarjeta ya está visible al cargar la página
    const rect = node.getBoundingClientRect();
    let timer: number | undefined;
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      timer = window.setTimeout(() => setVisible(true), 80);
    }

    return () => {
      observer.disconnect();
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  const cardTransform = reducedMotion
    ? "none"
    : visible
      ? "translate3d(0, 0, 0)"
      : isRtl
        ? "translate3d(44px, 0, 0)"
        : "translate3d(-44px, 0, 0)";

  const curtainTransform = visible
    ? isRtl
      ? "translate3d(-105%, 0, 0)"
      : "translate3d(105%, 0, 0)"
    : "translate3d(0%, 0, 0)";

  const curtainGradient = isRtl
    ? "linear-gradient(90deg, var(--plum) 0%, var(--primary) 100%)"
    : "linear-gradient(270deg, var(--plum) 0%, var(--primary) 100%)";

  return (
    <div ref={containerRef} className="h-full">
      <article
        style={{
          transform: cardTransform,
          opacity: reducedMotion ? 1 : visible ? 1 : 0.35,
          transition: reducedMotion
            ? "none"
            : `transform 820ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 520ms ease-out ${delayMs}ms`,
          willChange: "transform, opacity",
        }}
        className={`group relative h-full overflow-hidden rounded-[1.75rem] border border-border bg-background ${className}`}
      >
        {children}

        {!reducedMotion && (
          <span
            aria-hidden="true"
            style={{
              background: curtainGradient,
              transform: curtainTransform,
              transition: `transform 920ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
              willChange: "transform",
            }}
            className="pointer-events-none absolute inset-0 z-20"
          />
        )}
      </article>
    </div>
  );
}
