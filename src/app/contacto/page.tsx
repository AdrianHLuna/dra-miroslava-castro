import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { doctor } from "@/data";
import Breadcrumbs from "@/components/Breadcrumbs";
import MapFacade from "@/components/MapFacade";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Agenda tu cita con ${doctor.title} ${doctor.name} en ${doctor.city}. Dirección, horario y mapa.`,
  alternates: { canonical: "/contacto" },
};

/**
 * Contacto: mapa SOLO, a todo el ancho — rompe el patrón de "mapa contenido
 * junto a un riel lateral" repetido 3 veces seguidas en el registro (Jaime,
 * Ana Laura, Erwin). La información va en una fila horizontal de tarjetas
 * DEBAJO, nunca superpuesta ni al lado (AGENTS.md §1/§7).
 */
export default function ContactoPage() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, Dra. ${doctor.name}. Me gustaría agendar una consulta.`
  )}`;

  return (
    <main>
      <div className="bg-plum text-plum-foreground">
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-2">
          <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Contacto" }]} isDark />
          <header className="mt-2 px-4">
            <h1 className="font-heading text-3xl font-bold text-plum-foreground">Contacto</h1>
          </header>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 pb-20">
        <MapFacade address={doctor.address} />

        <div className="mt-6 grid gap-5 sm:grid-cols-3">
          <div className="petal-card border border-primary/30 bg-plum p-6 text-plum-foreground">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-95"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Agendar por WhatsApp
            </a>
            <a
              href={`tel:${doctor.phone}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-plum-foreground/30 px-5 py-3 text-sm font-semibold text-plum-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>

          <div className="petal-card border border-primary/20 bg-surface p-6">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">{doctor.address}</p>
            </div>
            <div className="mt-4 flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm text-muted-foreground">{doctor.schedule}</p>
            </div>
            <a
              href={doctor.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-block text-sm font-semibold text-primary hover:underline"
            >
              Cómo llegar
            </a>
          </div>

          {doctor.emergencyPhone && (
            <div className="petal-card border border-alarm/40 bg-alarm/10 p-6">
              <div className="flex items-start gap-3">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-alarm" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-foreground">¿Es una urgencia?</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Esto no sustituye al 911 ni a una sala de urgencias si tu salud está en riesgo inmediato.
                  </p>
                  <a href={`tel:${doctor.emergencyPhone}`} className="mt-2 block text-sm font-semibold text-alarm">
                    Llamar ahora: {doctor.emergencyPhone}
                  </a>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
