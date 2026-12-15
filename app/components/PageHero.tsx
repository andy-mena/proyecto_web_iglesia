interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export default function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep py-18 text-white md:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy-slate/80 via-navy-deep to-navy-deep"
      />
      <div className="relative mx-auto my-auto flex max-w-[1280px] flex-col items-center justify-center px-4 text-center md:items-start md:px-8 md:text-left">
        <p className="font-heading text-xs font-bold uppercase tracking-[0.1em] text-gold-warm">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl font-heading text-[36px] leading-[44px] font-bold tracking-[-0.02em] text-white md:text-[56px] md:leading-[64px] md:tracking-[-0.03em]">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl font-sans text-base leading-6 text-gray-300 md:text-lg md:leading-7">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
