import Link from "next/link";
import type { Metadata } from "next";
import { diseases } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import CardImageHeader from "@/components/CardImageHeader";
import DiseaseCurtainCard from "@/components/DiseaseCurtainCard";

export const metadata: Metadata = {
  title: "Enfermedades que Atendemos",
  description: "Catálogo de padecimientos de uroginecología y ginecología atendidos en consulta.",
  alternates: { canonical: "/enfermedades" },
};

export default function EnfermedadesPage() {
  return (
    <main>
      <div className="bg-plum text-plum-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-2">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Enfermedades" }]} isDark />
          <header className="mt-2 px-4">
            <h1 className="font-heading text-3xl font-bold text-plum-foreground">Enfermedades que Atendemos</h1>
          </header>
        </div>
      </div>
      <div className="mx-auto grid max-w-6xl gap-6 overflow-x-clip px-4 py-12 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {diseases.map((disease, i) => (
          <DiseaseCurtainCard key={disease.id} index={i}>
            <CardImageHeader src={disease.image} alt={disease.name} badge={i + 1} />
            <div className="p-5">
              <h2 className="font-heading font-semibold text-foreground">{disease.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 120)}...</p>
              <Link
                href={`/enfermedades/${disease.slug}`}
                className="mt-4 flex items-center justify-between rounded-2xl bg-primary px-6 py-4 text-sm leading-snug font-medium text-primary-foreground"
              >
                Ver Guía Médica
              </Link>
            </div>
          </DiseaseCurtainCard>
        ))}
      </div>
    </main>
  );
}
