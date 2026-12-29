import Image from "next/image";
import Link from "next/link";

const primaryButtonClasses =
  "inline-flex items-center justify-center rounded bg-crimson-primary px-6 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

interface HeroSectionProps {
  imageSrc: string;
  mobileImageSrc?: string;
  imageAlt: string;
  churchName: string;
  title: string;
  description: string;
  titleAs?: "h1" | "p";
  srOnlyTitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  showLogo?: boolean;
  bgPositionClass?: string;
  contentOffsetClass?: string;
  mobileSectionClass?: string;
}

/**
 * Shared full-bleed Hero section for Inicio, Sobre Nosotros, and Contáctenos.
 * Centered on all viewports with full laptop/desktop height (100svh) and
 * subtle logo contrast backing over the dark photographic overlay.
 */
export default function HeroSection({
  imageSrc,
  mobileImageSrc,
  imageAlt,
  churchName,
  title,
  description,
  titleAs = "h1",
  srOnlyTitle,
  ctaLabel,
  ctaHref,
  showLogo = true,
  bgPositionClass = "object-center",
  contentOffsetClass = "",
  mobileSectionClass = "min-h-[480px] items-end pt-44 pb-10 sm:pb-12",
}: HeroSectionProps) {
  const TitleTag = titleAs;
  const titleClasses =
    "font-heading text-2xl italic font-semibold tracking-tight text-gold-warm sm:text-4xl md:text-4xl";
  const desktopTopPaddingClasses = showLogo
    ? "md:pt-24 lg:pt-28"
    : "md:pt-36 lg:pt-40";

  return (
    <section
      className={`relative flex ${mobileSectionClass} overflow-hidden bg-navy-deep text-white md:min-h-[640px] md:items-start md:pb-20 lg:min-h-[680px] ${desktopTopPaddingClasses}`}
    >
      {mobileImageSrc ? (
        <>
          <Image
            src={mobileImageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 767px) 100vw, 1px"
            className={`block object-cover md:hidden ${bgPositionClass}`}
            preload
            fetchPriority="high"
          />
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(min-width: 768px) 100vw, 1px"
            className={`hidden object-cover md:block ${bgPositionClass}`}
            preload
            fetchPriority="high"
          />
        </>
      ) : (
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="100vw"
          className={`object-cover ${bgPositionClass}`}
          preload
          fetchPriority="high"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/65"
      />

      <div className="relative mx-auto w-full max-w-[1280px] px-4 md:px-8">
        <div
          className={`mx-auto flex max-w-3xl flex-col items-center justify-end text-center md:justify-start ${contentOffsetClass}`}
        >
          {srOnlyTitle && <h1 className="sr-only">{srOnlyTitle}</h1>}

          <div
            aria-hidden={!showLogo || undefined}
            className={`relative mx-auto hidden md:-mb-12 md:inline-block ${
              showLogo ? "" : "invisible pointer-events-none select-none"
            }`}
          >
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
