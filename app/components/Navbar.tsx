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
  "rounded px-3 py-2 font-heading text-xs font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm";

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

  const navLinks = [
    { href: `/${lang}`, label: dict.nav.links.home, exact: true },
    { href: `/${lang}/soy-nuevo`, label: dict.nav.links.newHere, exact: false },
    { href: `/${lang}/sobre-nosotros`, label: dict.nav.links.about, exact: false },
    { href: `/${lang}/ministerios`, label: dict.nav.links.ministries, exact: false },
    { href: `/${lang}/predicas`, label: dict.nav.links.sermons, exact: false },
    { href: `/${lang}/contacto`, label: dict.nav.links.contact, exact: false },
  ] as const;

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const isActive = (href: string, exact: boolean) => {
    const normalized = pathname.replace(/\/$/, "") || "/";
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
    <header className="sticky top-0 z-50 w-full border-b border-border-subtle bg-bg-canvas">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-3 md:px-8 md:py-4">
        <Link
          href={`/${lang}`}
          className="flex shrink-0 items-center gap-3 rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
        >
          <Image
            src="/logo.png"
            alt={dict.nav.churchName}
            width={44}
            height={44}
            className="h-10 w-auto md:h-11"
            priority
          />
          <span className="hidden font-heading text-sm font-bold tracking-tight text-navy-deep sm:inline-block">
            {dict.nav.churchName}
          </span>
        </Link>

        <nav
          aria-label={dict.nav.mainNavLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map(({ href, label, exact }) => {
            const active = isActive(href, exact);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${linkBaseClasses} ${
                  active
                    ? "text-crimson-primary underline decoration-crimson-primary decoration-2 underline-offset-8"
                    : "text-navy-deep hover:bg-bg-subtle hover:text-crimson-primary"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <div
            role="group"
            aria-label="Selector de idioma"
            className="flex items-center rounded border border-border-subtle bg-bg-subtle font-heading text-xs font-bold"
          >
            <Link
              href={getLocaleHref("es")}
              aria-current={lang === "es" ? "true" : undefined}
              aria-label={dict.nav.switchToEs}
              className={`rounded-l px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
                lang === "es"
                  ? "bg-navy-deep text-white"
                  : "text-navy-deep hover:text-crimson-primary"
              }`}
            >
              ES
            </Link>
            <Link
              href={getLocaleHref("en")}
              aria-current={lang === "en" ? "true" : undefined}
              aria-label={dict.nav.switchToEn}
              className={`rounded-r px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
                lang === "en"
                  ? "bg-navy-deep text-white"
                  : "text-navy-deep hover:text-crimson-primary"
              }`}
            >
              EN
            </Link>
          </div>

          <Link
            href={`/${lang}/soy-nuevo`}
            className="hidden rounded bg-crimson-primary px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm sm:inline-flex"
          >
            {dict.nav.planVisit}
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            className="rounded p-2 text-navy-deep transition-colors hover:bg-bg-subtle hover:text-crimson-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm lg:hidden"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border-subtle bg-bg-canvas shadow-[0_4px_12px_rgba(0,0,0,0.06)] lg:hidden"
        >
          <nav
            aria-label={dict.nav.mobileNavLabel}
            className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4 md:px-8"
          >
            {navLinks.map(({ href, label, exact }) => {
              const active = isActive(href, exact);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBaseClasses} py-3 ${
                    active
                      ? "bg-crimson-primary text-white"
                      : "text-navy-deep hover:bg-bg-subtle hover:text-crimson-primary"
                  }`}
                >
                  {label}
                </Link>
              );
            })}

            <Link
              href={`/${lang}/soy-nuevo`}
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 rounded bg-crimson-primary px-4 py-3 text-center font-heading text-xs font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-crimson-hover sm:hidden"
            >
              {dict.nav.planVisit}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
