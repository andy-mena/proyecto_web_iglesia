"use client";

import { useState } from "react";

export interface CoreValueItem {
  number: string;
  title: string;
  reference: string;
  description: string;
}

interface ValuesAccordionProps {
  items: CoreValueItem[];
}

export default function ValuesAccordion({ items }: ValuesAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const isCrimsonBadge = index % 3 === 0;
        const isGoldBadge = index % 3 === 1;
        const badgeClass = isCrimsonBadge
          ? "bg-crimson-primary/10 text-crimson-primary"
          : isGoldBadge
            ? "bg-gold-warm/15 text-gold-hover"
            : "bg-navy-deep text-white";

        const panelId = `value-panel-${item.number}`;
        const buttonId = `value-button-${item.number}`;

        return (
          <div
            key={item.number}
            className="overflow-hidden rounded-lg border border-border-subtle bg-bg-canvas transition-shadow hover:shadow-[0_4px_12px_rgba(0,0,0,0.04)]"
          >
            <button
              id={buttonId}
              type="button"
              onClick={() => toggleItem(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-bg-subtle focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold-warm"
            >
              <div className="flex items-center gap-4">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded font-heading text-xs font-bold ${badgeClass}`}
                >
                  {item.number}
                </span>
                <div>
                  <h3 className="font-heading text-base font-bold text-navy-deep md:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-heading text-[11px] font-semibold uppercase tracking-[0.08em] text-gray-500">
                    {item.reference}
                  </p>
                </div>
              </div>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`h-5 w-5 shrink-0 text-gray-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-crimson-primary" : ""
                }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="border-t border-border-subtle bg-bg-subtle/60 px-5 py-4 pl-[4.5rem]"
              >
                <p className="font-sans text-sm leading-relaxed text-gray-600 md:text-base">
                  {item.description}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
