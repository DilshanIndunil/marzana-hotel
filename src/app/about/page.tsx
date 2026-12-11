import type { Metadata } from "next";
import React from "react";
import { ABOUT_VALUES, STATS_KPIS } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About MARZANA",
  description:
    "Our story, architectural restoration, and values-led boutique hospitality philosophy inside UNESCO-listed Galle Fort, Sri Lanka.",
};

export default function AboutPage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="OUR STORY"
        title="A HERITAGE HOUSE RESTORED FOR QUIET BELONGING."
        description="Conceived as an intimate courtyard sanctuary inside historic Galle Fort, MARZANA brings together restored coral-stone architecture and heartfelt values-led hospitality."
        image="/images/hero-about.jpg"
        imageAlt="Colonnaded coral-stone courtyard walkway with terracotta urns at MARZANA"
        primaryCta={{ label: "EXPLORE SUITES", href: "/stay" }}
        secondaryCta={{ label: "CONTACT OUR TEAM", href: "/contact" }}
      />

      {/* SEC 02 — HERITAGE STORY */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal y={40} className="lg:col-span-6 space-y-6">
              <SectionEyebrow index="02" label="ARCHITECTURE & ROOTS" />
              <h2 className="type-h2">BUILT FROM CORAL STONE, TEAK, AND COASTAL LIGHT.</h2>
              <p className="type-lead">
                Set behind a carved dark-teak doorway on Pedlar Street, MARZANA occupies a
                19th-century merchant courtyard house carefully restored by local Galle
                stonemasons, lime-plaster craftsmen, and woodworkers.
              </p>
              <p className="type-mono">
                Rather than imposing a generic hotel formula, we kept the original breathable
                lime plaster, high-pitched terracotta eaves, and shaded veranda arches that
                naturally cool the sanctuary in the Indian Ocean breeze — pairing them with
                100% halal dining, calm prayer facilities, and modern quiet luxury.
              </p>
              <div className="pt-2">
                <MarzanaButton label="DISCOVER THE EXPERIENCE" href="/experience" variant="dark" />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-6">
              <div className="aspect-[4/4.2] w-full overflow-hidden bg-[var(--alabaster)]">
                <img
                  src="/images/intro-courtyard.jpg"
                  alt="Restored whitewashed arches and sunlit limestone walkway at MARZANA"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 — FOUR CORE VALUES */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-y border-[var(--line)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[720px]">
            <SectionEyebrow index="03" label="GUIDING VALUES" />
            <h2 className="mt-5 type-h2">FOUR PRINCIPLES BEHIND EVERY STAY.</h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_VALUES.map((val, idx) => (
              <Reveal key={val.num} y={40} delay={idx * 80} className="h-full">
                <div className="marzana-feature-card h-full bg-[var(--white)] border border-[var(--line)] p-7 flex flex-col justify-between gap-6">
                  <span className="type-eyebrow text-[var(--cobalt)]">{val.num}</span>
                  <div>
                    <h3 className="type-h4">{val.title}</h3>
                    <p className="mt-3 type-mono">{val.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 04 — CENTERED PHILOSOPHY MANIFESTO (Exact Noorvella /about Band) */}
      <section className="py-24 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={30} className="mx-auto max-w-[800px] text-center space-y-6">
            <SectionEyebrow index="04" label="OUR PROMISE" centered />
            <h2 className="type-h2">YOUR COMFORT IS ALWAYS AT THE HEART OF WHAT WE DO.</h2>
            <p className="mx-auto max-w-[580px] type-lead">
              From discreet family check-in and 100% halal dining to silent sunlit prayer
              spaces, every choice inside our walls honours the way you wish to travel.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SEC 05 — BY THE NUMBERS (CHARCOAL DOT-MATRIX STRIP) */}
      <section className="py-20 md:py-24 bg-[var(--charcoal)] text-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={32}>
            <SectionEyebrow index="05" label="AT A GLANCE" dark />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/15 pt-10">
            {STATS_KPIS.map((kpi, idx) => (
              <Reveal key={kpi.label} y={32} delay={idx * 80}>
                <p className="type-dot text-[44px] sm:text-[56px] leading-none text-[var(--white)]">
                  {kpi.value}
                </p>
                <p className="mt-3 type-eyebrow text-[var(--white-glass)]">{kpi.label}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="06"
        eyebrowLabel="WELCOME TO MARZANA"
        title="WE WOULD LOVE TO WELCOME YOU."
      />
    </div>
  );
}
