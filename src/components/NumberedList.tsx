import React from "react";
import { MarzanaStar } from "./BrandMark";

export interface NumberedRowItem {
  num: string;
  title: string;
  text?: string;
}

/** Exact Noorvella Numbered Hairline Row List (Blue Index Left + Mono Heading + 8-Point Star Right) */
export function NumberedList({
  items,
  dark = false,
  compact = false,
}: {
  items: readonly NumberedRowItem[];
  dark?: boolean;
  compact?: boolean;
}) {
  return (
    <div
      className={`divide-y border-y ${
        dark
          ? "divide-white/15 border-white/15"
          : "divide-[var(--line)] border-[var(--line)]"
      }`}
    >
      {items.map((item) => (
        <div key={item.num + item.title} className="py-4 sm:py-5">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-baseline gap-4 sm:gap-5">
              <span
                className={`type-eyebrow shrink-0 ${
                  dark ? "text-[var(--white)]" : "text-[var(--cobalt)]"
                }`}
              >
                {item.num}
              </span>
              <div>
                <h6
                  className={`type-row-title ${
                    dark ? "!text-[var(--white)]" : ""
                  }`}
                >
                  {item.title}
                </h6>
                {!compact && item.text && (
                  <p
                    className={`mt-1.5 type-mono ${
                      dark ? "!text-[var(--white-glass)]" : ""
                    }`}
                  >
                    {item.text}
                  </p>
                )}
              </div>
            </div>
            <MarzanaStar
              className="h-3.5 w-3.5 shrink-0 mt-0.5"
              color={dark ? "#ffffff" : "#111111"}
              dotColor={dark ? "#dce8f3" : "#3e74a8"}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
