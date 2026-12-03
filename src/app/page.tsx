import Link from "next/link";
import { doctor, diseases, services, symptoms } from "@/data";
import { generateHomeSchemas } from "@/lib/schemas";
import { formatCredentials } from "@/lib/credentials";
import StructuredData from "@/components/StructuredData";
import CardImageHeader from "@/components/CardImageHeader";
import DiseaseCurtainCard from "@/components/DiseaseCurtainCard";
import HeroFlowMotif from "@/components/HeroFlowMotif";
import DoctorPhoto from "@/components/DoctorPhoto";
import AboutPhotoDeck, { type AboutPhotoItem } from "@/components/AboutPhotoDeck";
import AnimatedStat from "@/components/AnimatedStat";
import CertificationMedal from "@/components/CertificationMedal";
import SymptomWaveStrip from "@/components/SymptomWaveStrip";
import { Award, Banknote, CheckCircle2, CreditCard, Landmark, MessageCircle, Phone, Stethoscope, Wallet } from "lucide-react";

const paymentIcons: Record<string, typeof Banknote> = {
  Efectivo: Banknote,
  Transferencia: Landmark,
  "Tarjeta de débito": CreditCard,
  "Tarjeta de crédito": Wallet,
};

const aboutPhotos: AboutPhotoItem[] = [
  {
    src: "/images/aboutme3.jpg",
    alt: "Dra. Miroslava Castro en procedimiento quirúrgico de precisión",
    caption: "Precisión en cirugía ginecológica",
    zoomClassName: "scale-[1.04]",
    objectPositionClassName: "object-center",
  },
  {
    src: "/images/aboutme1.jpg",
    alt: "Dra. Miroslava Castro en cirugía de mínima invasión con su equipo quirúrgico",
    caption: "Cirugía de mínima invasión",
    objectPositionClassName: "object-[center_25%]",
  },
  {
    src: "/images/aboutme5.jpg",
    alt: "Dra. Miroslava Castro operando bajo las lámparas del quirófano",
    caption: "Experiencia en casos de alta complejidad",
    objectPositionClassName: "object-[center_65%]",
  },
  {
    src: "/images/aboutme2.jpg",
    alt: "Dra. Miroslava Castro durante cirugía reconstructiva vaginal",
    caption: "Cirugía reconstructiva vaginal",
    zoomClassName: "scale-[1.04]",
    objectPositionClassName: "object-center",
  },
  {
    src: "/images/aboutme4.jpg",
    alt: "Dra. Miroslava Castro concentrada en el detalle quirúrgico",
    caption: "Atención especializada en quirófano",
    zoomClassName: "scale-[1.04]",
    objectPositionClassName: "object-center",
  },
];

