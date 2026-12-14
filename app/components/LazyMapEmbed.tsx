"use client";

import { useEffect, useRef, useState } from "react";

interface LazyMapEmbedProps {
  src: string;
  title: string;
  address: string;
  loadLabel: string;
  hintLabel: string;
  className?: string;
}

export default function LazyMapEmbed({
  src,
  title,
  address,
  loadLabel,
  hintLabel,
  className = "aspect-video w-full",
}: LazyMapEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isLoaded) return;

    const element = containerRef.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const frameId = requestAnimationFrame(() => setIsLoaded(true));
      return () => cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsLoaded(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "250px" },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [isLoaded]);

  return (
    <div ref={containerRef} className={`${className} relative`}>
      {isLoaded ? (
        <iframe
          title={title}
          src={src}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen={false}
          className="h-full w-full border-0"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-navy-deep via-navy-slate to-navy-deep p-6 text-center text-white">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-gold-warm">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
            >
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <p className="mt-4 font-heading text-lg font-bold text-white">
            {address}
          </p>
          <p className="mt-1 max-w-md font-sans text-xs text-gray-300">
            {hintLabel}
          </p>
          <button
            type="button"
            onClick={() => setIsLoaded(true)}
            className="mt-5 inline-flex items-center gap-2 rounded bg-crimson-primary px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-white transition-colors hover:bg-crimson-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-warm"
          >
            {loadLabel}
          </button>
        </div>
      )}
    </div>
  );
}
