import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const primaryButtonClasses =
  "inline-flex items-center justify-center rounded bg-crimson-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

const UNSPLASH_IMAGES = {
  hero: "https://images.unsplash.com/photo-1511080838562-d66da34152b5?auto=format&fit=crop&w=1600&q=80",
  story:
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=1000&q=80",
  worship: [
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=800&q=80",
  ],
  events: [
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=600&q=80",
  ],
  ministries: [
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=800&q=80",
  ],
  sermons: [
    "https://images.unsplash.com/photo-1766386795034-da17ad2781d9?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=800&q=80",
  ],
  verseBanner:
    "https://images.unsplash.com/photo-1502584171873-8bb3ebbdfbce?auto=format&fit=crop&w=1600&q=80",
  gallery: [
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1736651229574-e366c2fe10f8?auto=format&fit=crop&w=600&q=80",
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
    events,
    ministries,
    sermons,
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
          priority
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
                priority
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

      {/* 2. Banda de Bienvenida */}
      <section className="bg-bg-subtle py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 text-center md:px-8">
          <h2 className="mx-auto max-w-4xl font-heading text-2xl leading-snug font-semibold text-navy-deep md:text-4xl md:leading-tight">
            {welcome.statement}
          </h2>
          <p className="mt-5 font-heading text-sm italic text-gold-warm md:text-base">
            {welcome.subtitle}
          </p>
        </div>
      </section>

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
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Únete a la Adoración + Barra Informativa */}
      <section className="bg-bg-canvas pt-8 pb-16 md:pt-12 md:pb-20">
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

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {worship.cards.map((card, index) => (
              <div
                key={card.title}
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg border border-border-subtle bg-navy-deep p-6 text-white"
              >
                {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                <Image
                  src={
                    UNSPLASH_IMAGES.worship[
                    index % UNSPLASH_IMAGES.worship.length
                    ]
                  }
                  alt={`${card.title} — ${card.schedule}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
            ))}
          </div>
        </div>

        <div className="mt-14 bg-navy-deep py-4 text-white">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-3 px-4 text-center text-xs font-semibold tracking-wide text-gray-200 sm:grid-cols-2 lg:grid-cols-4 md:px-8">
            {worship.ticker.map((item) => (
              <p key={item} className="truncate">
                {item}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Eventos y Encuentros */}
      <section className="bg-bg-subtle py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
              {events.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {events.title}
            </h2>
            <p className="mt-3 font-sans text-base text-gray-600">
              {events.subtitle}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-4xl space-y-4">
            {events.items.map((eventItem, index) => (
              <article
                key={eventItem.title}
                className="flex flex-col items-start justify-between gap-4 rounded-lg border border-border-subtle bg-bg-canvas p-4 transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)] md:flex-row md:items-center md:p-5"
              >
                <div className="flex w-full flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative aspect-video w-full shrink-0 overflow-hidden rounded bg-navy-deep sm:w-36">
                    {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                    <Image
                      src={
                        UNSPLASH_IMAGES.events[
                        index % UNSPLASH_IMAGES.events.length
                        ]
                      }
                      alt={eventItem.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 144px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-navy-deep">
                      {eventItem.title}
                    </h3>
                    <p className="mt-1 font-sans text-sm text-gray-600">
                      {eventItem.description}
                    </p>
                    <p className="mt-2 font-sans text-xs font-semibold text-gold-warm">
                      {eventItem.date}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/${lang}/contacto`}
                  className={`${primaryButtonClasses} w-full shrink-0 md:w-auto`}
                >
                  {events.detailsCta}
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href={`/${lang}/contacto`} className={primaryButtonClasses}>
              {events.allCta}
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Nuestros Ministerios */}
      <section className="bg-navy-deep py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-heading text-3xl font-bold tracking-tight text-white md:text-[40px] md:leading-[48px]">
              {ministries.title}
            </h2>
            <p className="mt-3 font-sans text-base text-gray-300">
              {ministries.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ministries.cards.map((ministry, index) => (
              <Link
                key={ministry.title}
                href={`/${lang}/ministerios`}
                className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg border border-white/10 bg-navy-slate p-6 transition-transform hover:-translate-y-1"
              >
                {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                <Image
                  src={
                    UNSPLASH_IMAGES.ministries[
                    index % UNSPLASH_IMAGES.ministries.length
                    ]
                  }
                  alt={ministry.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/95 via-navy-deep/35 to-transparent"
                />
                <h3 className="relative text-center font-heading text-lg font-bold text-white transition-colors group-hover:text-gold-warm">
                  {ministry.title}
                </h3>
              </Link>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href={`/${lang}/ministerios`}
              className={primaryButtonClasses}
            >
              {ministries.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Prédicas en Línea */}
      <section className="bg-bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
              {sermons.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {sermons.title}
            </h2>
            <p className="mt-3 font-sans text-base text-gray-600">
              {sermons.subtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sermons.items.map((sermon, index) => (
              <article
                key={sermon.title}
                className="flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-bg-canvas transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_12px_rgba(0,0,0,0.06)]"
              >
                <Link
                  href={`/${lang}/predicas`}
                  className="group relative flex aspect-video items-center justify-center overflow-hidden bg-navy-deep"
                >
                  {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                  <Image
                    src={
                      UNSPLASH_IMAGES.sermons[
                      index % UNSPLASH_IMAGES.sermons.length
                      ]
                    }
                    alt={sermon.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-black/40"
                  />
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gold-warm text-white shadow transition-transform group-hover:scale-110">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="ml-0.5 h-5 w-5"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </Link>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-crimson-primary">
                    {sermon.series}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold leading-snug text-navy-deep">
                    {sermon.title}
                  </h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-gray-600">
                    {sermon.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-3 text-xs text-gray-500">
                    <span>{sermon.speaker}</span>
                    <span className="font-semibold text-gold-warm">
                      {sermon.date}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href={`/${lang}/predicas`} className={primaryButtonClasses}>
              {sermons.cta}
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Banner Bíblico */}
      <section className="relative overflow-hidden bg-navy-slate py-20 text-white md:py-28">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_IMAGES.verseBanner}
          alt={verse.reference}
          fill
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
              sizes="(max-width: 768px) 33vw, 17vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>
    </>
  );
}