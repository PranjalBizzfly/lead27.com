"use client";

import { useId, useState } from "react";

export type FaqItem = { question: string; answer: string };

/** Single-open FAQ accordion: opening one question closes the previously open one. */
export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number>(-1);
  const uid = useId();
  return (
    <div className="mx-auto w-full max-w-3xl space-y-3 sm:space-y-4">
      {items.map((f, i) => {
        const isOpen = open === i;
        const qId = `${uid}-q${i}`;
        const aId = `${uid}-a${i}`;
        return (
          <div
            key={f.question}
            data-open={isOpen || undefined}
            className="glass reveal group overflow-hidden rounded-2xl transition duration-300 hover:border-brass/40 data-[open]:border-brass/60 data-[open]:shadow-[var(--shadow-lift)]"
          >
            <h3 className="m-0">
              <button
                type="button"
                id={qId}
                aria-expanded={isOpen}
                aria-controls={aId}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass sm:px-6 sm:py-5"
              >
                <span className="pr-4 font-display text-base font-semibold text-ink transition-colors group-hover:text-brass group-data-[open]:text-brass sm:text-lg">{f.question}</span>
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-surface-2 text-muted transition duration-300 group-data-[open]:rotate-180 group-data-[open]:border-transparent group-data-[open]:bg-accent group-data-[open]:text-white">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
                </span>
              </button>
            </h3>
            <div id={aId} role="region" aria-labelledby={qId} data-open={isOpen} className="faq-panel">
              <div>
                <div className="faq-panel-inner mt-1 border-t border-line px-4 pb-5 pt-4 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6 sm:text-base">
                  {f.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
