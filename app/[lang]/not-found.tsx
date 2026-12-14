"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getDictionary, isValidLocale, type Locale } from "@/lib/i18n";

export default function LocaleNotFound() {
  const params = useParams<{ lang?: string }>();
  const rawLang = typeof params?.lang === "string" ? params.lang : "";
  const lang: Locale = isValidLocale(rawLang) ? rawLang : "es";
  const dict = getDictionary(lang);
  const t = dict.notFound;

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-24 bg-white">
      <div className="text-center max-w-xl mx-auto">
        <p className="text-7xl md:text-8xl font-serif font-bold text-amber-600/90">
          404
        </p>
        <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#991B1B] mt-3">
          {t.eyebrow}
        </p>
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-[#0F1A2E] mt-2">
          {t.title}
        </h1>
        <p className="text-stone-600 max-w-md mx-auto mt-4">
          {t.description}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={`/${lang}`}
            className="w-full sm:w-auto bg-[#991B1B] hover:bg-[#7F1D1D] text-white px-7 py-3.5 rounded text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            {t.homeCta}
          </Link>
          <Link
            href={`/${lang}/soy-nuevo`}
            className="w-full sm:w-auto border border-stone-300 hover:border-[#0F1A2E] text-[#0F1A2E] px-7 py-3.5 rounded text-xs font-semibold tracking-wider uppercase transition-colors"
          >
            {t.visitCta}
          </Link>
        </div>
      </div>
    </section>
  );
}
