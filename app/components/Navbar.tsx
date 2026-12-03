"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "INICIO" },
  { href: "/sobre-nosotros", label: "SOBRE NOSOTROS" },
  { href: "/eventos", label: "EVENTOS" },
  { href: "/ministerios", label: "MINISTERIOS" },
  { href: "/predicas", label: "PRÉDICAS" },
  { href: "/contacto", label: "CONTACTO" },
] as const;

type Language = "es" | "en";

const linkBaseClasses =
  "rounded px-3 py-2 font-heading text-xs font-bold uppercase tracking-[0.1em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C19A2D]";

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

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="relative z-50 w-full bg-transparent">
      <div className="mx-auto flex w-full max-w-[1280px] items-center justify-end gap-4 px-4 py-3 md:px-8 md:py-4 lg:justify-between">
        <nav
          aria-label="Navegación principal"
          className="hidden items-center justify-start gap-1 lg:flex"
        >
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`${linkBaseClasses} ${
                  active
                    ? "bg-[#9B0000] text-white hover:bg-[#7D0000]"
                    : "text-[#111827] hover:bg-[#9B0000]/10 hover:text-[#9B0000]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-3">
          <div className="flex items-center rounded-md border border-[#111827]/30 font-heading text-xs font-bold">
            <button
              type="button"
              onClick={() => setLanguage("es")}
              aria-pressed={language === "es"}
              aria-label="Cambiar idioma a español"
              className={`rounded-l-md px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C19A2D] ${
                language === "es"
                  ? "bg-[#9B0000] text-white"
                  : "text-[#111827] hover:bg-[#9B0000]/10 hover:text-[#9B0000]"
              }`}
            >
              ES
            </button>
            <span aria-hidden="true" className="text-[#111827]/30">
              |
            </span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
              aria-label="Cambiar idioma a inglés"
              className={`rounded-r-md px-2.5 py-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C19A2D] ${
                language === "en"
                  ? "bg-[#9B0000] text-white"
                  : "text-[#111827] hover:bg-[#9B0000]/10 hover:text-[#9B0000]"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            className="rounded p-2 text-[#111827] transition-colors hover:bg-[#9B0000]/10 hover:text-[#9B0000] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C19A2D] lg:hidden"
          >
            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full border-t border-[#E5E7EB] bg-white shadow-[0_4px_12px_rgba(0,0,0,0.06)] lg:hidden"
        >
          <nav
            aria-label="Navegación móvil"
            className="mx-auto flex max-w-[1280px] flex-col gap-1 px-4 py-4 md:px-8"
          >
            {NAV_LINKS.map(({ href, label }) => {
              const active = isActive(href);

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`${linkBaseClasses} py-3 ${
                    active
                      ? "bg-[#9B0000] text-white"
                      : "text-[#111827] hover:bg-[#9B0000]/10 hover:text-[#9B0000]"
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
