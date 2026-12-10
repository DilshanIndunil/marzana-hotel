import type { Metadata } from "next";
import React from "react";
import { BRAND } from "@/data/brand";
import { MARZANA_ROOMS, ROOM_AMENITIES } from "@/data/rooms";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { NumberedList } from "@/components/NumberedList";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "Explore MARZANA’s three courtyard room and suite collections in Galle Fort, Sri Lanka — Classic Room, Deluxe Suite, and 68 m² Family Suite.",
};

export default function StayPage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="ROOMS & SUITES"
        title="FIND YOUR OWN KIND OF COMFORT."
        description={`Three calm accommodation collections inside ${BRAND.name} Galle Fort — from sunlit courtyard retreats for two to our spacious 68 m² two-bedroom Family Suite.`}
        image="/images/hero-stay.jpg"
        imageAlt="Sunlit colonial suite veranda opening onto coral-stone courtyard at MARZANA"
        primaryCta={{ label: "BOOK YOUR STAY", href: "/booking" }}
      />

      {/* SEC 02 — THREE DETAILED ROOM COLLECTIONS */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[760px]">
            <SectionEyebrow index="02" label="ROOM COLLECTION" />
            <h2 className="mt-5 type-h2">THREE WAYS TO STAY AT {BRAND.name}.</h2>
            <p className="mt-4 type-lead max-w-[580px]">
              Every room includes daily 100% halal courtyard breakfast, organic linens,
              in-room prayer amenities, and 24/7 personal concierge hosting.
            </p>
          </Reveal>

          <div className="mt-14 divide-y divide-[var(--line)] border-y border-[var(--line)]">
            {MARZANA_ROOMS.map((room, idx) => (
              <Reveal key={room.slug} y={40} delay={idx * 80}>
                <article className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  <div className="lg:col-span-6 aspect-[16/11] w-full overflow-hidden bg-[var(--alabaster)]">
                    <img
                      src={room.image}
                      alt={room.name}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="type-eyebrow text-[var(--cobalt)]">
                        {room.specsLine}
                      </span>
                      <span className="type-eyebrow text-[var(--ink)]">
                        FROM {room.priceLabel}
                      </span>
                    </div>

                    <h3 className="type-h3 !text-[28px] sm:!text-[34px]">{room.name}</h3>
                    <p className="type-lead">{room.shortDescription}</p>
                    <p className="type-mono">{room.introCopy}</p>

                    <div className="pt-3 flex flex-wrap items-center gap-3">
                      <MarzanaButton
                        label="VIEW DETAILS"
                        href={`/stay/${room.slug}`}
                        variant="dark"
                      />
                      <MarzanaButton
                        label="BOOK THIS ROOM"
                        href={`/booking?room=${room.slug}`}
                        variant="outline-dark"
                      />
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — ROOM AMENITIES (01..08) */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-t border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-5">
              <SectionEyebrow index="03" label="IN EVERY ROOM" />
              <h2 className="mt-5 type-h2">THOUGHTFUL DETAILS. EFFORTLESS COMFORT.</h2>
              <p className="mt-4 type-lead">
                Every suite is prepared with quiet practicalities so you unpack once and
                feel completely at home.
              </p>
            </Reveal>

            <Reveal y={40} delay={100} className="lg:col-span-7">
              <NumberedList items={ROOM_AMENITIES} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="04"
        eyebrowLabel="RESERVE DIRECT"
        title="FIND THE SPACE THAT FEELS LIKE YOURS."
      />
    </div>
  );
}
