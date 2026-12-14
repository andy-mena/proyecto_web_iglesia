import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/app/components/ScrollReveal";
import ValuesAccordion from "@/app/components/ValuesAccordion";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const UNSPLASH_ABOUT = {
  hero: "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=1400&q=75",
  beliefPhoto:
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=800&q=75",
  historyPhoto:
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=800&q=75",
  leaders: [
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1766386795034-da17ad2781d9?auto=format&fit=crop&w=640&q=75",
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=640&q=75",
  ],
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
    title: dict.pages.sobreNosotros.title,
    description: dict.pages.sobreNosotros.subtitle,
    alternates: {
      canonical: `/${locale}/sobre-nosotros`,
      languages: {
        es: "/es/sobre-nosotros",
        en: "/en/sobre-nosotros",
      },
    },
  };
}

export default async function SobreNosotrosPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { hero, belief, history, values, leadership } = dict.aboutPage;

  return (
    <>
      {/* Hero estilo Home con protagonismo del logo */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-navy-deep pt-32 pb-16 text-white md:min-h-[500px] md:pt-40 md:pb-24">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_ABOUT.hero}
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

      {/* Sección 1: Creemos que seguir a Jesús hace que la vida sea infinitamente mejor */}
      <section className="bg-bg-canvas py-16 md:py-24">
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-start gap-12 px-4 md:grid-cols-12 md:px-8">
          <div className="md:col-span-7">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
              {belief.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {belief.title}
            </h2>
            <p className="mt-5 font-sans text-base leading-relaxed text-gray-600 md:text-lg">
              {belief.intro}
            </p>

            {/* Caja de cita destacada en crema cálido (#FEF9EE) */}
            <div className="mt-8 rounded-lg border border-gold-warm/30 bg-[#FEF9EE] p-6">
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-gold-hover">
                {belief.quoteBox.label}
              </p>
              <p className="mt-2 font-heading text-lg italic leading-snug font-semibold text-navy-deep md:text-xl">
                {belief.quoteBox.quote}
              </p>
              <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600">
                {belief.quoteBox.description}
              </p>
            </div>

            {/* 3 tarjetas: Nuestra Visión, Nuestra Misión, Nuestros Valores */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {belief.cards.map((card, index) => (
                <ScrollReveal key={card.title} delay={index * 100} className="flex">
                  <div className="w-full rounded-lg border border-border-subtle bg-bg-subtle p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_16px_rgba(0,0,0,0.06)]">
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 items-center justify-center rounded font-heading text-xs font-bold ${index === 0
                          ? "bg-crimson-primary/10 text-crimson-primary"
                          : index === 1
                            ? "bg-gold-warm/20 text-gold-hover"
                            : "bg-navy-deep text-white"
                        }`}
                    >
                      0{index + 1}
                    </span>
                    <h3 className="mt-3 font-heading text-base font-bold text-navy-deep">
                      {card.title}
                    </h3>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-gray-600">
                      {card.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="relative pb-10 md:pb-12">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-border-subtle shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
                {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                <Image
                  src={UNSPLASH_ABOUT.beliefPhoto}
                  alt={belief.photoAlt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 42vw"
                  className="object-cover"
                />
              </div>

              <div className="relative mx-4 -mt-16 rounded-lg bg-navy-deep p-5 text-white shadow-xl md:mr-8 md:-ml-6">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-gold-warm">
                  {belief.verseOverlay.reference}
                </p>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-gray-200 md:text-sm">
                  {belief.verseOverlay.quote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 2: Nuestra Historia — Nuestros Humildes Comienzos (Timeline) */}
      <section className="bg-bg-subtle py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="max-w-3xl">
            <span className="inline-block rounded bg-crimson-primary/10 px-3 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-crimson-primary">
              {history.eyebrow}
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {history.title}
            </h2>
            <div className="mt-4 h-0.5 w-12 bg-crimson-primary" />
            <p className="mt-5 font-sans text-base leading-relaxed text-gray-600 md:text-lg">
              {history.intro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Línea de tiempo cronológica */}
            <div className="lg:col-span-7">
              <ol className="relative space-y-6 border-l-2 border-gold-warm/45 pl-6 sm:pl-8">
                {history.milestones.map((milestone, index) => (
                  <li key={`${milestone.period}-${milestone.title}`} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[33px] top-6 h-4 w-4 rounded bg-crimson-primary ring-4 ring-bg-subtle sm:-left-[41px]"
                    />
                    <ScrollReveal delay={index * 100}>
                      <article className="rounded-lg border border-border-subtle bg-bg-canvas p-6 shadow-[0_2px_8px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]">
                        <span className="inline-block rounded border border-gold-warm/30 bg-[#FEF9EE] px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-gold-hover">
                          {milestone.period}
                        </span>
                        <h3 className="mt-3 font-heading text-lg font-bold text-navy-deep sm:text-xl">
                          {milestone.title}
                        </h3>
                        <p className="mt-2 font-sans text-sm leading-relaxed text-gray-600 sm:text-base">
                          {milestone.description}
                        </p>
                      </article>
                    </ScrollReveal>
                  </li>
                ))}
              </ol>
            </div>

            {/* Columna lateral con fotografía actual y cierre oficial */}
            <div className="space-y-6 lg:sticky lg:top-28 lg:col-span-5">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border-subtle shadow-[0_4px_12px_rgba(0,0,0,0.06)]">
                {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                <Image
                  src={UNSPLASH_ABOUT.historyPhoto}
                  alt={history.photoAlt}
                  fill
                  loading="lazy"
                  decoding="async"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-transparent"
                />
                <p className="absolute right-4 bottom-3 left-4 font-heading text-sm font-bold text-white">
                  {history.photoCaption}
                </p>
              </div>

              <div className="rounded-xl bg-navy-deep p-6 text-white shadow-[0_4px_12px_rgba(0,0,0,0.08)] sm:p-8">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-gold-warm">
                  {history.closingLabel}
                </p>
                <p className="mt-3 font-heading text-lg leading-relaxed font-semibold text-white">
                  {history.closing}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sección 3: Nuestros Valores Fundamentales (Acordeón interactivo 01-08) */}
      <section className="bg-bg-canvas py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
              {values.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {values.title}
            </h2>
            <p className="mt-3 font-sans text-base text-gray-600">
              {values.subtitle}
            </p>
          </div>

          <ValuesAccordion items={values.items} />
        </div>
      </section>

      {/* Sección 4: Nuestro Equipo Pastoral y Liderazgo */}
      <section className="bg-bg-subtle py-16 md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-hover">
              {leadership.eyebrow}
            </p>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
              {leadership.title}
            </h2>
            <p className="mt-3 font-sans text-base text-gray-600">
              {leadership.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.members.map((member, index) => (
              <article
                key={member.name}
                className="flex flex-col overflow-hidden rounded-lg border border-border-subtle bg-bg-canvas transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-navy-deep">
                  {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                  <Image
                    src={
                      UNSPLASH_ABOUT.leaders[
                      index % UNSPLASH_ABOUT.leaders.length
                      ]
                    }
                    alt={member.name}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent"
                  />
                  <span className="absolute bottom-3 left-3 rounded bg-navy-deep/85 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.08em] text-gold-warm backdrop-blur-sm">
                    {member.role}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-heading text-lg font-bold text-navy-deep">
                    {member.name}
                  </h3>
                  <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-gray-600">
                    {member.bio}
                  </p>
                  <div className="mt-4 border-t border-border-subtle pt-3">
                    <Link
                      href={`/${lang}/contacto`}
                      className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.06em] text-crimson-primary transition-colors hover:text-crimson-hover"
                    >
                      {leadership.contactLabel} →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}