import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import HeroSection from "@/app/components/HeroSection";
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
      {/* Hero centrado y simétrico */}
      <HeroSection
        imageSrc={MINISTRIES_HERO_IMAGE}
        imageAlt={hero.photoAlt}
        churchName={dict.nav.churchName}
        title={hero.title}
        description={hero.subtitle}
      />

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
