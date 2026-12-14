"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ScrollReveal from "@/app/components/ScrollReveal";
import type { Dictionary, Locale } from "@/lib/i18n";

type MinistriesCatalogDict = Dictionary["ministriesPage"]["catalog"];

interface MinistriesGridProps {
  lang: Locale;
  dict: MinistriesCatalogDict;
}

const MINISTRY_IMAGES: Record<string, string> = {
  misiones:
    "https://images.unsplash.com/photo-1502584171873-8bb3ebbdfbce?auto=format&fit=crop&w=640&q=75",
  educacion:
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=640&q=75",
  evangelismo:
    "https://images.unsplash.com/photo-1511080838562-d66da34152b5?auto=format&fit=crop&w=640&q=75",
  alabanza:
    "https://images.unsplash.com/photo-1760367121593-97b9a02bbd65?auto=format&fit=crop&w=640&q=75",
  jovenes:
    "https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?auto=format&fit=crop&w=640&q=75",
  ninos:
    "https://images.unsplash.com/photo-1508248467877-aec1b08de376?auto=format&fit=crop&w=640&q=75",
  matrimonios:
    "https://images.unsplash.com/photo-1759127481171-30a27de310ad?auto=format&fit=crop&w=640&q=75",
  damas:
    "https://images.unsplash.com/photo-1586751423846-9c3cdd03f6c3?auto=format&fit=crop&w=640&q=75",
  caballeros:
    "https://images.unsplash.com/photo-1766386795034-da17ad2781d9?auto=format&fit=crop&w=640&q=75",
  prisiones:
    "https://images.unsplash.com/photo-1511080838562-d66da34152b5?auto=format&fit=crop&w=640&q=75",
  ujieres:
    "https://images.unsplash.com/photo-1511080838562-d66da34152b5?auto=format&fit=crop&w=640&q=75",
};

export default function MinistriesGrid({ lang, dict }: MinistriesGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");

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
          {filteredItems.map((item, index) => (
            <ScrollReveal
              key={item.id}
              delay={(index % 3) * 100}
              className="flex"
            >
              <article className="group flex w-full flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-navy-deep">
                  {/* // TODO: Reemplazar con fotografía oficial del cliente */}
                  <Image
                    src={MINISTRY_IMAGES[item.id] ?? MINISTRY_IMAGES.alabanza}
                    alt={item.photoAlt}
                    fill
                    loading="lazy"
                    decoding="async"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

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

                  <div className="mt-6 border-t border-border-subtle pt-4">
                    <Link
                      href={`/${lang}/contacto`}
                      className="inline-flex items-center gap-1.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-crimson-primary transition-colors duration-300 hover:text-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                    >
                      <span>{dict.joinCta}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
