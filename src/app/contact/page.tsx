import type { Metadata } from "next";
import React from "react";
import { BRAND, buildMarzanaWhatsApp } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ContactForm } from "@/components/ContactForm";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact & Location",
  description:
    "Reach the MARZANA Galle Fort concierge team on Pedlar Street, arrange airport transfers, or ask about suites, dining, and private bathhouse bookings.",
};

const CONTACT_DETAILS = [
  {
    num: "01",
    label: "ADDRESS",
    value: BRAND.address,
    href: BRAND.mapsUrl,
    external: true,
  },
  {
    num: "02",
    label: "TELEPHONE",
    value: BRAND.phone,
    href: BRAND.phoneHref,
    external: false,
  },
  {
    num: "03",
    label: "EMAIL",
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
    external: false,
  },
  {
    num: "04",
    label: "FRONT DESK & CONCIERGE",
    value: BRAND.hours,
    href: undefined,
    external: false,
  },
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
        title="WE ARE ALWAYS HERE TO WELCOME YOU."
        description="Whether you are planning a family suite stay, private halal dinner, bathhouse ritual, or Colombo airport transfer, our Galle Fort team is ready to assist."
        image="/images/explore-heritage.jpg"
        imageAlt="Cobbled Pedlar Street colonial verandas inside Galle Fort, Sri Lanka"
      />

      {/* SEC 02 — CONTACT INFO + FORM */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-5 space-y-8">
              <div>
                <SectionEyebrow index="02" label="REACH OUR DESK" />
                <h2 className="mt-4 type-h2">DIRECT LINES TO GALLE FORT.</h2>
              </div>

              <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
                {CONTACT_DETAILS.map((item) => (
                  <div key={item.num} className="py-5">
                    <span className="type-eyebrow text-[var(--cobalt)]">
                      {item.num} — {item.label}
                    </span>
                    <div className="mt-2">
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className="type-mono !text-[var(--ink)] hover:!text-[var(--cobalt)] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="type-mono !text-[var(--ink)]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <MarzanaButton
                  label="MESSAGE ON WHATSAPP"
                  href={whatsappHref}
                  external
                  variant="dark"
                />
                <MarzanaButton
                  label="GET DIRECTIONS"
                  href={BRAND.mapsUrl}
                  external
                  variant="outline-dark"
                />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-7">
              <SectionEyebrow index="03" label="WRITE TO US" />
              <h2 className="mt-4 mb-8 type-h3">SEND AN ENQUIRY.</h2>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — GALLE FORT LOCATION MAP */}
      <section className="py-20 md:py-24 bg-[var(--alabaster)] border-t border-[var(--line)]">
        <div className="container-marzana">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <Reveal y={32}>
              <SectionEyebrow index="04" label="LOCATION" />
              <h2 className="mt-4 type-h2">28 PEDLAR STREET, GALLE FORT.</h2>
            </Reveal>
            <Reveal y={32} delay={100}>
              <MarzanaButton
                label="OPEN IN GOOGLE MAPS"
                href={BRAND.mapsUrl}
                external
                variant="outline-dark"
              />
            </Reveal>
          </div>

          <Reveal y={32}>
            <div className="w-full h-[420px] sm:h-[480px] border border-[var(--line)] bg-[var(--white)] overflow-hidden">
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
