"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import MinistryGalleryModal, {
  type GalleryImageItem,
} from "@/app/components/MinistryGalleryModal";
import ScrollReveal from "@/app/components/ScrollReveal";
import type { Dictionary, Locale } from "@/lib/i18n";

type MinistriesCatalogDict = Dictionary["ministriesPage"]["catalog"];

interface MinistriesGridProps {
  lang: Locale;
  dict: MinistriesCatalogDict;
}

interface ActiveGallery {
  title: string;
  altText: string;
  images: GalleryImageItem[];
}

type GalleryCaptionKey = keyof MinistriesCatalogDict["galleryCaptions"];

interface MinistryGalleryConfigItem {
  src: string;
  captionKey?: GalleryCaptionKey;
}

const DEFAULT_MINISTRY_IMAGE = "/images/footer_3.webp";

const MINISTRY_GALLERIES: Record<string, MinistryGalleryConfigItem[]> = {
  misiones: [
    { src: "/images/ministries/mission/01.webp", captionKey: "missionElSalvador" },
    { src: "/images/ministries/mission/02.webp", captionKey: "missionElSalvador" },
    { src: "/images/ministries/mission/03.webp", captionKey: "missionAcapulco" },
    { src: "/images/ministries/mission/04.webp", captionKey: "missionAcapulco" },
    { src: "/images/ministries/mission/05.webp", captionKey: "missionOmetepec" },
    { src: "/images/ministries/mission/06.webp", captionKey: "missionOmetepec" },
    { src: "/images/ministries/mission/07.webp", captionKey: "missionOaxaca" },
    { src: "/images/ministries/mission/08.webp", captionKey: "missionOaxaca" },
    { src: "/images/ministries/mission/09.webp", captionKey: "missionMonterrey" },
    { src: "/images/ministries/mission/10.webp", captionKey: "missionMonterrey" },
    { src: "/images/ministries/mission/11.webp", captionKey: "missionHonduras" },
    { src: "/images/ministries/mission/12.webp", captionKey: "missionHonduras" },
  ],
  caballeros: [{ src: "/images/ministro_caballeros.webp" }],
  damas: [{ src: "/images/damas.webp" }],
  educacion: [{ src: "/images/ministro_cristiana.webp" }],
  evangelismo: [{ src: "/images/evangelismo.webp" }],
  jovenes: [
    { src: "/images/ministro_jovenes.webp" },
    { src: "/images/ministries/youth/1.webp" },
    { src: "/images/ministries/youth/2.webp" },
  ],
  prisiones: [{ src: "/images/prisiones.webp" }],
  ninos: [
    { src: "/images/ministro_kids.webp" },
    { src: "/images/ministries/children/2.webp" },
    { src: "/images/ministries/children/3.webp" },
  ],
};

export default function MinistriesGrid({ lang, dict }: MinistriesGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeGallery, setActiveGallery] = useState<ActiveGallery | null>(
    null,
  );

  const filteredItems =
    activeCategory === "all"
      ? dict.items
      : activeCategory === "departments"
        ? dict.items.filter((item) => item.entityType === "department")
        : dict.items.filter((item) => item.categoryId === activeCategory);

  return (
    <section className="bg-bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
            {dict.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-navy-deep md:text-[40px] md:leading-[48px]">
            {dict.title}
          </h2>
          <p className="mt-3 font-sans text-base leading-relaxed text-gray-600">
            {dict.subtitle}
          </p>
        </div>

        {/* Barra de filtros por categoría */}
        <div
          role="group"
          aria-label={dict.eyebrow}
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
        >
          {dict.categories.map((category) => {
            const isActive = activeCategory === category.id;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveCategory(category.id)}
                aria-pressed={isActive}
                className={`rounded-full px-5 py-2 font-heading text-xs font-bold uppercase tracking-[0.06em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
                  isActive
                    ? "bg-crimson-primary text-white shadow-sm"
                    : "border border-border-subtle bg-bg-subtle text-navy-deep hover:border-navy-deep hover:bg-white"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Cuadrícula de Ministerios */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {filteredItems.map((item, index) => {
            const galleryImages: GalleryImageItem[] = (
              MINISTRY_GALLERIES[item.id] ?? []
            ).map((entry) => ({
              src: entry.src,
              caption: entry.captionKey
                ? dict.galleryCaptions[entry.captionKey]
                : undefined,
            }));
            const mainImage = galleryImages[0]?.src ?? DEFAULT_MINISTRY_IMAGE;
            const hasGallery = galleryImages.length > 0;

            const openGallery = () => {
              if (!hasGallery) return;
              setActiveGallery({
                title: item.title,
                altText: item.photoAlt,
                images: galleryImages,
              });
            };

            return (
              <ScrollReveal
                key={item.id}
                delay={(index % 3) * 100}
                className="flex"
              >
                <article className="group flex w-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  {hasGallery ? (
                    <button
                      type="button"
                      onClick={openGallery}
                      aria-label={`${dict.galleryModal.openImageLabel}: ${item.title}`}
                      className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-navy-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                    >
                      <Image
                        src={mainImage}
                        alt={item.photoAlt}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </button>
                  ) : (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
                      <Image
                        src={mainImage}
                        alt={item.photoAlt}
                        fill
                        loading="lazy"
                        decoding="async"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.08em] ${
                          item.entityType === "department"
                            ? "bg-navy-deep text-gold-warm"
                            : "bg-crimson-primary/10 text-crimson-primary"
                        }`}
                      >
                        {item.typeLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 font-heading text-xl font-bold text-navy-deep">
                      {item.title}
                    </h3>

                    {item.subtitle && (
                      <p className="mt-1.5 font-heading text-sm italic font-semibold leading-snug text-gold-hover">
                        {item.subtitle}
                      </p>
                    )}

                    <div className="mt-3 flex-1 space-y-3 font-sans text-sm leading-relaxed text-gray-600">
                      {item.description.map((paragraph, pIndex) => (
                        <p key={pIndex}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
                      <Link
                        href={`/${lang}/contacto`}
                        className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-crimson-primary transition-colors duration-300 hover:text-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                      >
                        <span>{dict.joinCta}</span>
                        <span aria-hidden="true">→</span>
                      </Link>

                      {hasGallery && (
                        <button
                          type="button"
                          onClick={openGallery}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-border-subtle bg-bg-subtle px-3 py-1.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-navy-deep transition-colors hover:border-navy-deep hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.8}
                            className="h-3.5 w-3.5 text-gold-hover"
                          >
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <circle cx="8.5" cy="10.5" r="1.5" />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M21 16l-5-5-4 4-2-2-7 6"
                            />
                          </svg>
                          <span>{dict.viewGalleryCta}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <MinistryGalleryModal
        isOpen={activeGallery !== null}
        onClose={() => setActiveGallery(null)}
        images={activeGallery?.images ?? []}
        title={activeGallery?.title ?? ""}
        altText={activeGallery?.altText ?? ""}
        labels={dict.galleryModal}
      />
    </section>
  );
}
