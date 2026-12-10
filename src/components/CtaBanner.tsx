import React from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { MarzanaButton } from "./MarzanaButton";
import { Reveal } from "./MotionPrimitives";

export function CtaBanner({
  eyebrowIndex = "14",
  eyebrowLabel = "YOUR NEXT CHAPTER STARTS HERE",
  title = "YOUR PLACE IN GALLE FORT IS WAITING.",
  subtitle = "Reserve your courtyard suite directly with our reservations team for complimentary halal breakfast, private hosting, and flexible stays.",
  primaryLabel = "BOOK YOUR STAY",
  primaryHref = "/booking",
  secondaryLabel = "CONTACT OUR TEAM",
  secondaryHref = "/contact",
}: {
  eyebrowIndex?: string;
  eyebrowLabel?: string;
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="relative w-full overflow-hidden bg-[var(--charcoal)] min-h-[520px] sm:min-h-[580px] flex items-center justify-center text-center">
      {/* Single-Download Desktop + Mobile Portrait Heritage Doorway */}
      <picture className="absolute inset-0 h-full w-full pointer-events-none">
        <source media="(max-width: 767px)" srcSet="/images/cta-doorway-mobile.jpg" />
        <img
          src="/images/cta-doorway.jpg"
          alt="Carved dark teak heritage doorway glowing with lantern light at MARZANA"
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </picture>

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10, 10, 10, 0.56) 0%, rgba(10, 10, 10, 0.72) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-marzana relative z-10 py-24">
        <Reveal y={40} className="mx-auto max-w-[820px]">
          <SectionEyebrow index={eyebrowIndex} label={eyebrowLabel} dark centered />
          <h2 className="mt-6 type-h2 !text-[var(--white)]">{title}</h2>
          <p className="mt-5 mx-auto max-w-[540px] type-mono !text-[var(--white-glass)]">
            {subtitle}
          </p>
          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <MarzanaButton
              label={primaryLabel}
              href={primaryHref}
              variant="light"
              className="w-full sm:w-auto"
            />
            <MarzanaButton
              label={secondaryLabel}
              href={secondaryHref}
              variant="outline-light"
              className="w-full sm:w-auto"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
