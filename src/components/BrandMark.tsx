import React from "react";

/** 8-point geometric heritage courtyard star emblem (matching Noorvella) */
export function MarzanaStar({
  className = "h-[18px] w-[18px]",
  color = "currentColor",
  dotColor,
}: {
  className?: string;
  color?: string;
  dotColor?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g transform="translate(12 12)">
        <rect
          x="-6.6"
          y="-6.6"
          width="13.2"
          height="13.2"
          stroke={color}
          strokeWidth="1.4"
        />
        <rect
          x="-6.6"
          y="-6.6"
          width="13.2"
          height="13.2"
          transform="rotate(45)"
          stroke={color}
          strokeWidth="1.4"
        />
        <circle cx="0" cy="0" r="2" fill={dotColor ?? color} />
      </g>
    </svg>
  );
}

export function MarzanaWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 text-[var(--ink)]">
      <MarzanaStar className={compact ? "h-[18px] w-[18px]" : "h-[20px] w-[20px]"} />
      <span
        className="text-[13px] font-medium uppercase tracking-[0.26em] leading-none"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        MARZANA
      </span>
    </span>
  );
}
