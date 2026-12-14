import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/app/components/ScrollReveal";
import WelcomeSection from "@/app/components/WelcomeSection";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const primaryButtonClasses =
  "inline-flex items-center justify-center rounded bg-crimson-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

const UNSPLASH_IMAGES = {
  hero: "https://images.unsplash.com/photo-1511080838562-d66da34152b5?auto=format&fit=crop&w=1400&q=75",
  story:
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=75",
  worship: [
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=640&q=75",
  ],
  ministries: [
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=640&q=75",
  ],
  verseBanner:
    "https://images.unsplash.com/photo-1502584171873-8bb3ebbdfbce?auto=format&fit=crop&w=1400&q=75",
  gallery: [
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=400&q=75",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=400&q=75",
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=400&q=75",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=400&q=75",
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=400&q=75",
    "https://images.unsplash.com/photo-1736651229574-e366c2fe10f8?auto=format&fit=crop&w=400&q=75",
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
      <section className="relative flex min-h-[460px] items-center overflow-hidden bg-navy-deep pt-28 pb-16 text-white md:min-h-[520px] md:pt-36 md:pb-20">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_IMAGES.hero}
          alt={hero.placeholderTag}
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/60 to-transparent"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 md:px-8">
          <div className="max-w-2xl">
            <h1 className="sr-only">{dict.nav.churchName}</h1>

            <div className="relative inline-block">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-10 -inset-y-6 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,244,224,0.22)_0%,rgba(193,154,45,0.14)_45%,transparent_72%)] blur-xl"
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

            <p className="mt-5 font-heading text-xl italic leading-snug text-gold-warm md:text-2xl">
              {hero.motto}
            </p>
            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-gray-200 md:text-lg">
              {hero.description}
            </p>

            <div className="mt-7">
              <Link href={`/${lang}/soy-nuevo`} className={primaryButtonClasses}>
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
              {/* // TODO: Reemplazar con fotografía oficial del cliente */}
              <Image
                src={UNSPLASH_IMAGES.story}
                alt={story.placeholderLabel}
                fill
                loading="lazy"
                decoding="async"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                className="object-cover"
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
                  {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                  <Image
                    src={
                      UNSPLASH_IMAGES.worship[
                        index % UNSPLASH_IMAGES.worship.length
                      ]
                    }
                    alt={`${card.title} — ${card.schedule}`}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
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

      {/* 5. Nuestros Ministerios — Bloque 1: Fondo Blanco + 3 Tarjetas Cuadradas */}
      <section className="bg-white py-20">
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
                {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                <Image
                  src={
                    UNSPLASH_IMAGES.ministries[
                      index % UNSPLASH_IMAGES.ministries.length
                    ]
                  }
                  alt={ministry.title}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#0F1A2E]/55 transition-colors duration-300 group-hover:bg-[#0F1A2E]/65"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <h3 className="font-heading text-2xl font-bold text-white">
                    {ministry.title}
                  </h3>
                  <p className="mt-1.5 max-w-[240px] font-sans text-sm text-white/90">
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
      <section className="relative overflow-hidden bg-navy-slate py-20 text-white md:py-28">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_IMAGES.verseBanner}
          alt={verse.reference}
          fill
          loading="lazy"
          decoding="async"
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/65"
        />
        <div className="relative mx-auto max-w-[1280px] px-4 md:px-8">
          <blockquote className="mx-auto max-w-3xl text-center md:ml-auto md:mr-0 md:text-left">
            <p className="font-heading text-2xl leading-snug font-bold text-white md:text-4xl md:leading-tight">
              {verse.quote}
            </p>
            <footer className="mt-4 font-heading text-xs font-bold uppercase tracking-[0.12em] text-gold-warm">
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
        {UNSPLASH_IMAGES.gallery.map((src, slot) => (
          <div
            key={slot}
            className="relative aspect-square overflow-hidden border-r border-white/10 bg-navy-deep last:border-r-0 md:aspect-[4/3]"
          >
            {/* // TODO: Reemplazar con fotografía oficial del cliente */}
            <Image
              src={src}
              alt={`${gallery.label} ${slot + 1}`}
              fill
              loading="lazy"
              decoding="async"
              sizes="(max-width: 768px) 33vw, 17vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>
    </>
  );
}