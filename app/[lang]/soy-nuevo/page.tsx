import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LazyMapEmbed from "@/app/components/LazyMapEmbed";
import ScrollReveal from "@/app/components/ScrollReveal";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const UNSPLASH_NEW_HERE = {
  hero: "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=1400&q=75",
  welcomePhoto:
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=800&q=75",
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "es";
  const dict = getDictionary(locale);

  return {
    title: dict.pages.soyNuevo.title,
    description: dict.pages.soyNuevo.subtitle,
    alternates: {
      canonical: `/${locale}/soy-nuevo`,
      languages: {
        es: "/es/soy-nuevo",
        en: "/en/soy-nuevo",
      },
    },
  };
}

export default async function SoyNuevoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { hero, expect, schedules, location, verse } = dict.newHerePage;

  return (
    <>
      {/* Hero idéntico al de Sobre Nosotros */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-navy-deep pt-32 pb-16 text-white md:min-h-[500px] md:pt-40 md:pb-24">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_NEW_HERE.hero}
          alt={hero.photoAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority={true}
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/60"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/60 to-navy-deep/30"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 md:px-8">
          <div className="flex max-w-2xl flex-col items-start text-left">
            <div className="relative mb-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,224,0.25)_0%,rgba(193,154,45,0.16)_45%,transparent_72%)] blur-xl"
              />
              <Image
                src="/logo.png"
                alt={dict.nav.churchName}
                width={380}
                height={155}
                className="relative h-auto w-[260px] sm:w-[320px] md:w-[380px]"
                priority={true}
                fetchPriority="high"
              />
            </div>

            <h1 className="font-heading text-3xl italic font-semibold tracking-tight text-gold-warm sm:text-4xl md:text-5xl">
              {hero.title}
            </h1>

            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-gray-200 sm:text-lg">
              {hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Sección 1: ¿Qué Esperar? + Horarios de Celebración */}
      <section className="bg-bg-subtle py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-8 px-4 md:px-8 lg:grid-cols-12">
          {/* Tarjeta Izquierda: ¿Qué Esperar en Nuestro Culto? */}
          <div className="rounded-xl border border-border-subtle bg-bg-canvas p-6 shadow-[0_4px_12px_rgba(0,0,0,0.04)] md:p-8 lg:col-span-6">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
              {expect.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy-deep md:text-3xl">
              {expect.title}
            </h2>

            <div className="mt-8 space-y-6">
              {expect.steps.map((step, index) => (
                <ScrollReveal key={step.number} delay={index * 100}>
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded font-heading text-sm font-bold ${
                        index === 0
                          ? "bg-crimson-primary/10 text-crimson-primary"
                          : index === 1
                            ? "bg-gold-warm/15 text-gold-hover"
                            : "bg-bg-subtle text-navy-deep border border-border-subtle"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy-deep md:text-lg">
                        {step.title}
                      </h3>
                      <p className="mt-1 font-sans text-sm leading-relaxed text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-lg border border-border-subtle">
              {/* // TODO: Reemplazar con fotografía oficial del cliente */}
              <Image
                src={UNSPLASH_NEW_HERE.welcomePhoto}
                alt={expect.photoAlt}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>

          {/* Tarjeta Derecha: Horarios de Celebración */}
          <div className="flex flex-col justify-between rounded-xl border border-border-subtle bg-bg-canvas p-6 shadow-[0_4px_12px_rgba(0,0,0,0.04)] md:p-8 lg:col-span-6">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
                {schedules.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy-deep md:text-3xl">
                {schedules.title}
              </h2>

              <div className="mt-8 divide-y divide-border-subtle">
                {schedules.items.map((item) => (
                  <div
                    key={item.title}
                    className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                  >
                    <div>
                      <h3 className="font-heading text-base font-bold text-navy-deep">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 font-sans text-sm text-gray-500">
                        {item.description}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded px-3 py-1.5 font-heading text-xs font-bold tracking-wide ${
                        item.highlight
                          ? "bg-crimson-primary/10 text-crimson-primary"
                          : "bg-bg-subtle text-navy-deep"
                      }`}
                    >
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-bg-subtle p-4">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-0.5 h-5 w-5 shrink-0 text-gold-warm"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <p className="font-sans text-sm leading-relaxed text-gray-600">
                  <strong className="font-semibold text-navy-deep">
                    {schedules.addressLabel}
                  </strong>{" "}
                  {schedules.addressText}
                </p>
              </div>

              <Link
                href={`/${lang}/contacto`}
                className="inline-flex w-full items-center justify-center rounded bg-crimson-primary px-6 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
              >
                {schedules.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 2: ¿Cómo Llegar a Nuestra Sede? */}
      <section className="bg-bg-canvas py-16 md:py-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <ScrollReveal>
            <div className="rounded-xl border border-border-subtle bg-bg-canvas p-6 shadow-[0_4px_12px_rgba(0,0,0,0.04)] md:p-8">
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
                  {location.eyebrow}
                </p>
                <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy-deep md:text-3xl">
                  {location.title}
                </h2>
                <p className="mt-2 font-sans text-sm leading-relaxed text-gray-600 md:text-base">
                  {location.description}
                </p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=870+Hamilton+St.,+Somerset,+NJ+08873"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded border border-border-subtle bg-bg-canvas px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.04em] text-navy-deep transition-colors hover:border-navy-deep hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
              >
                <span>{location.mapsButton}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
              </a>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-border-subtle">
              <LazyMapEmbed
                title={location.mapTitle}
                src="https://www.google.com/maps?q=870+Hamilton+St.,+Somerset,+NJ+08873&output=embed"
                address="870 Hamilton St., Somerset, NJ 08873"
                loadLabel={
                  lang === "es"
                    ? "Cargar mapa interactivo"
                    : "Load interactive map"
                }
                hintLabel={
                  lang === "es"
                    ? "Haz clic para cargar el mapa de Google Maps sin afectar la velocidad inicial."
                    : "Click to load the Google Maps embed without impacting initial load speed."
                }
                className="aspect-video w-full"
              />
            </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sección 3: Cita Bíblica de Bienvenida */}
      <section className="bg-bg-subtle py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-border-subtle border-l-4 border-l-gold-warm bg-bg-canvas p-6 shadow-[0_4px_12px_rgba(0,0,0,0.04)] md:flex-row md:items-center md:p-8">
            <div>
              <blockquote className="font-heading text-lg italic leading-relaxed text-navy-deep md:text-xl">
                {verse.quote}
              </blockquote>
              <p className="mt-3 font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
                — {verse.reference}
              </p>
            </div>

            <Link
              href={`/${lang}/contacto`}
              className="inline-flex shrink-0 items-center justify-center rounded bg-crimson-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
            >
              {verse.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
