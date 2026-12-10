"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "@/data/brand";
import { MarzanaWordmark } from "./BrandMark";
import { MarzanaButton } from "./MarzanaButton";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Stay", href: "/stay" },
  { label: "Experience", href: "/experience" },
  { label: "Dining", href: "/dining" },
  { label: "Wellness", href: "/wellness" },
  { label: "Explore", href: "/explore" },
  { label: "About", href: "/about" },
] as const;

const SERVICE_LINKS = [
  { label: "Reservations", href: "/booking" },
  { label: "Contact", href: "/contact" },
  { label: "FAQs", href: "/faq" },
  { label: "Guest Information", href: "/experience" },
] as const;

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-[var(--white)] border-t border-[var(--line)] pt-16 md:pt-20 pb-7">
      <div className="container-marzana">
        {/* Top 4-Column Editorial Directory */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Col 1: Brand, Bio, Contact */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="MARZANA home" className="inline-block">
              <MarzanaWordmark />
            </Link>
            <p className="type-mono max-w-[320px]">{BRAND.bio}</p>
            <div className="pt-1 space-y-1 text-[12px] font-mono">
              <p className="text-[var(--ink)]">{BRAND.address}</p>
              <div>
                <a href={`mailto:${BRAND.email}`} className="marzana-footer-link">
                  {BRAND.email}
                </a>
              </div>
              <div>
                <a href={BRAND.phoneHref} className="marzana-footer-link">
                  {BRAND.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="lg:col-span-2">
            <h6 className="type-eyebrow text-[var(--ink)]">EXPLORE</h6>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-active={pathname === item.href ? "true" : "false"}
                    className="marzana-footer-link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Guest Services */}
          <div className="lg:col-span-2">
            <h6 className="type-eyebrow text-[var(--ink)]">GUEST SERVICES</h6>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    data-active={pathname === item.href ? "true" : "false"}
                    className="marzana-footer-link"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="lg:col-span-4">
            <h4 className="type-h4 !text-[20px]">A LITTLE {BRAND.name} IN YOUR INBOX.</h4>
            <p className="mt-3 type-mono">
              Receive occasional inspiration, seasonal courtyard notes, and exclusive offers.
            </p>

            {subscribed ? (
              <div className="mt-5 rounded-[16px] border border-[var(--cobalt)]/35 bg-[var(--sky)]/45 px-5 py-3.5 type-mono !text-[var(--ink)]">
                Thank you for subscribing. We look forward to welcoming you to Galle Fort.
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
              >
                <label htmlFor="marzana-newsletter-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="marzana-newsletter-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="field-marzana !bg-[var(--alabaster)] flex-1"
                />
                <MarzanaButton
                  type="submit"
                  label="SUBSCRIBE"
                  variant="submit"
                  className="h-[48px] shrink-0"
                />
              </form>
            )}
          </div>
        </div>

        {/* Full-Width Oversized Dot-Matrix MARZANA Wordmark (Exact Noorvella Signature) */}
        <div
          className="mt-14 md:mt-20 mb-8 select-none overflow-hidden text-center"
          aria-hidden="true"
        >
          <p className="type-dot text-[clamp(48px,12.5vw,176px)] text-[var(--ink)] tracking-[0.06em] leading-none">
            MARZANA
          </p>
        </div>

        {/* Bottom Hairline Legal Bar */}
        <div className="pt-6 border-t border-[var(--line)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] font-mono text-[var(--muted)]">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/legal/privacy-policy" className="marzana-footer-link !text-[12px]">
              Privacy Policy
            </Link>
            <Link href="/legal/terms-and-conditions" className="marzana-footer-link !text-[12px]">
              Terms &amp; Conditions
            </Link>
            <Link href="/legal/cookie-policy" className="marzana-footer-link !text-[12px]">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
