import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Reservation terms, check-in hours, house principles, and cancellation policies at MARZANA Galle Fort.",
};

const TERMS = [
  {
    num: "01",
    title: "RESERVATIONS & CONFIRMATION",
    body: [
      "Direct stay enquiries submitted through this website are reviewed by our Galle Fort reservations host. A reservation is confirmed once you receive a written confirmation summary detailing your suite, stay dates, and total nightly rate.",
      "Nightly rates are quoted in USD inclusive of daily 100% halal courtyard breakfast, high-speed fibre Wi-Fi, and access to the sanctuary prayer hall.",
    ],
  },
  {
    num: "02",
    title: "CHECK-IN & CHECK-OUT",
    body: [
      `Standard check-in commences at ${BRAND.checkIn} and check-out is by ${BRAND.checkOut}. Early arrival hospitality in our shaded courtyard and late check-out requests are gladly arranged subject to suite availability.`,
      "Valid passport or Sri Lankan national identification is required upon check-in in accordance with local hospitality regulations.",
    ],
  },
  {
    num: "03",
    title: "MODIFICATIONS & CANCELLATIONS",
    body: [
      "Direct reservations may be modified or cancelled without penalty up to 7 days prior to the scheduled arrival date. Changes within 7 days of arrival or early departures may incur one night's suite tariff.",
      "Peak coastal season dates (December 20 – January 10) carry a 14-day modification window communicated clearly at confirmation.",
    ],
  },
  {
    num: "04",
    title: "PRICING & INCLUSIONS",
    body: [
      "All published nightly suite rates are quoted in USD inclusive of daily 100% halal courtyard breakfast, high-speed fibre Wi-Fi, and sanctuary prayer hall access. Local statutory hospitality levies are transparently itemized at confirmation.",
    ],
  },
  {
    num: "05",
    title: "GUEST RESPONSIBILITIES & HOUSE PRINCIPLES",
    body: [
      "MARZANA is a tranquil, family-oriented, alcohol-free and 100% halal hospitality sanctuary inside UNESCO-listed Galle Fort. Guests are kindly asked to preserve quiet courtyard hours after 10:00 PM and refrain from bringing alcohol onto the property.",
    ],
  },
  {
    num: "06",
    title: "INTELLECTUAL PROPERTY",
    body: [
      "All architectural photography, brand emblems, editorial copy, and design compositions published on this website remain the intellectual property of MARZANA Galle Fort and may not be reproduced commercially without written permission.",
    ],
  },
  {
    num: "07",
    title: "CONTACT",
    body: [
      `Questions regarding reservation terms or special group arrangements may be addressed to ${BRAND.reservationsEmail} or ${BRAND.phone}.`,
    ],
  },
] as const;

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="bg-[var(--alabaster)] border-b border-[var(--line)] pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-marzana">
          <Reveal immediate y={20}>
            <SectionEyebrow index="01" label="LEGAL — TERMS" />
          </Reveal>
          <Reveal immediate y={32} delay={100}>
            <h1 className="mt-6 type-h1">TERMS &amp; CONDITIONS.</h1>
          </Reveal>
          <Reveal immediate y={24} delay={180}>
            <p className="mt-5 max-w-[580px] type-mono">
              Last updated: December 2026 • Clear, transparent stay guidelines for guests
              reserving suites, private dining, and herbal bathhouse sessions at {BRAND.name}.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana max-w-[920px]">
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {TERMS.map((sec) => (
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
            <MarzanaButton label="BOOK YOUR STAY" href="/booking" variant="dark" />
            <MarzanaButton label="PRIVACY POLICY" href="/legal/privacy-policy" variant="outline-dark" />
          </div>
        </div>
      </section>
    </>
  );
}
