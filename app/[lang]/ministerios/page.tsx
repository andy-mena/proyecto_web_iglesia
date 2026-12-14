import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MinistriesGrid from "@/app/components/MinistriesGrid";
import { getDictionary, isValidLocale } from "@/lib/i18n";

const UNSPLASH_MINISTRIES_HERO =
  "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=1400&q=75";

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
      {/* Hero idéntico a las páginas internas */}
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-navy-deep pt-32 pb-16 text-white md:min-h-[500px] md:pt-40 md:pb-24">
        {/* // TODO: Reemplazar con fotografía oficial del cliente */}
        <Image
          src={UNSPLASH_MINISTRIES_HERO}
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
