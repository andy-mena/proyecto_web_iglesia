import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getDictionary,
  isValidLocale,
  SUPPORTED_LOCALES,
} from "@/lib/i18n";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  const locale = isValidLocale(lang) ? lang : "es";
  const dict = getDictionary(locale);

  return {
    title: dict.pages.privacidad.title,
    description: dict.pages.privacidad.subtitle,
    alternates: {
      canonical: `/${locale}/privacidad`,
      languages: {
        es: "/es/privacidad",
        en: "/en/privacidad",
      },
    },
  };
}

export default async function PrivacidadPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const {
    title,
    photoAlt,
    lastUpdatedLabel,
    lastUpdatedValue,
    informationalNote,
    sections,
    contactEmail,
    backToContact,
  } = dict.privacyPage;

  return (
    <>
      <section className="relative flex min-h-[440px] items-center overflow-hidden bg-navy-deep pt-32 pb-16 text-white md:min-h-[640px] md:pt-40 md:pb-24 lg:min-h-[680px]">
        <Image
          src="/images/footer_1.webp"
          alt={photoAlt}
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

        <div className="relative mx-auto my-auto w-full max-w-[1280px] px-4 md:px-8">
          <div className="mx-auto flex max-w-3xl flex-col items-center justify-center text-center">
            <div className="relative mx-auto -mb-6 inline-block md:-mb-12">
              <Image
                src="/logo.svg"
                alt={dict.nav.churchName}
                width={380}
                height={243}
                unoptimized
                loading="eager"
                className="relative mx-auto h-auto w-[260px] drop-shadow-[0_2px_12px_rgba(255,255,255,0.45)] sm:w-[320px] md:w-[380px]"
              />
            </div>

            <h1 className="font-heading text-3xl italic font-semibold tracking-tight text-gold-warm sm:text-4xl md:text-5xl">
              {title}
            </h1>

            <p className="mx-auto mt-2 max-w-2xl font-sans text-base leading-relaxed text-gray-200 sm:text-lg">
              <span className="font-semibold text-white">{lastUpdatedLabel}</span>{" "}
              {lastUpdatedValue}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-bg-canvas py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-8">
          <div className="rounded-r-xl border-l-4 border-gold-warm bg-[#FEF9EE] p-5 md:p-6">
            <p className="font-sans text-sm leading-relaxed text-navy-deep md:text-base">
              {informationalNote}
            </p>
          </div>

          <div className="mt-8 space-y-6">
            {sections.map((section, index) => {
              const isContactSection = index === sections.length - 1;

              return (
                <article
                  key={section.title}
                  className="rounded-xl border border-border-subtle bg-white p-6 shadow-sm md:p-8"
                >
                  <h2 className="font-heading text-lg font-bold text-navy-deep md:text-xl">
                    {section.title}
                  </h2>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-gray-600 md:text-base">
                    {section.body}
                  </p>
                  {isContactSection && (
                    <p className="mt-3 font-sans text-sm md:text-base">
                      <a
                        href={`mailto:${contactEmail}`}
                        className="font-semibold text-crimson-primary underline underline-offset-2 transition-colors hover:text-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                      >
                        {contactEmail}
                      </a>
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-10 text-center md:text-left">
            <Link
              href={`/${lang}/contacto`}
              className="inline-flex items-center justify-center rounded border border-border-subtle bg-white px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-navy-deep transition-colors hover:border-navy-deep hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
            >
              {backToContact}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
