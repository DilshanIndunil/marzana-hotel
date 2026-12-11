import type { Metadata } from "next";
import React from "react";
import { EXPERIENCE_PILLARS, GALLERY_TILES, GUEST_SERVICES } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { NumberedList } from "@/components/NumberedList";
import { MarzanaButton } from "@/components/MarzanaButton";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "The Experience",
  description:
    "Discover thoughtful welcome rituals, multi-generational family hospitality, private cultural walks, and 24/7 personal concierge at MARZANA Galle Fort.",
};

export default function ExperiencePage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="THE MARZANA EXPERIENCE"
        title="MORE THAN A DESTINATION. A FEELING."
        description="From chilled king-coconut arrival greetings to private Galle Fort storytelling walks and 24/7 WhatsApp concierge care — every moment unfolds with calm sincerity."
        image="/images/intro-courtyard.jpg"
        imageAlt="Sunlit whitewashed coral-stone colonnade at MARZANA Galle Fort"
        primaryCta={{ label: "BOOK YOUR STAY", href: "/booking" }}
        secondaryCta={{ label: "CONTACT CONCIERGE", href: "/contact" }}
      />

      {/* SEC 02 — FOUR EXPERIENCE PILLARS (2x2 Editorial Grid) */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal y={40} className="lg:col-span-7">
              <SectionEyebrow index="02" label="FOUR PILLARS OF HOSTING" />
              <h2 className="mt-5 type-h2">DESIGNED AROUND THE WAY YOU TRAVEL.</h2>
            </Reveal>
            <Reveal y={40} delay={120} className="lg:col-span-5">
              <p className="type-mono">
                We host a deliberately small number of suites inside Galle Fort so every
                guest — whether travelling as a couple, solo seeker, or three-generation
                family — receives unhurried personal care.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-7">
            {EXPERIENCE_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.num} y={40} delay={(idx % 2) * 100} className="h-full">
                <article className="marzana-feature-card h-full bg-[var(--alabaster)] border border-[var(--line)] flex flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--charcoal)]">
                    <img
                      src={pillar.image}
                      alt={pillar.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex flex-col flex-1 justify-between">
                    <div>
                      <span className="type-eyebrow text-[var(--cobalt)]">{pillar.num}</span>
                      <h3 className="mt-3 type-h3">{pillar.title}</h3>
                      <p className="mt-3 type-mono">{pillar.description}</p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — INCLUDED SERVICES & CONCIERGE */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-y border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-5 space-y-6">
              <SectionEyebrow index="03" label="GUEST SERVICES" />
              <h2 className="type-h2">HERE WHEN YOU NEED US.</h2>
              <p className="type-lead">
                Our Galle Fort concierge coordinates Colombo airport transfers, private
                coastal dining, bathhouse reservations, and bespoke family outings before
                you even pack.
              </p>
              <div className="pt-2">
                <MarzanaButton label="PLAN WITH CONCIERGE" href="/contact" variant="dark" />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-7">
              <NumberedList items={GUEST_SERVICES} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — BEAUTY IN EVERY LITTLE DETAIL (Exact Noorvella /experience Square Gallery) */}
      <section id="gallery" className="scroll-mt-20 py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40} className="mx-auto max-w-[760px] text-center">
            <SectionEyebrow index="04" label="A GLIMPSE OF MARZANA" centered />
            <h2 className="mt-5 type-h2">BEAUTY IN EVERY LITTLE DETAIL.</h2>
            <p className="mt-4 mx-auto max-w-[540px] type-lead">
              Sunlit coral-stone arches, woven organic linens, candlelit alcoves, and warm
              Indian Ocean breezes across our sanctuary.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_TILES.map((tile, idx) => (
              <Reveal key={tile.label} y={40} delay={(idx % 3) * 80}>
                <div className="group relative aspect-square w-full overflow-hidden bg-[var(--alabaster)]">
                  <img
                    src={tile.image}
                    alt={tile.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="marzana-gallery-tag absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 type-eyebrow">
                    <span
                      className="marzana-gallery-tag-dot h-1.5 w-1.5 rounded-full shrink-0"
                      aria-hidden="true"
                    />
                    <span>{tile.label}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="05"
        eyebrowLabel="PERSONAL HOSPITALITY"
        title="MAKE EVERY MOMENT MEANINGFUL."
      />
    </div>
  );
}
