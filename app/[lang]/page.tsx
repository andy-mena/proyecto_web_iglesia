import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/app/components/ScrollReveal";
import WelcomeSection from "@/app/components/WelcomeSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const primaryButtonClasses =
  "inline-flex items-center justify-center rounded bg-crimson-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

const HOME_IMAGES = {
  hero: "/images/home.webp",
  story: "/images/footer_4.webp",
  worship: [
    "/images/footer_1.webp",
    "/images/footer_2.webp",
    "/images/footer_3.webp",
  ],
  ministries: [
    "/images/ministro_kids.webp",
    "/images/ministro_jovenes.webp",
    "/images/minstro_evangelismo.webp",
  ],
  verseBanner:
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1920&q=80",
  gallery: [
    "/images/footer_1.webp",
    "/images/footer_2.webp",
    "/images/footer_3.webp",
    "/images/footer_4.webp",
    "/images/footer_5.webp",
    "/images/footer_6.webp",
  ],
} as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const {
    hero,
    welcome,
    story,
    worship,
    ministries,
    verse,
    contactCta,
    gallery,
  } = dict.homePage;

  return (
    <>
      {/* 1. Hero Full-Bleed alineado al contenedor principal */}
      <section className="relative flex min-h-[480px] items-end overflow-hidden bg-navy-deep pt-44 pb-10 text-white sm:pb-12 md:min-h-[520px] md:items-center md:pt-36 md:pb-20">
        <Image
          src={HOME_IMAGES.hero}
          alt={hero.photoAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority={true}
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/65"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 md:my-auto md:px-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center justify-end text-center md:mx-0 md:items-start md:justify-center md:text-left">
            <h1 className="sr-only">{dict.nav.churchName}</h1>

            <div className="relative mx-auto hidden md:mx-0 md:inline-block">
              <Image
                src="/logo.png"
                alt={dict.nav.churchName}
                width={380}
                height={155}
                className="relative mx-auto h-auto w-[260px] sm:w-[320px] md:mx-0 md:w-[380px]"
                priority={true}
                fetchPriority="high"
              />
            </div>

            <p className="mt-5 font-heading text-xl italic leading-snug text-gold-warm md:text-2xl">
              {hero.motto}
            </p>
            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-gray-200 md:text-lg">
              {hero.description}
            </p>

            <div className="mt-7 flex w-full justify-center md:w-auto md:justify-start">
              <Link
                href={`/${lang}/soy-nuevo`}
                className={`${primaryButtonClasses} mx-auto md:mx-0`}
              >
                {hero.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sección de Bienvenida Oficial */}
      <WelcomeSection welcome={welcome} />

      {/* 3. Nuestra Historia y Misión */}
      <section className="bg-bg-canvas py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-10 px-4 md:grid-cols-12 md:gap-12 md:px-8">
          <div className="md:col-span-6">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
              {story.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {story.title}
            </h2>
            <div className="mt-4 h-0.5 w-12 bg-crimson-primary" />

            <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-gray-600">
              <p>{story.paragraph1}</p>
              <p>{story.paragraph2}</p>
            </div>

            <div className="mt-8">
              <Link
                href={`/${lang}/sobre-nosotros`}
                className={primaryButtonClasses}
              >
                {story.cta}
              </Link>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border-subtle shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
              <Image
                src={HOME_IMAGES.story}
                alt={story.photoAlt}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Únete a la Adoración + Barra Informativa */}
      <section className="bg-bg-subtle pt-16 md:pt-20">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
              {worship.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {worship.title}
            </h2>
            <p className="mt-3 font-sans text-base text-gray-600">
              {worship.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {worship.cards.map((card, index) => (
              <ScrollReveal key={card.title} delay={index * 100}>
                <div className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg border border-border-subtle bg-navy-deep p-6 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <Image
                    src={
                      HOME_IMAGES.worship[index % HOME_IMAGES.worship.length]
                    }
                    alt={card.photoAlt}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/45 to-transparent"
                  />
                  <div className="relative">
                    <h3 className="font-heading text-xl font-bold text-white">
                      {card.title}
                    </h3>
                    <p className="mt-1 font-sans text-xs font-semibold uppercase tracking-[0.06em] text-gold-warm">
                      {card.schedule}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="mt-14 border-b border-white/10 bg-navy-deep py-4 text-white">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-3 px-4 text-center text-xs font-semibold tracking-wide text-gray-200 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
            {worship.ticker.map((item) => (
              <p key={item} className="truncate">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Nuestros Ministerios — Bloque 1: Fondo Suave + 3 Tarjetas Cuadradas */}
      <section className="bg-bg-subtle py-20">
        <div className="mx-auto mb-12 max-w-2xl px-6 text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.2em] text-amber-600">
            {ministries.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold text-[#0F1A2E] md:text-4xl">
            {ministries.title}
          </h2>
          <p className="mt-3 font-sans text-base text-slate-600">
            {ministries.subtitle}
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 md:grid-cols-3">
          {ministries.cards.map((ministry, index) => (
            <ScrollReveal key={ministry.id} delay={index * 100}>
              <article className="group relative flex aspect-[4/4] flex-col items-center justify-center overflow-hidden rounded-lg p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:aspect-square">
                <Image
                  src={
                    HOME_IMAGES.ministries[
                    index % HOME_IMAGES.ministries.length
                    ]
                  }
                  alt={ministry.photoAlt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/50 to-black/35 transition-opacity duration-300 group-hover:opacity-95"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <h3 className="font-heading text-2xl font-bold text-[#E5B85C] drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
                    {ministry.title}
                  </h3>
                  <p className="mt-1.5 max-w-[240px] font-sans text-sm text-white/95">
                    {ministry.subtitle}
                  </p>
                  <Link
                    href={`/${lang}/ministerios`}
                    className="mt-5 inline-flex items-center justify-center rounded bg-[#991B1B] px-6 py-2.5 font-heading text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7F1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                  >
                    {ministries.cardCta}
                  </Link>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={200} className="mt-10 text-center">
          <Link
            href={`/${lang}/ministerios`}
            className="inline-flex items-center justify-center rounded bg-[#991B1B] px-8 py-3.5 font-heading text-xs font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#7F1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
          >
            {ministries.viewAll}
          </Link>
        </ScrollReveal>
      </section>

      {/* 6. Banner Bíblico */}
      <section className="relative flex min-h-[360px] items-center overflow-hidden bg-navy-slate py-24 text-white lg:min-h-[420px]">
        <Image
          src={HOME_IMAGES.verseBanner}
          alt={verse.photoAlt}
          fill
          loading="lazy"
          decoding="async"
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-neutral-950/70"
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-4 md:px-8">
          <blockquote>
            <p className="mx-auto max-w-4xl text-center font-serif text-2xl font-medium italic leading-relaxed text-white md:text-3xl lg:text-4xl">
              {verse.quote}
            </p>
            <footer className="mt-4 block text-center text-xs font-semibold uppercase tracking-widest text-amber-400 md:text-sm">
              — {verse.reference}
            </footer>
          </blockquote>
        </div>
      </section>

      {/* 9. Nos encantaría saber de ti */}
      <section className="bg-bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 text-center md:px-8">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
            {contactCta.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
            {contactCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-sans text-base leading-relaxed text-gray-600">
            {contactCta.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href={`/${lang}/soy-nuevo`} className={primaryButtonClasses}>
              {contactCta.primaryCta}
            </Link>
            <Link
              href={`/${lang}/contacto`}
              className="inline-flex items-center justify-center rounded border-2 border-navy-deep px-6 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-navy-deep transition-colors hover:bg-navy-deep hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
            >
              {contactCta.secondaryCta}
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Tira Fotográfica Inferior */}
      <section
        aria-label={gallery.label}
        className="grid grid-cols-3 md:grid-cols-6"
      >
        {HOME_IMAGES.gallery.map((src, slot) => (
          <div
            key={src}
            className="relative aspect-square overflow-hidden border-r border-white/10 bg-navy-deep last:border-r-0 md:aspect-[4/3]"
          >
            <Image
              src={src}
              alt={gallery.items[slot] ?? `${gallery.label} ${slot + 1}`}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 768px) 33vw, 17vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </section>
    </>
  );
}