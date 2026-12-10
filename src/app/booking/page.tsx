import type { Metadata } from "next";
import React from "react";
import { BRAND, buildMarzanaWhatsApp } from "@/data/brand";
import { MARZANA_ROOMS } from "@/data/rooms";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { BookingForm } from "@/components/BookingForm";
import { NumberedList } from "@/components/NumberedList";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description:
    "Reserve your courtyard room or family suite directly at MARZANA Galle Fort with complimentary 100% halal breakfast and flexible dates.",
};

const BEFORE_YOU_BOOK = [
  {
    num: "01",
    title: "COMPLIMENTARY HALAL COURTYARD BREAKFAST",
    text: "Served daily beneath our shaded colonnade or in the privacy of your suite.",
  },
  {
    num: "02",
    title: "FLEXIBLE DIRECT BOOKING",
    text: "Modify travel dates without penalty up to 7 days prior to arrival.",
  },
  {
    num: "03",
    title: "CHECK-IN 3:00 PM • CHECK-OUT 11:00 AM",
    text: "Early courtyard welcome tea and flexible check-out whenever availability permits.",
  },
  {
    num: "04",
    title: "COLOMBO AIRPORT (CMB) TRANSFERS",
    text: "Private air-conditioned highway transfers directly to our Pedlar Street gate.",
  },
] as const;

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const params = await searchParams;
  const matchedRoom = MARZANA_ROOMS.find(
    (r) =>
      r.slug === params.room ||
      r.name.toLowerCase() === (params.room ?? "").toLowerCase()
  );

  const directWhatsApp = buildMarzanaWhatsApp(
    `Hello ${BRAND.name} Reservations, I would like assistance planning a stay in Galle Fort.`
  );

  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="DIRECT RESERVATIONS"
        title="RESERVE YOUR COURTYARD STAY."
        description="Complete your stay request below and our Galle Fort reservations host will confirm suite availability, breakfast preferences, and airport transfer options within one working day."
        image="/images/hero-stay.jpg"
        imageAlt="Serene coral-stone suite veranda at MARZANA Galle Fort"
      />

      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-7">
              <SectionEyebrow index="02" label="RESERVATION ENQUIRY" />
              <h2 className="mt-4 mb-8 type-h3">COMPLETE YOUR STAY DETAILS.</h2>
              <BookingForm defaultRoom={matchedRoom?.name} />
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-5 space-y-10">
              <div>
                <SectionEyebrow index="03" label="BEFORE YOU BOOK" />
                <h2 className="mt-4 mb-6 type-h3">DIRECT BOOKING BENEFITS.</h2>
                <NumberedList items={BEFORE_YOU_BOOK} />
              </div>

              <div className="bg-[var(--charcoal)] text-[var(--white)] p-7 sm:p-9 space-y-5">
                <SectionEyebrow index="04" label="RESERVATIONS DESK" dark />
                <h3 className="type-h3 !text-[var(--white)]">PREFER TO SPEAK DIRECTLY?</h3>
                <p className="type-mono !text-[var(--white-glass)]">
                  Our Galle Fort hosting team responds promptly on WhatsApp, telephone, and
                  email for multi-suite family itineraries or special arrangements.
                </p>
                <div className="space-y-1.5 pt-1 text-[12px] font-mono text-[var(--white)]">
                  <p>
                    TEL:{" "}
                    <a href={BRAND.phoneHref} className="hover:text-[var(--sky)] transition-colors">
                      {BRAND.phone}
                    </a>
                  </p>
                  <p>
                    EMAIL:{" "}
                    <a
                      href={`mailto:${BRAND.reservationsEmail}`}
                      className="hover:text-[var(--sky)] transition-colors"
                    >
                      {BRAND.reservationsEmail}
                    </a>
                  </p>
                  <p className="text-[var(--white-glass)]">{BRAND.hours}</p>
                </div>
                <div className="pt-2">
                  <MarzanaButton
                    label="CHAT ON WHATSAPP"
                    href={directWhatsApp}
                    external
                    variant="light"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
