"use client";

import React, { useState } from "react";
import { Minus, Plus } from "lucide-react";

export interface FaqEntry {
  question: string;
  answer: string;
}

/** Exact Noorvella Hairline FAQ Accordion (350ms spring-ease, collapsed panels isolated from a11y tree) */
export function FaqAccordion({ items }: { items: readonly FaqEntry[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const panelId = `marzana-faq-${idx}`;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
            >
              <h4 className="type-h4 !text-[18px] sm:!text-[20px]">
                {item.question}
              </h4>
              <span
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-[var(--ink)] transition-colors duration-200"
                aria-hidden="true"
              >
                {isOpen ? (
                  <Minus className="h-4 w-4 text-[var(--cobalt)]" strokeWidth={1.6} />
                ) : (
                  <Plus className="h-4 w-4" strokeWidth={1.6} />
                )}
              </span>
            </button>

            <div
              id={panelId}
              data-open={isOpen ? "true" : "false"}
              aria-hidden={!isOpen}
              className="faq-panel"
            >
              <div className="faq-panel-inner">
                <p className="pb-6 pr-8 type-mono max-w-[680px]">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
