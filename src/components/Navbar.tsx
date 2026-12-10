"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ALL, NAV_LEFT, NAV_RIGHT } from "@/data/brand";
import { MarzanaWordmark } from "./BrandMark";
import { MarzanaButton } from "./MarzanaButton";

export function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const prevPathRef = useRef(pathname);

  // Instant SPA route top reset (preserving F5 reload scroll restoration)
  useLayoutEffect(() => {
    const changed = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;
    setDrawerOpen(false);
    if (changed && typeof window !== "undefined" && !window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/stay") return pathname === "/stay" || pathname.startsWith("/stay/");
    return pathname === href;
  };

  return (
    <>
      <header className="marzana-nav flex items-center">
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between gap-4">
          {/* Desktop Left 4 Links */}
          <nav
            aria-label="Primary navigation left"
            className="hidden lg:flex items-center gap-7 flex-1"
          >
            {NAV_LEFT.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={active ? "true" : "false"}
                  aria-current={active ? "page" : undefined}
                  className="marzana-nav-link"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Brand Emblem + Wordmark (Centered Desktop, Left Mobile) */}
          <Link href="/" aria-label="MARZANA home" className="shrink-0">
            <MarzanaWordmark />
          </Link>

          {/* Desktop Right 3 Links + Primary Dot Pill CTA */}
          <div className="hidden lg:flex items-center justify-end gap-7 flex-1">
            <nav aria-label="Primary navigation right" className="flex items-center gap-7">
              {NAV_RIGHT.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    data-active={active ? "true" : "false"}
                    aria-current={active ? "page" : undefined}
                    className="marzana-nav-link"
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <MarzanaButton label="BOOK YOUR STAY" href="/booking" variant="dark" />
          </div>

          {/* Mobile 2-Bar Minimal Toggle */}
          <button
            type="button"
            onClick={() => setDrawerOpen((o) => !o)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex h-[42px] w-[42px] flex-col items-center justify-center gap-[6px] text-[var(--ink)] cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-[22px] bg-[var(--ink)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerOpen ? "translate-y-[3.75px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-[22px] bg-[var(--ink)] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                drawerOpen ? "-translate-y-[3.75px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </header>

      {/* Clickable Dimmed/Blurred Mobile Backdrop Scrim */}
      <div
        aria-hidden="true"
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 top-[64px] z-[38] bg-[#111111]/25 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          drawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Mobile Full-Width Dropdown Drawer */}
      <div
        data-open={drawerOpen ? "true" : "false"}
        aria-hidden={!drawerOpen}
        className="marzana-drawer lg:hidden"
      >
        <div className="marzana-drawer-inner">
          <div className="px-5 pt-2 pb-6">
            {NAV_ALL.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={drawerOpen ? 0 : -1}
                  onClick={() => setDrawerOpen(false)}
                  className={`flex min-h-[48px] items-center justify-between border-b border-[var(--line)] py-3 text-[20px] font-normal uppercase tracking-[-0.02em] transition-colors duration-200 ${
                    active ? "text-[var(--cobalt)]" : "text-[var(--ink)]"
                  }`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--cobalt)]" />
                  )}
                </Link>
              );
            })}
            <div className="pt-5">
              <MarzanaButton
                label="BOOK YOUR STAY"
                href="/booking"
                variant="dark"
                className="w-full"
                tabIndex={drawerOpen ? 0 : -1}
                onClick={() => setDrawerOpen(false)}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
