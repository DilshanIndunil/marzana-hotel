import React from "react";

/** Exact Noorvella Eyebrow: `01 —— HOSPITALITY REIMAGINED` */
export function SectionEyebrow({
  index,
  label,
  dark = false,
  centered = false,
  className = "",
}: {
  index: string;
  label: string;
  dark?: boolean;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-3 type-eyebrow ${
        centered ? "justify-center" : ""
      } ${className}`}
    >
      <span className={dark ? "text-[var(--white)]" : "text-[var(--cobalt)]"}>
        {index}
      </span>
      <span
        className={`inline-block h-[1px] w-7 shrink-0 ${
          dark ? "bg-white/45" : "bg-[var(--ink)]/30"
        }`}
        aria-hidden="true"
      />
      <span className={dark ? "text-[var(--white)]" : "text-[var(--ink)]"}>
        {label}
      </span>
    </div>
  );
}
