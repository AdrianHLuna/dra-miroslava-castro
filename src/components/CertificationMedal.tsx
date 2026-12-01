import Image from "next/image";

interface CertificationMedalProps {
  name: string;
  institution: string;
  year?: string;
  logoSrc?: string;
  logoTone?: "light" | "dark";
  inverted?: boolean;
}

function initials(text: string): string {
  const trimmed = text.trim();
  if (/^[A-ZÁÉÍÓÚÑ]{2,8}$/.test(trimmed)) return trimmed;
  return trimmed
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w))
    .slice(0, 3)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

/**
 * Insignia circular tipo "medalla" con listón de 2 puntas — reemplaza por
 * completo la tarjeta redonda+texto (`InstitutionBadge.tsx`) compartida sin
 * cambios entre todos los sitios del proyecto (AGENTS.md §1, hallazgo
 * 2026-11-24: "componentes congelados"). Forma deliberadamente distinta del
 * panal hexagonal usado en `dr-miguel-angel-esquinca` el mismo día.
 */
export default function CertificationMedal({
  name,
  institution,
  year,
  logoSrc,
  logoTone = "dark",
  inverted = false,
}: CertificationMedalProps) {
  const innerBgClass = logoSrc
    ? logoTone === "light"
      ? "bg-white p-2"
      : "bg-primary p-3"
    : inverted
      ? "border border-primary/50 bg-plum-foreground/10 p-3"
      : "border border-border bg-surface p-3";

  return (
    <div className="flex w-44 flex-col items-center text-center">
      <div className="relative">
        <div
          className={`flex h-24 w-24 items-center justify-center rounded-full border-2 border-dashed p-1 ${
            inverted ? "border-primary/60 bg-plum" : "border-primary/35 bg-background"
          }`}
        >
          {/* Los logos blancos oficiales (CMGO/CMUG) van sobre `bg-primary`;
              los logos a color u oscuros (FEMECOG/SMUG) van sobre `bg-white`
              para mantener contraste nítido sin alterar el arte original. */}
          <div className={`flex h-full w-full items-center justify-center overflow-hidden rounded-full ${innerBgClass}`}>
            {logoSrc ? (
              <Image src={logoSrc} alt={institution} width={64} height={64} className="h-full w-full object-contain" />
            ) : (
              <span
                className={`text-xs font-black tracking-wide ${
                  inverted ? "text-plum-foreground" : "text-primary"
                }`}
              >
                {initials(institution)}
              </span>
            )}
          </div>
        </div>
        <svg aria-hidden="true" viewBox="0 0 96 40" className="absolute left-1/2 top-[88%] h-10 w-24 -translate-x-1/2">
          <path d="M28 0 L18 38 L36 28 Z" fill="var(--color-primary)" opacity="0.9" />
          <path d="M68 0 L78 38 L60 28 Z" fill="var(--color-accent)" opacity="0.9" />
        </svg>
      </div>
      <p className={`mt-6 text-sm font-semibold ${inverted ? "text-plum-foreground" : "text-foreground"}`}>{name}</p>
      <p className={`mt-1 text-xs ${inverted ? "text-plum-foreground/75" : "text-muted-foreground"}`}>
        {institution}
        {year ? ` · ${year}` : ""}
      </p>
    </div>
  );
}
