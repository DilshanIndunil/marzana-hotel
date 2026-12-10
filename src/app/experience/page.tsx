import type { Metadata } from "next";
import React from "react";
import { EXPERIENCE_PILLARS, GUEST_SERVICES, TESTIMONIALS } from "@/data/brand";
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
        title="HOSPITALITY DESIGNED AROUND YOUR RHYTHM."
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
              <h2 className="mt-5 type-h2">
                QUIET DETAILS THAT MAKE EVERY STAY FEEL EFFORTLESS.
              </h2>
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
              <h2 className="type-h2">PERSONAL CARE FROM TOUCHDOWN TO DEPARTURE.</h2>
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

      {/* SEC 04 — GUEST REFLECTIONS */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[700px]">
            <SectionEyebrow index="04" label="GUEST STORIES" />
            <h2 className="mt-5 type-h2">WORDS FROM THOSE WHO HAVE STAYED.</h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <Reveal key={t.author} y={40} delay={idx * 90} className="h-full">
                <div className="marzana-feature-card h-full bg-[var(--alabaster)] border border-[var(--line)] p-7 sm:p-8 flex flex-col justify-between gap-8">
                  <p className="type-mono !text-[var(--ink)]">{t.quote}</p>
                  <div className="border-t border-[var(--line)] pt-4 flex items-center justify-between gap-4">
                    <span className="type-eyebrow text-[var(--ink)]">{t.author}</span>
                    <span className="type-eyebrow text-[var(--cobalt)]">{t.meta}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="05"
        eyebrowLabel="PERSONAL HOSPITALITY"
        title="BEGIN YOUR GALLE FORT CHAPTER."
      />
    </div>
  );
}
