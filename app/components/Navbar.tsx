"use client";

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
    <header className="absolute top-0 left-0 z-50 w-full bg-transparent">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-4 px-4 py-4 md:px-8 md:py-5">
        <nav
          aria-label={dict.nav.mainNavLabel}
          className="hidden items-center gap-2 lg:flex"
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
                    ? "rounded-full bg-crimson-primary px-4 py-1.5 text-white hover:bg-crimson-hover"
                    : "rounded px-3 py-1.5 text-white/90 hover:bg-white/10 hover:text-white"
                }`}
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
          className="rounded p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm lg:hidden"
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        <div
          role="group"
          aria-label={dict.nav.languageSelectorLabel}
          className="flex items-center rounded border border-white/25 bg-white/10 font-heading text-xs font-bold text-white backdrop-blur-sm"
        >
          <Link
            href={getLocaleHref("es")}
            aria-current={lang === "es" ? "true" : undefined}
            aria-label={dict.nav.switchToEs}
            className={`rounded-l px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
              lang === "es"
                ? "bg-crimson-primary text-white"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            ES
          </Link>
          <span aria-hidden="true" className="text-white/30">
            |
          </span>
          <Link
            href={getLocaleHref("en")}
            aria-current={lang === "en" ? "true" : undefined}
            aria-label={dict.nav.switchToEn}
            className={`rounded-r px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm ${
              lang === "en"
                ? "bg-crimson-primary text-white"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            EN
          </Link>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-navy-deep shadow-lg lg:hidden"
        >
          <nav
            aria-label={dict.nav.mobileNavLabel}
            className="mx-auto flex max-w-[1280px] flex-col gap-1.5 px-4 py-4 md:px-8"
          >
            {navLinks.map(({ href, label, exact }) => {
              const active = isActive(href, exact);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBaseClasses} rounded px-4 py-3 ${
                    active
                      ? "bg-crimson-primary text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
