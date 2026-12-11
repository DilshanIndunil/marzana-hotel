import type { Metadata } from "next";
import React from "react";
import { BRAND, buildMarzanaWhatsApp } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { NumberedList } from "@/components/NumberedList";
import { ContactForm } from "@/components/ContactForm";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Reach the MARZANA Galle Fort concierge team on Pedlar Street, arrange airport transfers, or ask about suites, dining, and private bathhouse bookings.",
};

const CONTACT_CARDS = [
  {
    num: "01",
    label: "GENERAL ENQUIRIES",
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
    external: false,
  },
  {
    num: "02",
    label: "RESERVATIONS",
    value: BRAND.reservationsEmail,
    href: `mailto:${BRAND.reservationsEmail}`,
    external: false,
  },
  {
    num: "03",
    label: "TELEPHONE",
    value: BRAND.phone,
    href: BRAND.phoneHref,
    external: false,
  },
  {
    num: "04",
    label: "ADDRESS",
    value: BRAND.address,
    href: BRAND.mapsUrl,
    external: true,
  },
] as const;

const RESPONSE_PROMISES = [
  { num: "01", title: "REPLIES WITHIN ONE WORKING DAY" },
  { num: "02", title: "RESERVATIONS TEAM AVAILABLE DAILY" },
  { num: "03", title: "ENGLISH, SINHALA & ARABIC SPOKEN" },
] as const;

export default function ContactPage() {
  const whatsappHref = buildMarzanaWhatsApp(
    `Hello ${BRAND.name} Concierge, I have a question regarding an upcoming stay in Galle Fort.`
  );

  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="CONTACT US"
        title="WE ARE HERE TO MAKE YOUR STAY SPECIAL."
        description="Whether you are planning a family suite stay, private halal dinner, bathhouse ritual, or Colombo airport transfer, our Galle Fort team is ready to assist."
        image="/images/explore-heritage.jpg"
        imageAlt="Cobbled Pedlar Street colonial verandas inside Galle Fort, Sri Lanka"
      />

      {/* SEC 01B — 4-COLUMN HORIZONTAL CONTACT INFO CARDS (Exact Noorvella /contact Row) */}
      <section className="py-14 md:py-16 bg-[var(--alabaster)] border-b border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_CARDS.map((card, idx) => (
              <Reveal key={card.num} y={24} delay={idx * 60} className="h-full">
                <div className="marzana-feature-card h-full bg-[var(--white)] p-6 flex flex-col justify-between gap-6">
                  <span className="type-eyebrow text-[var(--cobalt)]">
                    {card.num} — {card.label}
                  </span>
                  <a
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noopener noreferrer" : undefined}
                    className="type-mono !text-[var(--ink)] hover:!text-[var(--cobalt)] transition-colors break-words"
                  >
                    {card.value}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 02 — CONTACT FORM + 3 NUMBERED SERVICE PROMISES */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-5 space-y-7">
              <SectionEyebrow index="02" label="CONTACT FORM" />
              <h2 className="type-h2">SEND US A MESSAGE.</h2>
              <p className="type-lead">
                Share your dates, questions, or special requests — our Galle Fort hosting team
                responds personally to every note.
              </p>

              <NumberedList items={RESPONSE_PROMISES} />

              <div className="pt-2">
                <MarzanaButton
                  label="MESSAGE ON WHATSAPP"
                  href={whatsappHref}
                  external
                  variant="outline-dark"
                />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-7">
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 — FIND YOUR WAY TO MARZANA (Editorial Address + Interactive Google Map) */}
      <section className="py-20 md:py-24 bg-[var(--alabaster)] border-t border-[var(--line)]">
        <div className="container-marzana">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal y={32} className="space-y-3">
              <SectionEyebrow index="03" label="LOCATION" />
              <h2 className="type-h2">FIND YOUR WAY TO {BRAND.name}.</h2>
              <p className="type-row-title text-[var(--muted)]">{BRAND.address}</p>
            </Reveal>
            <Reveal y={32} delay={100}>
              <MarzanaButton
                label="GET DIRECTIONS"
                href={BRAND.mapsUrl}
                external
                variant="outline-dark"
              />
            </Reveal>
          </div>

          <Reveal y={32}>
            <div className="w-full h-[400px] sm:h-[440px] border border-[var(--line)] bg-[var(--white)] overflow-hidden">
              <iframe
                title="MARZANA Galle Fort Location Map"
                src="https://www.google.com/maps?q=Pedlar+Street+Galle+Fort+Sri+Lanka&z=16&output=embed"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
