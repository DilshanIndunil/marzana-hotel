import type { Metadata } from "next";
import React from "react";
import { WELLNESS_CARDS } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { NumberedList } from "@/components/NumberedList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Wellness & Prayer",
  description:
    "Private travertine herbal bathhouse, dedicated prayer and reflection sanctuary with wudu facilities, and quiet courtyards at MARZANA Galle Fort.",
};

const PRAYER_DETAILS = [
  {
    num: "01",
    title: "DEDICATED SANCTUARY PRAYER HALL",
    text: "A tranquil, softly lit whitewashed hall open 24 hours for individual or family congregational prayer.",
  },
  {
    num: "02",
    title: "WOVEN PRAYER MATS & QIBLA MARKERS",
    text: "Clean woven prayer rugs, subtle Qibla orientation markers, and local Galle prayer times placed in every room.",
  },
  {
    num: "03",
    title: "PRIVATE ABLUTION (WUDU) FACILITIES",
    text: "Thoughtfully designed stone wudu stations adjacent to the prayer sanctuary for effortless convenience.",
  },
  {
    num: "04",
    title: "HISTORIC MEERAN MOSQUE STEPS AWAY",
    text: "Walk four minutes along historic Rampart Street to Galle Fort’s iconic whitewashed seafront mosque for Jummah.",
  },
] as const;

export default function WellnessPage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="WELLNESS & PRAYER"
        title="FIND YOUR MOMENT OF CALM."
        description="Spaces dedicated to stillness, daily reflection, and private coastal herbal steam rituals — thoughtfully arranged inside our quiet Galle Fort walls."
        image="/images/wellness-bathhouse.jpg"
        imageAlt="Warm travertine steam bathhouse and herbal soak spa at MARZANA"
        primaryCta={{ label: "ENQUIRE ABOUT BATHHOUSE", href: "/contact" }}
      />

      {/* SEC 02 — 3 WELLNESS PILLARS */}
      <section className="py-20 md:py-28 bg-[var(--charcoal)] text-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[740px]">
            <SectionEyebrow index="02" label="WELLNESS PHILOSOPHY" dark />
            <h2 className="mt-5 type-h2 !text-[var(--white)]">
              SLOW DOWN. RECONNECT. FEEL RENEWED.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WELLNESS_CARDS.map((card, idx) => (
              <Reveal key={card.num} y={40} delay={idx * 90}>
                <div className="group relative aspect-[4/4.2] w-full overflow-hidden bg-[var(--ink)]">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="marzana-image-card-scrim absolute inset-0" aria-hidden="true" />
                  <div
                    className="marzana-image-card-scrim-hover absolute inset-0"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-7 z-10">
                    <span className="type-eyebrow text-[var(--white)]">{card.num}</span>
                    <h3 className="mt-2 type-h3 !text-[var(--white)]">{card.title}</h3>
                    <p className="mt-2.5 type-mono !text-[var(--white-glass)]">
                      {card.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — HERBAL BATHHOUSE */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal y={40} className="lg:col-span-6">
              <div className="aspect-[4/3.2] w-full overflow-hidden bg-[var(--alabaster)]">
                <img
                  src="/images/wellness-bathhouse.jpg"
                  alt="Private travertine marble herbal steam room at MARZANA"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-6 space-y-6">
              <SectionEyebrow index="03" label="PRIVATE BATHHOUSE" />
              <h2 className="type-h2">AN ANCIENT RITUAL. A RENEWED FEELING.</h2>
              <p className="type-lead">
                Reserved exclusively for one guest, couple, or family at a time, our
                travertine steam bathhouse blends Sri Lankan herbal infusions, warm stone
                benches, and hammered brass basins for complete privacy and renewal.
              </p>
              <div className="pt-2">
                <MarzanaButton
                  label="ENQUIRE ABOUT BATHHOUSE"
                  href="/contact"
                  variant="dark"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — PRAYER FACILITIES */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-y border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal y={40} className="lg:col-span-6 space-y-7">
              <SectionEyebrow index="04" label="PRAYER & REFLECTION" />
              <h2 className="type-h2">SPACE FOR REFLECTION AND PRAYER.</h2>
              <p className="type-lead">
                Thoughtfully integrated into the quietest wing of our courtyard so daily
                prayer feels serene, unhurried, and completely natural while travelling.
              </p>
              <NumberedList items={PRAYER_DETAILS} />
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-6">
              <div className="aspect-[4/4.2] w-full overflow-hidden bg-[var(--white)]">
                <img
                  src="/images/wellness-prayer.jpg"
                  alt="Minimalist whitewashed limestone prayer and reflection sanctuary at MARZANA"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 05 — MAKE TIME FOR YOURSELF (Exact Noorvella /wellness Quiet Band) */}
      <section className="py-24 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={30} className="mx-auto max-w-[780px] text-center space-y-6">
            <SectionEyebrow index="05" label="PERSONAL WELLBEING" centered />
            <h2 className="type-h2">MAKE TIME FOR YOURSELF.</h2>
            <p className="mx-auto max-w-[580px] type-lead">
              Every herbal bathhouse session is reserved exclusively for you or your family,
              prepared with warm southern botanicals and unhurried quietude.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <MarzanaButton label="BOOK A PRIVATE SESSION" href="/contact" variant="dark" />
              <MarzanaButton label="EXPLORE SUITES" href="/stay" variant="outline-dark" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="06"
        eyebrowLabel="QUIET SANCTUARY"
        title="A CALMER WAY TO STAY IN GALLE FORT."
      />
    </div>
  );
}
