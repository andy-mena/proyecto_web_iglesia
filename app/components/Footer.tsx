import Image from "next/image";
import Link from "next/link";
import type { Dictionary, Locale } from "@/lib/i18n";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export default function Footer({ lang, dict }: FooterProps) {
  const navLinks = [
    { href: `/${lang}`, label: dict.nav.links.home },
    { href: `/${lang}/soy-nuevo`, label: dict.nav.links.newHere },
    { href: `/${lang}/sobre-nosotros`, label: dict.nav.links.about },
    { href: `/${lang}/ministerios`, label: dict.nav.links.ministries },
    { href: `/${lang}/contacto`, label: dict.nav.links.contact },
  ];

  const socialButtonClasses =
    "flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 transition-colors hover:bg-crimson-primary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 md:px-8 md:py-16 lg:grid-cols-12">
        {/* Columna 1: Logo, Identidad y Redes */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-4">
          <Link
            href={`/${lang}`}
            className="inline-block rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
          >
            <Image
              src="/logo.svg"
              alt={dict.footer.churchName}
              width={220}
              height={141}
              unoptimized
              loading="lazy"
              decoding="async"
              className="h-auto w-[220px]"
            />
          </Link>

          <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-gray-300 md:mx-0">
            {dict.footer.tagline}
          </p>

          <div className="mt-6 flex items-center justify-center gap-3 md:justify-start">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.social.facebook}
              className={socialButtonClasses}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.7v3h2.6v8h3.2z" />
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.social.youtube}
              className={socialButtonClasses}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z" />
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={dict.footer.social.instagram}
              className={socialButtonClasses}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Columna 2: Navegación */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-2">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
            {dict.footer.navigationTitle}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="font-sans text-sm text-gray-300 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Columna 3: Horarios y Sede */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-3">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
            {dict.footer.visitTitle}
          </h2>
          <dl className="mt-4 space-y-4">
            <div>
              <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
                {dict.footer.serviceTimesLabel}
              </dt>
              <dd className="mt-0.5 font-sans text-sm font-bold text-white">
                {dict.footer.serviceTimesValue}
              </dd>
            </div>
            <div>
              <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
                {dict.footer.bibleStudyLabel}
              </dt>
              <dd className="mt-0.5 font-sans text-sm font-bold text-white">
                {dict.footer.bibleStudyValue}
              </dd>
            </div>
            <div>
              <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
                {dict.footer.worshipServiceLabel}
              </dt>
              <dd className="mt-0.5 font-sans text-sm font-bold text-white">
                {dict.footer.worshipServiceValue}
              </dd>
            </div>
            <div>
              <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.08em] text-gray-400">
                {dict.footer.locationLabel}
              </dt>
              <dd className="mt-0.5 font-sans text-sm font-bold text-white">
                {dict.footer.locationValue}
              </dd>
            </div>
          </dl>
        </div>

        {/* Columna 4: Peticiones de Oración */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left lg:col-span-3">
          <div className="flex items-center justify-center gap-2 md:justify-start">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 shrink-0 text-gold-warm"
            >
              <path d="M12 2l2.1 6.2L20.5 10l-6.4 1.8L12 18l-2.1-6.2L3.5 10l6.4-1.8L12 2z" />
            </svg>
            <h2 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-white">
              {dict.footer.prayer.title}
            </h2>
          </div>

          <p className="mt-4 font-sans text-sm leading-relaxed text-gray-300">
            {dict.footer.prayer.description}
          </p>

          <Link
            href={`/${lang}/contacto`}
            className="mt-5 inline-flex w-full items-center justify-center rounded bg-crimson-primary px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
          >
            {dict.footer.prayer.cta}
          </Link>

          <p className="mt-3 font-sans text-xs text-gray-400">
            {dict.footer.prayer.pastoralLineLabel}{" "}
            <a
              href="tel:+17327455853"
              className="font-semibold text-white transition-colors hover:text-gold-warm"
            >
              {dict.footer.prayer.pastoralLineValue}
            </a>
          </p>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-3 px-4 py-6 text-center text-xs text-gray-400 sm:flex-row md:px-8 md:text-left">
          <p>© 2026 {dict.footer.copyright}</p>

          <div className="flex flex-wrap items-center justify-center gap-5 md:justify-start">
            <Link
              href={`/${lang}/contacto`}
              className="transition-colors hover:text-white"
            >
              {dict.footer.bottomLinks.contact}
            </Link>
            <Link
              href={`/${lang}/privacidad`}
              className="transition-colors hover:text-white"
            >
              {dict.footer.bottomLinks.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
