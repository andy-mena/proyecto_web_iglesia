import Image from "next/image";
import Link from "next/link";

const primaryButtonClasses =
  "inline-flex items-center justify-center rounded bg-crimson-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

interface HeroSectionProps {
  imageSrc: string;
  imageAlt: string;
  churchName: string;
  title: string;
  description: string;
  titleAs?: "h1" | "p";
  srOnlyTitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

/**
 * Shared full-bleed Hero section for Inicio, Sobre Nosotros, and Contáctenos.
 * Centered on all viewports with full laptop/desktop height (100svh) and
 * subtle logo contrast backing over the dark photographic overlay.
 */
export default function HeroSection({
  imageSrc,
  imageAlt,
  churchName,
  title,
  description,
  titleAs = "h1",
  srOnlyTitle,
  ctaLabel,
  ctaHref,
}: HeroSectionProps) {
  const TitleTag = titleAs;
  const titleClasses =
    "font-heading text-3xl italic font-semibold tracking-tight text-gold-warm sm:text-4xl md:text-5xl";

  return (
    <section className="relative flex min-h-[480px] items-end overflow-hidden bg-navy-deep pt-44 pb-10 text-white sm:pb-12 md:min-h-[640px] md:items-center md:pt-36 md:pb-20 lg:min-h-[680px]">
      <Image
        src={imageSrc}
        alt={imageAlt}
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
        <div className="mx-auto flex max-w-3xl flex-col items-center justify-end text-center md:justify-center">
          {srOnlyTitle && <h1 className="sr-only">{srOnlyTitle}</h1>}

          <div className="relative mx-auto hidden md:-mb-12 md:inline-block">
            <Image
              src="/logo.svg"
              alt={churchName}
              width={380}
              height={243}
              unoptimized
              loading="eager"
              className="relative mx-auto h-auto w-[260px] drop-shadow-[0_2px_12px_rgba(255,255,255,0.45)] sm:w-[320px] md:w-[380px]"
            />
          </div>

          <TitleTag className={titleClasses}>{title}</TitleTag>

          <p className="mx-auto mt-2 max-w-2xl font-sans text-base leading-relaxed text-gray-200 md:text-lg">
            {description}
          </p>

          {ctaLabel && ctaHref && (
            <div className="mt-7 flex w-full justify-center">
              <Link href={ctaHref} className={`${primaryButtonClasses} mx-auto`}>
                {ctaLabel}
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
