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
    { href: `/${lang}/predicas`, label: dict.nav.links.sermons },
    { href: `/${lang}/contacto`, label: dict.nav.links.contact },
  ];

  return (
    <footer className="border-t border-white/10 bg-navy-deep text-white">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-12 md:grid-cols-12 md:px-8 md:py-16">
        <div className="md:col-span-5">
          <Link href={`/${lang}`} className="inline-flex items-center gap-3">
            <Image
              src="/logo.png"
              alt={dict.footer.churchName}
              width={44}
              height={44}
              className="h-11 w-auto"
            />
            <span className="font-heading text-lg font-bold text-white">
              {dict.footer.churchName}
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-gray-300">
            {dict.footer.tagline}
          </p>
        </div>

        <div className="md:col-span-3">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
            {dict.footer.navigationTitle}
          </h2>
          <ul className="mt-4 space-y-2.5">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-sm text-gray-300 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <h2 className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
            {dict.footer.visitTitle}
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="font-semibold text-white">
                {dict.footer.serviceTimesLabel}
              </dt>
              <dd className="text-gray-300">{dict.footer.serviceTimesValue}</dd>
            </div>
            <div>
              <dt className="font-semibold text-white">
                {dict.footer.locationLabel}
              </dt>
              <dd className="text-gray-300">{dict.footer.locationValue}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-gray-400 sm:flex-row md:px-8">
          <p>
            © {new Date().getFullYear()} {dict.footer.copyright}
          </p>
          <p className="font-heading uppercase tracking-[0.1em] text-gold-warm">
            {lang.toUpperCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}
