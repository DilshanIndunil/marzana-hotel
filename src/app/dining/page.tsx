import type { Metadata } from "next";
import React from "react";
import { BRAND, DINING_FAQS, DINING_HIGHLIGHTS } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { NumberedList } from "@/components/NumberedList";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "100% halal coastal Sri Lankan and Moorish courtyard dining at MARZANA Galle Fort — morning breakfast, zero-alcohol elixirs, and private family tables.",
};

export default function DiningPage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="100% HALAL DINING"
        title="GOOD FOOD. MEANINGFUL MOMENTS."
        description="Fresh southern coastal catch, fragrant Ceylon spices, and warm flatbread served beneath glowing brass lanterns in our peaceful Galle Fort courtyard."
        image="/images/dining-main.jpg"
        imageAlt="Candlelit halal coastal dining courtyard at MARZANA Galle Fort"
        primaryCta={{ label: "RESERVE A TABLE", href: "/contact" }}
      />

      {/* SEC 02 — PHILOSOPHY */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-6">
              <SectionEyebrow index="02" label="OUR KITCHEN" />
              <h2 className="mt-5 type-h2">
                BRINGING PEOPLE TOGETHER, ONE MEAL AT A TIME.
              </h2>
              <p className="mt-5 type-lead">
                Every dish at {BRAND.name} reflects Galle’s centuries-old maritime spice
                heritage — prepared daily in a 100% halal, alcohol-free kitchen using line-caught
                seafood, organic southern greens, and slow-roasted Ceylon aromatics.
              </p>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-6">
              <NumberedList items={DINING_HIGHLIGHTS} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 & 04 — BREAKFAST & PRIVATE DINING SPLIT */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-y border-[var(--line)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[740px]">
            <SectionEyebrow index="03" label="FROM MORNING TO DUSK" />
            <h2 className="mt-5 type-h2">A TASTE OF SOMETHING SPECIAL.</h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal y={40} className="h-full">
              <article className="h-full bg-[var(--white)] border border-[var(--line)] flex flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--alabaster)]">
                  <img
                    src="/images/dining-breakfast.jpg"
                    alt="Sunlit courtyard morning breakfast at MARZANA"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-7 sm:p-9 space-y-3 flex-1">
                  <SectionEyebrow index="04" label="MORNING RITUAL" />
                  <h3 className="pt-2 type-h3">START YOUR DAY BEAUTIFULLY.</h3>
                  <p className="type-mono">
                    Included with every direct booking: fresh papaya and passion fruit, warm
                    hoppers, artisanal flatbread, spiced coastal omelettes, and single-estate
                    Ceylon tea poured in hammered brass.
                  </p>
                </div>
              </article>
            </Reveal>

            <Reveal y={40} delay={120} className="h-full">
              <article className="h-full bg-[var(--white)] border border-[var(--line)] flex flex-col">
                <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--alabaster)]">
                  <img
                    src="/images/dining-private.jpg"
                    alt="Candlelit private stone courtyard dining alcove"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-7 sm:p-9 space-y-3 flex-1">
                  <SectionEyebrow index="05" label="PRIVATE TABLES" />
                  <h3 className="pt-2 type-h3">YOUR TABLE, YOUR MOMENT.</h3>
                  <p className="type-mono">
                    Gather beneath a quiet candlelit coral-stone archway for family dinners,
                    celebration feasts, or unhurried in-suite service tailored around your
                    evening pace.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 06 — DINING FAQS */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="mx-auto max-w-[820px]">
            <Reveal y={40}>
              <SectionEyebrow index="06" label="DINING QUESTIONS" />
              <h2 className="mt-5 type-h2">GOOD TO KNOW BEFORE YOU DINE.</h2>
            </Reveal>
            <Reveal y={30} delay={100} className="mt-10">
              <FaqAccordion items={DINING_FAQS} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="07"
        eyebrowLabel="COURTYARD TABLE"
        title="YOUR TABLE IN GALLE FORT IS WAITING."
        primaryLabel="BOOK YOUR STAY"
        primaryHref="/booking"
        secondaryLabel="RESERVE DINING"
        secondaryHref="/contact"
      />
    </div>
  );
}
