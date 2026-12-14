import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ContactForm from "@/app/components/ContactForm";
import LazyMapEmbed from "@/app/components/LazyMapEmbed";
import ScrollReveal from "@/app/components/ScrollReveal";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const UNSPLASH_CONTACT = {
  hero: "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=1400&q=75",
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
    title: dict.pages.contacto.title,
    description: dict.pages.contacto.subtitle,
    alternates: {
      canonical: `/${locale}/contacto`,
      languages: {
        es: "/es/contacto",
        en: "/en/contacto",
      },
    },
  };
}

export default async function ContactoPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { hero, infoCard, openDoorsCard, form, map, verse } = dict.contactPage;

  return (
    <>
      {/* Hero idéntico al de Sobre Nosotros y Soy Nuevo */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-navy-deep pt-32 pb-16 text-white md:min-h-[500px] md:pt-40 md:pb-24">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_CONTACT.hero}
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

      {/* Sección Principal de 2 Columnas */}
      <section className="bg-bg-canvas py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-8 px-4 md:px-8 lg:grid-cols-12">
          {/* Columna Izquierda: Tarjeta de Información + Tarjeta de Bienvenida */}
          <ScrollReveal className="lg:col-span-5">
            <div className="rounded-xl border border-border-subtle bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md md:p-8">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
                {infoCard.eyebrow}
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy-deep md:text-3xl">
                {infoCard.title}
              </h2>
              <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600">
                {infoCard.intro}
              </p>

              <div className="mt-8 space-y-6 divide-y divide-border-subtle">
                {/* 1. Nuestra Sede Central */}
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FEF9EE] text-gold-warm">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>
                  <div className="text-sm">
                    <h3 className="font-heading text-base font-bold text-navy-deep">
                      {infoCard.address.title}
                    </h3>
                    <p className="mt-1 font-sans text-gray-600">
                      {infoCard.address.line1}
                    </p>
                    <p className="font-sans text-gray-600">
                      {infoCard.address.line2}
                    </p>
                    <p className="mt-1 font-sans text-xs font-semibold text-gold-hover">
                      {infoCard.address.reference}
                    </p>
                  </div>
                </div>

                {/* 2. Horarios de Celebración */}
                <div className="flex items-start gap-4 pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-crimson-primary/10 text-crimson-primary">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                  <div className="w-full text-sm">
                    <h3 className="font-heading text-base font-bold text-navy-deep">
                      {infoCard.schedules.title}
                    </h3>
                    <dl className="mt-2 space-y-1.5">
                      {infoCard.schedules.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between gap-2"
                        >
                          <dt className="font-sans text-gray-600">
                            {item.label}
                          </dt>
                          <dd className="shrink-0 font-sans font-bold text-navy-deep">
                            {item.time}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                {/* 3. Contacto Pastoral */}
                <div className="flex items-start gap-4 pt-6">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-bg-subtle text-navy-deep">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  <div className="text-sm">
                    <h3 className="font-heading text-base font-bold text-navy-deep">
                      {infoCard.pastoralContact.title}
                    </h3>
                    <p className="mt-1 font-sans text-gray-600">
                      {infoCard.pastoralContact.phoneLabel}{" "}
                      <a
                        href="tel:+17327455853"
                        className="font-bold text-navy-deep transition-colors hover:text-crimson-primary"
                      >
                        {infoCard.pastoralContact.phoneValue}
                      </a>
                    </p>
                    <p className="mt-0.5 font-sans text-gray-600">
                      {infoCard.pastoralContact.emailLabel}{" "}
                      <a
                        href={`mailto:${infoCard.pastoralContact.emailValue}`}
                        className="font-semibold text-crimson-primary hover:underline"
                      >
                        {infoCard.pastoralContact.emailValue}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Tarjeta Azul Marino */}
            <div className="mt-6 rounded-xl bg-navy-deep p-6 text-center text-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-gold-warm">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-5 w-5"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </div>
              <h3 className="mt-3 font-heading text-lg font-bold text-white">
                {openDoorsCard.title}
              </h3>
              <p className="mt-1.5 font-sans text-xs leading-relaxed text-gray-300">
                {openDoorsCard.subtitle}
              </p>
            </div>
          </ScrollReveal>

          {/* Columna Derecha: Formulario Interactivo */}
          <ScrollReveal delay={120} className="lg:col-span-7">
            <ContactForm dict={form} />
          </ScrollReveal>
        </div>
      </section>

      {/* Sección de Mapa */}
      <section className="bg-bg-subtle py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
              {map.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {map.title}
            </h2>
            <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600 md:text-base">
              {map.subtitle}
            </p>
          </div>

          <ScrollReveal delay={100}>
            <div className="relative mt-10 overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-sm">
            <LazyMapEmbed
              title={map.iframeTitle}
              src="https://www.google.com/maps?q=870+Hamilton+St.,+Somerset,+NJ+08873&output=embed"
              address={map.addressValue}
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
              className="aspect-video min-h-[380px] w-full md:min-h-[440px]"
            />

            {/* Tarjeta flotante superior izquierda */}
            <div className="top-4 left-4 rounded-xl border border-border-subtle bg-white/95 p-4 shadow-md backdrop-blur-sm sm:absolute sm:max-w-xs">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded bg-crimson-primary font-heading text-xs font-bold text-white">
                  {map.cardBadge}
                </span>
                <div>
                  <p className="font-heading text-sm font-bold text-navy-deep">
                    {map.cardTitle}
                  </p>
                  <p className="font-sans text-xs text-gray-500">
                    {map.cardSubtitle}
                  </p>
                </div>
              </div>
              <dl className="mt-3 space-y-1 border-t border-border-subtle pt-2.5 text-xs">
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-navy-deep">
                    {map.addressLabel}
                  </dt>
                  <dd className="text-gray-600">{map.addressValue}</dd>
                </div>
                <div className="flex gap-1.5">
                  <dt className="font-semibold text-navy-deep">
                    {map.parkingLabel}
                  </dt>
                  <dd className="text-gray-600">{map.parkingValue}</dd>
                </div>
              </dl>
            </div>

            {/* Botón flotante inferior derecha */}
            <div className="border-t border-border-subtle bg-white p-3 text-right sm:absolute sm:right-4 sm:bottom-4 sm:border-0 sm:bg-transparent sm:p-0">
              <a
                href="https://www.google.com/maps/search/?api=1&query=870+Hamilton+St.,+Somerset,+NJ+08873"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-white px-4 py-2.5 font-heading text-xs font-bold text-navy-deep shadow-md transition-colors hover:border-navy-deep hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4 text-crimson-primary"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{map.openMaps}</span>
              </a>
            </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Sección de Cita Bíblica */}
      <section className="bg-bg-canvas py-12 md:py-16">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="rounded-r-xl border-l-4 border-gold-warm bg-[#FEF9EE] p-6 md:p-8">
            <blockquote className="font-heading text-lg italic leading-relaxed text-navy-deep md:text-xl">
              {verse.quote}
            </blockquote>
            <p className="mt-3 font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-hover">
              — {verse.reference}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
