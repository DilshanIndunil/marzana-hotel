import React from "react";
import Link from "next/link";

export type MarzanaButtonVariant =
  | "dark"
  | "light"
  | "outline-dark"
  | "outline-light"
  | "submit";

const VARIANT_CLASSES: Record<MarzanaButtonVariant, string> = {
  dark: "btn-marzana--dark",
  light: "btn-marzana--light",
  "outline-dark": "btn-marzana--outline-dark",
  "outline-light": "btn-marzana--outline-light",
  submit: "btn-marzana--submit",
};

export function MarzanaButton({
  label,
  href,
  variant = "dark",
  className = "",
  type = "button",
  onClick,
  external = false,
  tabIndex,
}: {
  label: string;
  href?: string;
  variant?: MarzanaButtonVariant;
  className?: string;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  external?: boolean;
  tabIndex?: number;
}) {
  const cls = `btn-marzana ${VARIANT_CLASSES[variant]} ${className}`;
  const inner = (
    <>
      <span className="btn-marzana-dot" aria-hidden="true" />
      <span>{label}</span>
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={cls}
          tabIndex={tabIndex}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick} tabIndex={tabIndex}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={cls} tabIndex={tabIndex}>
      {inner}
    </button>
  );
}