export default function Home() {
  const whatsappLink = `https://wa.me/${doctor.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hola, Dra. ${doctor.name}. Me gustaría agendar una consulta.`
  )}`;

  return (
    <>
      <StructuredData data={generateHomeSchemas()} />

      {/* Hero: foto en marco "gota" (`.drop-frame`, DoctorPhoto.tsx) con el
          motivo propio "flujo" (3 trazos orgánicos con guiones animados de
          forma continua) detrás, asomando alrededor del marco — la
          animación se conserva íntegra, solo se le agregó el espacio real
          para la foto en vez de perderla al añadir la foto (instrucción
          explícita del usuario, 2026-11-24). */}
      <section className="relative flex min-h-[calc(100svh-var(--header-h)-3.5rem)] items-center overflow-hidden bg-gradient-to-b from-surface to-background px-4 py-8 md:min-h-[calc(100svh-var(--header-h))] lg:h-[calc(100svh-var(--header-h))] lg:min-h-[540px] lg:py-6">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
              {doctor.specialistTitle} · {doctor.subspecialty} en {doctor.city}
            </span>
            <h1 className="font-heading mt-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
              Salud urológica y ginecológica, sin pena y con respuestas claras
            </h1>
            <p className="mt-4 max-w-lg text-base text-muted-foreground sm:text-lg">{doctor.philosophy}</p>
            <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105 lg:py-4"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Agendar por WhatsApp
              </a>
              <Link
                href="/contacto"
                className="flex items-center gap-2 rounded-full border border-plum/30 px-7 py-3.5 font-semibold text-plum transition-colors hover:bg-plum hover:text-plum-foreground lg:py-4"
              >
                Ver ubicación y horario
              </Link>
            </div>
            <p className="mt-5 text-xs text-muted-foreground lg:mt-6">{formatCredentials(doctor)}</p>
          </div>

          <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] sm:max-w-xs lg:h-[min(500px,calc(100svh-var(--header-h)-4rem))] lg:w-auto lg:max-w-none">
            <div className="absolute inset-[-18%] opacity-80" aria-hidden="true">
              <HeroFlowMotif />
            </div>
            <div className="absolute inset-[6%]">
              <DoctorPhoto
                src={doctor.photo}
                alt={`${doctor.title} ${doctor.name}`}
                showTag={false}
                priority
                objectPositionClassName="object-[center_35%]"
              />
            </div>
          </div>
        </div>
      </section>

      {doctor.stats && doctor.stats.length > 0 && (
        <section aria-labelledby="stats-heading" className="border-y border-primary/20 bg-plum px-4 py-14 text-plum-foreground">
          <h2 id="stats-heading" className="sr-only">
            Cifras del consultorio
          </h2>
          <div className="mx-auto grid max-w-4xl grid-cols-3 gap-6 text-center">
            {doctor.stats.map((stat, i) => (
              <AnimatedStat key={i} value={stat.value} label={stat.label} inverted />
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="about-heading" className="overflow-x-clip px-4 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[1.05fr_1.35fr]">
          <AboutPhotoDeck photos={aboutPhotos} />
          <div>
            {doctor.subspecialty && (
              <span className="inline-block rounded-full bg-plum px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-plum-foreground">
                {doctor.subspecialty}
              </span>
            )}
            <h2 id="about-heading" className="font-heading mt-4 text-2xl font-bold text-foreground md:text-3xl">
              Sobre {doctor.title} {doctor.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">{doctor.bio}</p>
            <p className="mt-5 text-xs text-muted-foreground">{formatCredentials(doctor)}</p>
          </div>
        </div>
      </section>

      {/* Certificaciones: medallas circulares con listón — reemplaza la
          tarjeta redonda+texto compartida por el resto del proyecto
          (AGENTS.md §1, hallazgo 2026-11-24), y usa una forma distinta del
          panal hexagonal de `dr-miguel-angel-esquinca` (construido el mismo día). */}
      {doctor.certifications.length > 0 && (
        <section aria-labelledby="certifications-heading" className="bg-plum px-4 py-24 text-plum-foreground">
          <div className="mx-auto max-w-5xl text-center">
            <h2 id="certifications-heading" className="font-heading text-2xl font-bold text-plum-foreground md:text-3xl">
              Certificaciones
            </h2>
            <div className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-10">
              {doctor.certifications.map((cert, i) => (
                <CertificationMedal
                  key={`c-${i}`}
                  name={cert.name}
                  institution={cert.institution}
                  year={cert.year}
                  logoSrc={cert.logo}
                  logoTone={cert.logoTone}
                  inverted
                />
              ))}
            </div>

            {((doctor.competencies && doctor.competencies.length > 0) ||
              (doctor.skills && doctor.skills.length > 0)) && (
              <div className="mt-16 grid gap-8 border-t border-plum-foreground/15 pt-14 text-left md:grid-cols-[1.35fr_1fr]">
                {doctor.competencies && doctor.competencies.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-xl font-bold text-plum-foreground">Competencias</h3>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {doctor.competencies.map((comp, i) => (
                        <li
                          key={i}
                          className="rounded-2xl border border-plum-foreground/15 bg-plum-foreground/[0.06] px-5 py-4"
                        >
                          <p className="text-sm font-semibold text-plum-foreground">{comp.title}</p>
                          <p className="mt-1 text-xs font-medium text-primary">{comp.institution}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {doctor.skills && doctor.skills.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-accent">
                        <Stethoscope className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-heading text-xl font-bold text-plum-foreground">Habilidades</h3>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {doctor.skills.map((skill, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-3 rounded-2xl border border-primary/25 bg-plum-foreground/[0.06] px-5 py-4"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" aria-hidden="true" />
                          <span className="text-sm font-medium text-plum-foreground">{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      <section aria-labelledby="diseases-heading" className="overflow-x-clip px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="diseases-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
              Enfermedades que Atendemos
            </h2>
            <Link href="/enfermedades" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todas
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {diseases.slice(0, 6).map((disease, i) => (
              <DiseaseCurtainCard key={disease.id} index={i}>
                <CardImageHeader src={disease.image} alt={disease.name} badge={i + 1} />
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-foreground">{disease.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{disease.description.slice(0, 110)}…</p>
                  <Link
                    href={`/enfermedades/${disease.slug}`}
                    className="mt-4 flex items-center justify-between rounded-2xl bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground"
                  >
                    Ver guía médica
                  </Link>
                </div>
              </DiseaseCurtainCard>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="services-heading" className="bg-plum px-4 py-20 text-plum-foreground">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-end justify-between gap-4">
            <h2 id="services-heading" className="font-heading text-2xl font-bold text-plum-foreground md:text-3xl">
              Servicios
            </h2>
            <Link href="/servicios" className="shrink-0 text-sm font-semibold text-primary hover:underline">
              Ver todos
            </Link>
          </div>
          <div className="mt-8 flex gap-5 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {services.map((service, i) => (
              <article
                key={service.id}
                className="group w-72 shrink-0 overflow-hidden rounded-[1.75rem] border border-plum-foreground/15 bg-plum-foreground/[0.06]"
              >
                <CardImageHeader src={service.image} alt={service.name} badge={i + 1} />
                <div className="p-5">
                  <h3 className="font-heading font-semibold text-plum-foreground">{service.name}</h3>
                  <p className="mt-2 text-sm text-plum-foreground/75">{service.description.slice(0, 90)}…</p>
                  <Link
                    href={`/servicios/${service.slug}`}
                    className="mt-4 flex items-center justify-between rounded-2xl bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Ver ficha
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Síntomas del Home: solo un subconjunto (no los 14), en fila "ola"
          de tokens circulares con imagen real — reemplaza la lista de
          píldoras de solo texto por una presentación nueva, ligada al
          motivo "flujo" del sitio (AGENTS.md §1, hallazgo 2026-11-24). */}
      <section aria-labelledby="symptoms-heading" className="bg-surface px-4 py-20">
        <div className="mx-auto max-w-5xl text-center">
          <h2 id="symptoms-heading" className="font-heading text-2xl font-bold text-foreground md:text-3xl">
            Síntomas que Atendemos
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Algunos de los síntomas más frecuentes en consulta.
          </p>
          <div className="mt-12">
            <SymptomWaveStrip
              items={symptoms.slice(0, 6).map((s) => ({ name: s.name, slug: s.slug, image: s.image }))}
            />
          </div>
          <Link href="/sintomas" className="mt-10 inline-block text-sm font-semibold text-primary hover:underline">
            Ver todos los síntomas →
          </Link>
        </div>
      </section>

      {/* Precio/Promoción: tarjeta partida en 2 (precio normal | promoción)
          con divisor curvo, en vez de la tarjeta centrada apilada
          compartida con otros sitios del proyecto, y sin reusar
          `.petal-card` (ya es la forma de las tarjetas de catálogo de este
          mismo sitio) — AGENTS.md §1, hallazgo 2026-11-24. */}
      <section aria-labelledby="price-heading" className="bg-background px-4 py-20">
        <div className="mx-auto max-w-4xl">
          <h2 id="price-heading" className="font-heading text-center text-2xl font-bold text-foreground md:text-3xl">
            Precio de Consulta
          </h2>
          <div className="mt-10 grid overflow-hidden rounded-[2rem] border border-border bg-surface shadow-sm md:grid-cols-2">
            <div className="p-8 text-center md:text-left">
              <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Consulta general</p>
              <p className="font-heading mt-2 text-4xl font-bold text-primary">${doctor.consultationPrice} MXN</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
                {doctor.paymentMethods.map((method) => {
                  const Icon = paymentIcons[method] ?? Banknote;
                  return (
                    <span
                      key={method}
                      className="flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground"
                    >
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      {method}
                    </span>
                  );
                })}
              </div>
            </div>

            {doctor.promotion && (
              <div
                className="relative bg-plum p-8 text-center text-plum-foreground md:text-left"
                style={{ clipPath: "polygon(6% 0, 100% 0, 100% 100%, 0 100%)" }}
              >
                <p className="text-xs font-bold uppercase tracking-wide text-secondary">Promoción vigente</p>
                <p className="font-heading mt-2 text-xl font-bold text-plum-foreground">{doctor.promotion.title}</p>
                <div className="mt-4 flex items-center justify-center gap-4 md:justify-start">
                  <span className="text-lg text-plum-foreground/60 line-through">
                    ${doctor.promotion.originalPrice.toLocaleString("es-MX")} MXN
                  </span>
                  <span className="font-heading text-3xl font-bold text-primary">
                    ${doctor.promotion.promoPrice.toLocaleString("es-MX")} MXN
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA final: banda con degradado cálido propio de la paleta y tarjeta
          central en morado oscuro (`bg-plum`) alternando con el lila de fondo
          para dar contraste limpio antes del Footer. */}
      <section aria-labelledby="cta-heading" className="relative overflow-hidden bg-gradient-to-br from-primary/15 via-surface to-accent/10 px-4 py-24 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/2 -scale-x-100 opacity-[0.18]">
          <HeroFlowMotif />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-[0.1]">
          <HeroFlowMotif />
        </div>
        <div className="relative mx-auto max-w-2xl rounded-[2.5rem] border border-primary/30 bg-plum px-6 py-12 text-plum-foreground shadow-xl sm:px-12">
          <span className="inline-block rounded-full bg-primary/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-primary">
            Agenda tu consulta
          </span>
          <h2 id="cta-heading" className="font-heading mt-4 text-2xl font-bold text-plum-foreground md:text-3xl">
            Da el siguiente paso en tu salud
          </h2>
          <p className="mt-3 text-plum-foreground/80">
            {doctor.title} {doctor.name} te acompaña en padecimientos de uroginecología y ginecología, con
            diagnósticos claros y un plan de tratamiento real.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-semibold text-primary-foreground shadow-lg transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Agendar Cita Ahora
            </a>
            <a
              href={`tel:${doctor.phone}`}
              className="inline-flex items-center gap-2 rounded-full border border-plum-foreground/30 px-8 py-4 font-semibold text-plum-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Llamar al consultorio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
