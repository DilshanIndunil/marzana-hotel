import type { Metadata } from "next";
import { BRAND } from "@/data/brand";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "How MARZANA Galle Fort uses minimal essential cookies and respects guest browser privacy.",
};

const COOKIE_SECTIONS = [
  {
    num: "01",
    title: "MINIMAL BY DESIGN",
    body: [
      "The MARZANA website is built with privacy-first restraint. We do not deploy invasive cross-site advertising trackers, behavioural retargeting pixels, or third-party data broker scripts.",
    ],
  },
  {
    num: "02",
    title: "ESSENTIAL TECHNICAL STORAGE",
    body: [
      "Strictly necessary browser state may be used solely to preserve page navigation performance, accessibility preferences, and active form inputs while you complete a booking or concierge enquiry.",
    ],
  },
  {
    num: "03",
    title: "THIRD-PARTY EMBEDS",
    body: [
      "Our Contact page includes an embedded interactive Google Maps view to help guests locate 28 Pedlar Street inside Galle Fort. Interacting with the map is subject to Google's standard map service and privacy notices.",
    ],
  },
  {
    num: "04",
    title: "MANAGING YOUR PREFERENCES",
    body: [
      `You may clear or disable cookies at any time through your browser settings without losing access to suite information or direct reservation forms. Questions may be sent to ${BRAND.email}.`,
    ],
  },
] as const;

export default function CookiePolicyPage() {
  return (
    <>
      <section className="bg-[var(--alabaster)] border-b border-[var(--line)] pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="container-marzana">
          <Reveal immediate y={20}>
            <SectionEyebrow index="01" label="LEGAL — COOKIES" />
          </Reveal>
          <Reveal immediate y={32} delay={100}>
            <h1 className="mt-6 type-h1">COOKIE POLICY.</h1>
          </Reveal>
          <Reveal immediate y={24} delay={180}>
            <p className="mt-5 max-w-[580px] type-mono">
              Last updated: December 2026 • Straightforward disclosure of how this website
              operates in your browser.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana max-w-[920px]">
          <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {COOKIE_SECTIONS.map((sec) => (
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
            <MarzanaButton label="RETURN HOME" href="/" variant="dark" />
            <MarzanaButton label="CONTACT US" href="/contact" variant="outline-dark" />
          </div>
        </div>
      </section>
    </>
  );
}
