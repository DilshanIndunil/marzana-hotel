import React from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import { MarzanaButton } from "./MarzanaButton";
import { Reveal } from "./MotionPrimitives";

export function PageHero({
  eyebrowIndex = "01",
  eyebrowLabel,
  title,
  description,
  image,
  mobileImage,
  imageAlt,
  primaryCta,
  secondaryCta,
  tall = false,
}: {
  eyebrowIndex?: string;
  eyebrowLabel: string;
  title: string;
  description: string;
  image: string;
  mobileImage?: string;
  imageAlt: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  tall?: boolean;
}) {
  return (
    <section
      className={`relative w-full overflow-hidden bg-[var(--charcoal)] flex items-end ${
        tall
          ? "min-h-[620px] h-[calc(100svh-112px)] max-h-[800px]"
          : "min-h-[540px] lg:min-h-[620px]"
      }`}
    >
      {/* Frame-1 LCP Hero Photo (Single-download <picture> when mobile portrait provided) */}
      {mobileImage ? (
        <picture className="absolute inset-0 h-full w-full pointer-events-none">
          <source media="(max-width: 767px)" srcSet={mobileImage} />
          <img
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover"
            fetchPriority="high"
          />
        </picture>
      ) : (
        <img
          src={image}
          alt={imageAlt}
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          fetchPriority="high"
        />
      )}

      {/* Atmospheric Dark Scrim Matching Noorvella (#0a0a0a61 + bottom contrast ramp) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(10, 10, 10, 0.24) 0%, rgba(10, 10, 10, 0.36) 45%, rgba(10, 10, 10, 0.78) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="container-marzana relative z-10 pt-36 pb-12 sm:pb-16 lg:pb-20">
        <Reveal immediate y={20} delay={0}>
          <SectionEyebrow index={eyebrowIndex} label={eyebrowLabel} dark />
        </Reveal>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <Reveal immediate y={32} delay={100} className="lg:col-span-7">
            <h1 className="type-h1 !text-[var(--white)]">{title}</h1>
          </Reveal>

          <Reveal immediate y={32} delay={200} className="lg:col-span-5 lg:pb-1">
            <p className="type-mono !text-[var(--white-glass)] max-w-[440px]">
              {description}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-7 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                {primaryCta && (
                  <MarzanaButton
                    label={primaryCta.label}
                    href={primaryCta.href}
                    variant="light"
                  />
                )}
                {secondaryCta && (
                  <MarzanaButton
                    label={secondaryCta.label}
                    href={secondaryCta.href}
                    variant="outline-light"
                  />
                )}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
