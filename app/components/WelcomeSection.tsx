import ScrollReveal from "@/app/components/ScrollReveal";
import type { Dictionary } from "@/lib/i18n";

type WelcomeData = Dictionary["homePage"]["welcome"];

function HighlightIcon({ id }: { id: string }) {
  const iconProps = {
    className: "h-5 w-5",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.8,
    "aria-hidden": true as const,
  };

  switch (id) {
    case "singles":
      return (
        <svg {...iconProps}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21s-6.716-4.35-9.192-8.21C.92 9.83 2.13 5.75 5.64 4.72c2.14-.63 4.46.15 5.86 1.86L12 7.2l.5-.62c1.4-1.71 3.72-2.49 5.86-1.86 3.51 1.03 4.72 5.11 2.83 8.07C18.716 16.65 12 21 12 21Z"
          />
        </svg>
      );
    case "children":
      return (
        <svg {...iconProps}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l2.2 4.6 5.05.73-3.65 3.56.86 5.03L12 14.54l-4.46 2.38.86-5.03-3.65-3.56 5.05-.73L12 3Z"
          />
        </svg>
      );
    case "marriages":
      return (
        <svg {...iconProps}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 10.5L12 3l9 7.5M5.25 9.75V20a.75.75 0 00.75.75h12a.75.75 0 00.75-.75V9.75"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 16.5s-2.5-1.65-3.25-3.15c-.55-1.1.05-2.35 1.25-2.6.8-.17 1.55.25 2 .9.45-.65 1.2-1.07 2-.9 1.2.25 1.8 1.5 1.25 2.6-.75 1.5-3.25 3.15-3.25 3.15Z"
          />
        </svg>
      );
    case "community":
      return (
        <svg {...iconProps}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 005 18.5V20M14.5 7.5a3.5 3.5 0 11-7 0 3.5 3.5 0 017 0ZM21 20v-1.25a3 3 0 00-2.25-2.9M16.5 4.2a3.25 3.25 0 010 6.3"
          />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.25C10.5 5.15 8.5 4.5 6 4.5c-1.15 0-2.18.2-3 .55v13.2c.82-.35 1.85-.55 3-.55 2.5 0 4.5.65 6 1.75m0-13.2c1.5-1.1 3.5-1.75 6-1.75 1.15 0 2.18.2 3 .55v13.2c-.82-.35-1.85-.55-3-.55-2.5 0-4.5.65-6 1.75m0-13.2v13.2"
          />
        </svg>
      );
  }
}

export default function WelcomeSection({ welcome }: { welcome: WelcomeData }) {
  return (
    <section className="bg-bg-subtle py-16 md:py-24">
      <div className="mx-auto max-w-[1280px] px-4 md:px-8">
        {/* Encabezado Editorial */}
        <ScrollReveal className="mx-auto max-w-4xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-crimson-primary">
            {welcome.eyebrow}
          </p>
          <h2 className="mt-2 font-heading text-2xl leading-snug font-bold tracking-tight text-navy-deep sm:text-3xl md:text-[40px] md:leading-[48px]">
            {welcome.title}
          </h2>
          <div className="mx-auto mt-5 h-0.5 w-14 bg-crimson-primary" />
          <div className="mx-auto mt-6 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-gray-600 md:text-lg">
            {welcome.intro.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </ScrollReveal>

        {/* Lista de 5 Puntos Destacados */}
        <div className="mt-12 md:mt-14">
          <ScrollReveal delay={80}>
            <h3 className="text-center font-heading text-xl font-bold text-navy-deep md:text-2xl">
              {welcome.listTitle}
            </h3>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-6">
            {welcome.highlights.map((item, index) => {
              const spanClass =
                index < 3
                  ? "lg:col-span-2"
                  : index === 3
                    ? "lg:col-span-3"
                    : "md:col-span-2 lg:col-span-3";

              return (
                <ScrollReveal
                  key={item.id}
                  delay={index * 100}
                  className={`flex ${spanClass}`}
                >
                  <article className="flex h-full w-full flex-col rounded-lg border border-border-subtle bg-bg-canvas p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_6px_18px_rgba(0,0,0,0.07)]">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-crimson-primary/10 text-crimson-primary">
                        <HighlightIcon id={item.id} />
                      </div>
                      <div>
                        <h4 className="font-heading text-lg font-bold text-navy-deep">
                          {item.title}
                        </h4>
                        <p className="mt-2 font-sans text-sm leading-relaxed text-gray-600 md:text-[15px]">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        {/* Cierre, Versículo Destacado y Despedida */}
        <div className="mx-auto mt-12 max-w-3xl text-center md:mt-14">
          <ScrollReveal>
            <p className="font-sans text-base leading-relaxed text-gray-700 md:text-lg">
              {welcome.closingInvitation}
            </p>
          </ScrollReveal>

          <ScrollReveal delay={120}>
            <blockquote className="mt-8 rounded-lg border border-gold-warm/30 border-l-4 border-l-crimson-primary bg-[#FEF9EE] px-6 py-6 text-left shadow-[0_2px_8px_rgba(0,0,0,0.03)] sm:px-8 sm:py-7">
              <p className="font-heading text-xl italic leading-snug font-semibold text-navy-deep md:text-2xl">
                {welcome.verse.quote}
              </p>
              <footer className="mt-3 font-heading text-xs font-bold uppercase tracking-[0.12em] text-crimson-primary">
                — {welcome.verse.reference}
              </footer>
            </blockquote>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <p className="mt-8 font-heading text-lg leading-relaxed font-semibold text-navy-deep md:text-xl">
              {welcome.farewell}
            </p>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
