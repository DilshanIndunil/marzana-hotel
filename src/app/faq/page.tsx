import type { Metadata } from "next";
import React from "react";
import { MAIN_FAQS } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MarzanaButton } from "@/components/MarzanaButton";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about halal dining, prayer facilities, family suites, Colombo airport transfers, and check-in hours at MARZANA Galle Fort.",
};

export default function FaqPage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="HELP & GUIDANCE"
        title="FREQUENTLY ASKED QUESTIONS."
        description="Everything you may wish to know before arriving at our Pedlar Street courtyard sanctuary — from halal dining and prayer spaces to family residences and transfers."
        image="/images/hero-about.jpg"
        imageAlt="Quiet coral-stone colonnade inside MARZANA Galle Fort"
        primaryCta={{ label: "CONTACT OUR TEAM", href: "/contact" }}
      />

      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana max-w-[960px]">
          <Reveal y={40} className="mb-12">
            <SectionEyebrow index="02" label="STAY INFORMATION" />
            <h2 className="mt-5 type-h2">THOUGHTFUL ANSWERS FOR AN EASY JOURNEY.</h2>
          </Reveal>

          <Reveal y={32}>
            <FaqAccordion items={MAIN_FAQS} />
          </Reveal>

          <Reveal y={32} className="mt-14 bg-[var(--alabaster)] border border-[var(--line)] p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="type-eyebrow text-[var(--cobalt)]">STILL HAVE A QUESTION?</p>
              <h3 className="mt-2 type-h3">OUR CONCIERGE IS HAPPY TO HELP.</h3>
            </div>
            <MarzanaButton label="WRITE TO OUR TEAM" href="/contact" variant="dark" />
          </Reveal>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="03"
        eyebrowLabel="READY TO STAY"
        title="WE LOOK FORWARD TO WELCOMING YOU TO GALLE FORT."
      />
    </div>
  );
}
