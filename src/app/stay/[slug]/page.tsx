import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getRoomBySlug, MARZANA_ROOMS, ROOM_AMENITIES } from "@/data/rooms";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { NumberedList } from "@/components/NumberedList";
import { RoomCard } from "@/components/RoomCard";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export function generateStaticParams() {
  return MARZANA_ROOMS.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return { title: "Room Not Found" };
  return {
    title: `${room.name} — Stay`,
    description: `${room.shortDescription} ${room.specsLine}. From ${room.priceLabel}.`,
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  const otherRooms = MARZANA_ROOMS.filter((r) => r.slug !== room.slug);

  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel={room.category}
        title={room.name}
        description={room.shortDescription}
        image={room.image}
        imageAlt={room.name}
        primaryCta={{ label: "BOOK THIS ROOM", href: `/booking?room=${room.slug}` }}
      />

      {/* SEC 02 — OVERVIEW + STICKY ROOM DETAILS SPEC CARD */}
      <section className="py-16 md:py-24 bg-[var(--white)]">
        <div className="container-marzana">
          <Link
            href="/stay"
            className="inline-flex items-center gap-2 type-eyebrow text-[var(--ink)] hover:text-[var(--cobalt)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span>BACK TO ALL ROOMS</span>
          </Link>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-7 space-y-12">
              <div className="space-y-4">
                <SectionEyebrow index="02" label="THE SPACE" />
                <h3 className="type-h3 !text-[28px] sm:!text-[34px]">
                  {room.introHeading}
                </h3>
                <p className="type-lead">{room.introCopy}</p>
              </div>

              {/* Pixel-Flush 3-Photo Bento Gallery (v4.0 min-h-0 + absolute inset-0 safeguard) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:h-[380px]">
                <div className="relative sm:col-span-7 min-h-0 overflow-hidden bg-[var(--alabaster)] aspect-[4/3] sm:aspect-auto sm:h-full">
                  <img
                    src={room.gallery[0]}
                    alt={`${room.name} main interior`}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="sm:col-span-5 min-h-0 grid grid-cols-2 sm:grid-cols-1 sm:grid-rows-2 gap-4 sm:h-full">
                  <div className="relative min-h-0 overflow-hidden bg-[var(--alabaster)] aspect-[4/3] sm:aspect-auto sm:h-full">
                    <img
                      src={room.gallery[1]}
                      alt={`${room.name} architectural detail`}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="relative min-h-0 overflow-hidden bg-[var(--alabaster)] aspect-[4/3] sm:aspect-auto sm:h-full">
                    <img
                      src={room.gallery[2]}
                      alt={`${room.name} courtyard ambiance`}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-[var(--line)]">
                <h3 className="type-h3">{room.detailsHeading}</h3>
                <p className="type-mono">{room.detailsCopy}</p>
              </div>
            </Reveal>

            {/* Right Sticky Room Details Spec Card */}
            <Reveal y={40} delay={120} className="lg:col-span-5 lg:sticky lg:top-[96px]">
              <div className="bg-[var(--alabaster)] border border-[var(--line)] p-7 sm:p-9 space-y-6">
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-[var(--line)]">
                  <h5 className="type-eyebrow text-[var(--ink)]">ROOM DETAILS</h5>
                  <span className="type-eyebrow text-[var(--cobalt)]">
                    FROM {room.priceLabel}
                  </span>
                </div>

                <dl className="divide-y divide-[var(--line)] text-[12px] font-mono">
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-[var(--muted)]">SIZE</dt>
                    <dd className="text-[var(--ink)] font-medium">{room.size}</dd>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-[var(--muted)]">GUESTS</dt>
                    <dd className="text-[var(--ink)] font-medium">{room.guests}</dd>
                  </div>
                  <div className="py-3.5 flex items-center justify-between gap-4">
                    <dt className="text-[var(--muted)]">BED</dt>
                    <dd className="text-[var(--ink)] font-medium">{room.bed}</dd>
                  </div>
                </dl>

                <div className="pt-2 space-y-3 border-t border-[var(--line)]">
                  <p className="type-eyebrow text-[var(--ink)] pt-4">INCLUDES</p>
                  <ul className="space-y-2.5 type-mono">
                    {room.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3">
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--cobalt)] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 space-y-3">
                  <MarzanaButton
                    label="BOOK THIS ROOM"
                    href={`/booking?room=${room.slug}`}
                    variant="dark"
                    className="w-full"
                  />
                  <MarzanaButton
                    label="ASK A QUESTION"
                    href="/contact"
                    variant="outline-dark"
                    className="w-full"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 — ROOM AMENITIES */}
      <section className="py-20 md:py-24 bg-[var(--alabaster)] border-y border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-5">
              <SectionEyebrow index="03" label="INCLUDED WITH EVERY STAY" />
              <h2 className="mt-5 type-h2">THOUGHTFUL DETAILS. EFFORTLESS COMFORT.</h2>
            </Reveal>
            <Reveal y={40} delay={100} className="lg:col-span-7">
              <NumberedList items={ROOM_AMENITIES} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 04 — MORE ROOMS */}
      <section className="py-20 md:py-24 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40}>
            <SectionEyebrow index="04" label="MORE ROOMS" />
            <h2 className="mt-5 type-h2">EXPLORE OTHER WAYS TO STAY.</h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherRooms.map((item, idx) => (
              <Reveal key={item.slug} y={40} delay={idx * 90} className="h-full">
                <RoomCard room={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="05"
        eyebrowLabel="RESERVATIONS"
        title="FIND THE SPACE THAT FEELS LIKE YOURS."
      />
    </div>
  );
}
