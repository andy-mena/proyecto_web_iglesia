"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Dictionary, Locale } from "@/lib/i18n";

interface NavbarProps {
  lang: Locale;
  dict: Dictionary;
}

const linkBaseClasses =
  "font-heading text-xs font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

function MenuIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="h-6 w-6"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="h-6 w-6"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export default function Navbar({ lang, dict }: NavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  }

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.links.home, exact: true },
    { href: `/${lang}/soy-nuevo`, label: dict.nav.links.newHere, exact: false },
    { href: `/${lang}/sobre-nosotros`, label: dict.nav.links.about, exact: false },
    { href: `/${lang}/ministerios`, label: dict.nav.links.ministries, exact: false },
    { href: `/${lang}/contacto`, label: dict.nav.links.contact, exact: false },
  ] as const;

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const normalizedPath = pathname ? pathname.replace(/\/$/, "") : "";
  const isLightVariant =
    normalizedPath !== "" &&
    normalizedPath !== `/${lang}` &&
    normalizedPath !== `/${lang}/contacto`;

  const isActive = (href: string, exact: boolean) => {
    const normalized = (pathname ?? "").replace(/\/$/, "") || "/";
    if (exact) return normalized === href;
    return normalized === href || normalized.startsWith(`${href}/`);
  };

  const getLocaleHref = (targetLang: Locale) => {
    if (!pathname) return `/${targetLang}`;
    const replaced = pathname.replace(/^\/(es|en)(?=\/|$)/, `/${targetLang}`);
    return replaced === pathname && !pathname.startsWith(`/${targetLang}`)
      ? `/${targetLang}`
      : replaced;
  };

  return (
    <header
      className={
        isLightVariant
          ? "absolute top-0 left-0 z-50 w-full px-4 pt-4 sm:px-6 md:pt-6 lg:px-8"
          : "absolute top-0 left-0 z-50 w-full bg-transparent"
      }
    >
      <div
        className={
          isLightVariant
            ? "mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 rounded-md bg-white px-6 py-3 shadow-lg"
            : "mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-5"
        }
      >
        <nav
          aria-label={dict.nav.mainNavLabel}
          className="hidden items-center gap-2 lg:flex"
        >
          {navLinks.map(({ href, label, exact }) => {
            const active = isActive(href, exact);

            const linkColorClass = isLightVariant
              ? active
                ? "rounded px-3 py-1.5 text-crimson-primary underline decoration-crimson-primary decoration-2 underline-offset-8"
                : "rounded px-3 py-1.5 text-navy-deep hover:bg-bg-subtle hover:text-crimson-primary"
              : active
                ? "rounded-full bg-crimson-primary px-4 py-1.5 text-white hover:bg-crimson-hover"
                : "rounded px-3 py-1.5 text-white/90 hover:bg-white/10 hover:text-white";

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${linkBaseClasses} ${linkColorClass}`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
          className={`rounded p-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm lg:hidden ${
            isLightVariant
              ? "text-navy-deep hover:bg-bg-subtle"
              : "text-white hover:bg-white/10"
          }`}
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <div
          role="group"
          aria-label={dict.nav.languageSelectorLabel}
          className={`flex items-center rounded border font-heading text-xs font-bold ${
            isLightVariant
              ? "border-border-subtle bg-bg-subtle text-navy-deep"
              : "border-white/25 bg-white/10 text-white backdrop-blur-sm"
          }`}
        >
          <Link
            href={getLocaleHref("es")}
            aria-current={lang === "es" ? "true" : undefined}
            aria-label={dict.nav.switchToEs}
            className={`rounded-l px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
              lang === "es"
                ? "bg-crimson-primary text-white"
                : isLightVariant
                  ? "text-navy-deep/80 hover:bg-bg-canvas hover:text-crimson-primary"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            ES
          </Link>
          <span
            aria-hidden="true"
            className={isLightVariant ? "text-border-subtle" : "text-white/30"}
          >
            |
          </span>
          <Link
            href={getLocaleHref("en")}
            aria-current={lang === "en" ? "true" : undefined}
            aria-label={dict.nav.switchToEn}
            className={`rounded-r px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
              lang === "en"
                ? "bg-crimson-primary text-white"
                : isLightVariant
                  ? "text-navy-deep/80 hover:bg-bg-canvas hover:text-crimson-primary"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            EN
          </Link>
        </div>
      </div>

      {/* Menú móvil a pantalla completa (100dvh) — Blanco puro, carmesí y dorado */}
      <div
        id="mobile-menu"
        aria-hidden={!isMenuOpen}
        className={`fixed inset-0 z-50 flex h-[100dvh] w-full flex-col justify-between bg-white transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          isMenuOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-4 opacity-0"
        }`}
      >
        {/* Cabecera superior del menú móvil */}
        <div className="flex items-center justify-between border-b border-stone-200/80 px-6 py-4">
          <Link
            href={`/${lang}`}
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <Image
              src="/logo.svg"
              alt={dict.nav.churchName}
              width={157}
              height={100}
              unoptimized
              loading="lazy"
              decoding="async"
              className="h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            aria-label={dict.nav.closeMenu}
            className="rounded p-2 text-stone-600 transition-colors hover:text-[#991B1B] active:text-[#991B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Lista de enlaces centrales */}
        <nav
          aria-label={dict.nav.mobileNavLabel}
          className="flex flex-1 flex-col justify-center space-y-2 overflow-y-auto px-8"
        >
          {navLinks.map(({ href, label, exact }) => {
            const active = isActive(href, exact);

            return (
              <Link
                key={href}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`relative flex items-center border-b border-stone-100 py-3.5 font-heading text-2xl font-semibold tracking-tight transition-colors last:border-b-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  active
                    ? "pl-4 text-[#991B1B]"
                    : "text-stone-800 hover:text-[#991B1B]"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1/2 left-0 h-6 w-[3px] -translate-y-1/2 rounded-full bg-amber-600"
                  />
                )}
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Pie del menú móvil */}
        <div className="border-t border-stone-200/80 bg-stone-50/60 px-8 pt-4 pb-8">
          <div className="flex items-center justify-between">
            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-stone-500">
              {dict.nav.languageSelectorLabel}
            </span>
            <div
              role="group"
              aria-label={dict.nav.languageSelectorLabel}
              className="inline-flex items-center gap-1 rounded-md border border-stone-200 bg-white p-1 font-heading text-xs font-bold"
            >
              <Link
                href={getLocaleHref("es")}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={lang === "es" ? "true" : undefined}
                aria-label={dict.nav.switchToEs}
                className={`rounded px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  lang === "es"
                    ? "bg-[#991B1B] text-white ring-1 ring-amber-500/70"
                    : "text-stone-600 hover:text-[#991B1B]"
                }`}
              >
                ES
              </Link>
              <Link
                href={getLocaleHref("en")}
                onClick={() => setIsMenuOpen(false)}
                tabIndex={isMenuOpen ? 0 : -1}
                aria-current={lang === "en" ? "true" : undefined}
                aria-label={dict.nav.switchToEn}
                className={`rounded px-3 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  lang === "en"
                    ? "bg-[#991B1B] text-white ring-1 ring-amber-500/70"
                    : "text-stone-600 hover:text-[#991B1B]"
                }`}
              >
                EN
              </Link>
            </div>
          </div>

          <Link
            href={`/${lang}/soy-nuevo`}
            onClick={() => setIsMenuOpen(false)}
            tabIndex={isMenuOpen ? 0 : -1}
            className="mt-4 block w-full rounded-lg bg-[#991B1B] py-3.5 text-center font-heading text-xs font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#7F1D1D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
          >
            {dict.nav.planVisit}
          </Link>

          <p className="mt-4 text-center font-sans text-xs tracking-wide text-stone-500">
            870 Hamilton St., Somerset, NJ
          </p>
        </div>
      </div>
    </header>
  );
}
