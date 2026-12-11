import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MARZANA Galle Fort collects, protects, and uses guest enquiry and reservation details.",
};

const SECTIONS = [
  {
    num: "01",
    title: "INFORMATION WE COLLECT",
    body: [
      "When you submit a reservation enquiry, request concierge assistance, or write to us through our contact form, we collect the details you voluntarily provide — including your name, email address, telephone number, travel dates, suite preferences, and special hospitality notes.",
      "We do not sell, rent, or trade guest information to third-party marketing networks or external brokers.",
    ],
  },
  {
    num: "02",
    title: "HOW WE USE YOUR DETAILS",
    body: [
      "Your details are used strictly to confirm suite availability, coordinate airport transfers from Bandaranaike International Airport (CMB), honour halal dining and prayer hospitality requests, and communicate with you prior to and during your stay.",
      "Where you initiate a WhatsApp message with our reservations desk, your conversation is governed by your direct correspondence with our Galle Fort team.",
    ],
  },
  {
    num: "03",
    title: "DATA RETENTION & SECURITY",
    body: [
      "Guest reservation records are stored securely and retained only for as long as necessary to provide hospitality services and satisfy Sri Lankan statutory hospitality registration obligations.",
      "Access to guest correspondence is restricted to authorised front-desk, reservations, and concierge personnel.",
    ],
  },
  {
    num: "04",
    title: "THIRD-PARTY SERVICES",
    body: [
      "Our Contact page embeds Google Maps solely to help you navigate to 28 Pedlar Street inside Galle Fort, and optional WhatsApp buttons open direct chats with our reservations desk. We do not sell or share guest data with advertising networks.",
    ],
  },
  {
    num: "05",
    title: "YOUR PRIVACY RIGHTS",
    body: [
      "You have the right to request access to, correction of, or deletion of personal records held from your reservation enquiries at any time.",
    ],
  },
  {
    num: "06",
    title: "CONTACT",
    body: [
      `For any privacy questions or data requests, write directly to ${BRAND.email} or call ${BRAND.phone}. We respond within five working days.`,
    ],
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="bg-[var(--alabaster)] border-b border-[var(--line)] pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-marzana">
          <Reveal immediate y={20}>
            <SectionEyebrow index="01" label="LEGAL — PRIVACY" />
          </Reveal>
          <Reveal immediate y={32} delay={100}>
            <h1 className="mt-6 type-h1">PRIVACY POLICY.</h1>
          </Reveal>
          <Reveal immediate y={24} delay={180}>
            <p className="mt-5 max-w-[580px] type-mono">
              Last updated: December 2026 • {BRAND.name}, {BRAND.address}. We treat every
              guest enquiry with the same quiet discretion that defines our courtyard sanctuary.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana max-w-[920px]">
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {SECTIONS.map((sec) => (
              <Reveal key={sec.num} y={24} className="py-9 sm:py-11">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8">
                  <div className="md:col-span-4">
                    <span className="type-eyebrow text-[var(--cobalt)]">{sec.num}</span>
                    <h2 className="mt-2 type-h4">{sec.title}</h2>
                  </div>
                  <div className="md:col-span-8 space-y-4">
                    {sec.body.map((para, i) => (
                      <p key={i} className="type-mono">
                        {para}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <MarzanaButton label="CONTACT OUR TEAM" href="/contact" variant="dark" />
            <MarzanaButton label="RETURN HOME" href="/" variant="outline-dark" />
          </div>
        </div>
      </section>
    </>
  );
}
