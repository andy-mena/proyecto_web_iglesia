import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MinistriesGrid from "@/app/components/MinistriesGrid";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const MINISTRIES_HERO_IMAGE = "/images/footer_3.webp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "es";
  const dict = getDictionary(locale);

  return {
    title: dict.pages.ministerios.title,
    description: dict.pages.ministerios.subtitle,
    alternates: {
      canonical: `/${locale}/ministerios`,
      languages: {
        es: "/es/ministerios",
        en: "/en/ministerios",
      },
    },
  };
}

export default async function MinisteriosPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { hero, catalog, banner } = dict.ministriesPage;

  return (
    <>
      {/* Hero con el mismo tono oscuro uniforme y comportamiento responsivo que Home, Soy Nuevo y Sobre Nosotros */}
      <section className="relative flex min-h-[480px] items-end overflow-hidden bg-navy-deep pt-44 pb-10 text-white sm:pb-12 md:min-h-[520px] md:items-center md:pt-36 md:pb-20">
        <Image
          src={MINISTRIES_HERO_IMAGE}
          alt={hero.photoAlt}
          fill
          sizes="100vw"
          className="object-cover object-center"
          preload
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black/65"
        />

        <div className="relative mx-auto w-full max-w-[1280px] px-4 md:my-auto md:px-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center justify-end text-center md:mx-0 md:items-start md:justify-center md:text-left">
            <div className="relative mx-auto hidden md:mx-0 md:mb-6 md:inline-block">
              <Image
                src="/logo.svg"
                alt={dict.nav.churchName}
                width={380}
                height={243}
                unoptimized
                loading="eager"
                className="relative mx-auto h-auto w-[260px] sm:w-[320px] md:mx-0 md:w-[380px]"
              />
            </div>

            <h1 className="font-heading text-3xl italic font-semibold tracking-tight text-gold-warm sm:text-4xl md:text-5xl">
              {hero.title}
            </h1>

            <p className="mt-3 max-w-xl font-sans text-base leading-relaxed text-gray-200 md:text-lg">
              {hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Catálogo Filtrable de Ministerios */}
      <MinistriesGrid lang={lang} dict={catalog} />

      {/* Banner Final de Llamado al Servicio y Versículo */}
      <section className="bg-navy-deep py-16 text-white md:py-24">
        <div className="mx-auto max-w-[1280px] px-4 text-center md:px-8">
          <blockquote className="mx-auto max-w-3xl font-heading text-xl italic leading-relaxed text-gold-warm md:text-2xl">
            {banner.quote}
          </blockquote>
          <p className="mt-3 font-heading text-xs font-bold uppercase tracking-[0.12em] text-gray-300">
            — {banner.reference}
          </p>

          <h2 className="mt-8 font-heading text-3xl font-bold tracking-tight text-white md:text-4xl">
            {banner.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-sans text-base text-gray-300">
            {banner.subtitle}
          </p>

          <div className="mt-8">
            <Link
              href={`/${lang}/contacto`}
              className="inline-flex items-center justify-center rounded bg-crimson-primary px-7 py-3.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
            >
              {banner.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
