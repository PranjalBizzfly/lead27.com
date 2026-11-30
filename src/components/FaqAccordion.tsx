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
            className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white/70 backdrop-blur-md transition duration-300 hover:border-brass/40 hover:shadow-md data-[open]:border-brass/80 data-[open]:bg-white data-[open]:shadow-lg data-[open]:shadow-brass/10"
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
                <span className="pr-4 font-display text-base font-semibold text-slate-900 transition-colors group-data-[open]:text-brass sm:text-lg">{f.question}</span>
                <span aria-hidden className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition duration-300 group-data-[open]:rotate-180 group-data-[open]:bg-brass group-data-[open]:text-white">
                  <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor"><path d="M5.3 7.3a1 1 0 0 1 1.4 0L10 10.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 0 1 0-1.4Z" /></svg>
                </span>
              </button>
            </h3>
            <div id={aId} role="region" aria-labelledby={qId} hidden={!isOpen} className="mt-1 border-t border-slate-100 px-4 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:px-6 sm:pb-6 sm:text-base">
              {f.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
