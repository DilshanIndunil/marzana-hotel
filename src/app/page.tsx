import React from "react";
import Link from "next/link";
import {
  BRAND,
  DINING_HIGHLIGHTS,
  EXPLORE_DESTINATIONS,
  FAMILY_POINTS,
  GALLERY_TILES,
  HERO_ANCHORS,
  HERO_STRIP_PHOTOS,
  INTRO_PILLARS,
  PRIVACY_POINTS,
  PURPOSE_FEATURES,
  STATS_KPIS,
  TESTIMONIALS,
  WELLNESS_CARDS,
} from "@/data/brand";
import { MARZANA_ROOMS } from "@/data/rooms";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { MarzanaStar } from "@/components/BrandMark";
import { NumberedList } from "@/components/NumberedList";
import { RoomCard } from "@/components/RoomCard";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export default function HomePage() {
  return (
    <div className="bg-[var(--white)]">
      {/* SEC 01 — FULL-BLEED TWILIGHT COURTYARD HERO */}
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="HOSPITALITY REIMAGINED"
        title="A STAY THAT FEELS LIKE COMING HOME."
        description={`Discover a more thoughtful way to travel. At ${BRAND.name}, timeless Galle Fort coral-stone heritage meets modern comfort, 100% halal dining, and serene spaces designed around your values.`}
        image="/images/hero-courtyard.jpg"
        mobileImage="/images/hero-courtyard-mobile.jpg"
        imageAlt="MARZANA twilight courtyard with glowing brass lanterns in Galle Fort, Sri Lanka"
        primaryCta={{ label: `DISCOVER ${BRAND.name}`, href: "/about" }}
        secondaryCta={{ label: "BOOK YOUR STAY", href: "/booking" }}
        tall
      />

      {/* BELOW-HERO ANCHOR INDEX STRIP + 6-PHOTO THUMBNAIL STRIP */}
      <section className="bg-[var(--white)]">
        <div className="container-marzana">
          <nav
            aria-label="Homepage sections"
            className="flex flex-wrap items-center gap-x-7 sm:gap-x-9 gap-y-2.5 py-4 border-b border-[var(--line)]"
          >
            {HERO_ANCHORS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="inline-flex items-center gap-1.5 type-eyebrow text-[var(--ink)] hover:opacity-50 transition-opacity duration-200"
              >
                <span>{item.num}</span>
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          <div className="py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {HERO_STRIP_PHOTOS.map((photo) => (
              <div
                key={photo.src}
                className="aspect-[16/10] w-full overflow-hidden bg-[var(--alabaster)]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 02 — INTRO (02 —— THOUGHTFUL HOSPITALITY) */}
      <section id="introduction" className="scroll-mt-20 pt-16 pb-20 md:pt-20 md:pb-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[780px]">
            <SectionEyebrow index="02" label="THOUGHTFUL HOSPITALITY" />
            <h2 className="mt-5 type-h2">MORE THAN A PLACE TO STAY. A PLACE TO BELONG.</h2>
            <p className="mt-5 type-lead max-w-[640px]">
              Inside the historic ramparts of Galle Fort, {BRAND.name} pairs sunlit colonial
              courtyards with calm contemporary hospitality rooted in genuine respect and ease.
            </p>
          </Reveal>

          <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal y={40} delay={150} className="lg:col-span-6">
              <div className="aspect-[4/3.4] w-full overflow-hidden bg-[var(--alabaster)]">
                <img
                  src="/images/intro-courtyard.jpg"
                  alt="Sunlit coral-stone arches and reflecting courtyard pool at MARZANA"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </Reveal>

            <Reveal y={40} delay={100} className="lg:col-span-6 space-y-8">
              <p className="type-mono">
                Every archway, linen drape, and shaded veranda at {BRAND.name} is arranged so
                families, couples, and solo travellers feel welcomed without compromise —
                combining Sri Lankan warmth with halal integrity and quiet sanctuary calm.
              </p>

              <NumberedList items={INTRO_PILLARS} compact />

              <div className="pt-1">
                <MarzanaButton label="DISCOVER OUR STORY" href="/about" variant="dark" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 03 — STAY (03 —— YOUR PRIVATE RETREAT) */}
      <section
        id="the-stay"
        className="scroll-mt-20 py-20 md:py-28 bg-[var(--white)]"
      >
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[720px]">
            <SectionEyebrow index="03" label="YOUR PRIVATE RETREAT" />
            <h2 className="mt-5 type-h2">SPACES MADE FOR SLOWING DOWN.</h2>
            <p className="mt-4 type-lead max-w-[580px]">
              Three distinct room collections uniting lime-washed coastal architecture,
              organic natural textures, and calm contemporary comfort.
            </p>
          </Reveal>

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MARZANA_ROOMS.map((room, idx) => (
              <Reveal key={room.slug} y={40} delay={idx * 90} className="h-full">
                <RoomCard room={room} />
              </Reveal>
            ))}
          </div>

          <Reveal y={30} delay={100} className="mt-12 text-center">
            <MarzanaButton label="EXPLORE ALL ROOMS" href="/stay" variant="outline-dark" />
          </Reveal>
        </div>
      </section>

      {/* SEC 04 — EXPERIENCE (04 —— MADE AROUND YOU, #f4f4f1 Warm Alabaster) */}
      <section
        id="experience"
        className="scroll-mt-20 py-20 md:py-28 bg-[var(--alabaster)] border-y border-[var(--line)]"
      >
        <div className="container-marzana">
          <Reveal y={40} className="mx-auto max-w-[780px] text-center">
            <SectionEyebrow index="04" label="MADE AROUND YOU" centered />
            <h2 className="mt-5 type-h2">EVERY DETAIL HAS A PURPOSE.</h2>
            <p className="mt-4 mx-auto max-w-[580px] type-lead">
              We believe the best hospitality is the kind that understands what matters to
              you. From the moment you arrive, discover thoughtful services designed to make
              every moment effortless.
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PURPOSE_FEATURES.map((item, idx) => (
              <Reveal key={item.num} y={40} delay={idx * 80} className="h-full">
                <article className="marzana-feature-card h-full min-h-[280px] p-7 flex flex-col justify-between gap-12">
                  <div className="flex items-center justify-between">
                    <span className="type-eyebrow text-[var(--cobalt)]">{item.num}</span>
                    <MarzanaStar
                      className="h-4 w-4"
                      color="#111111"
                      dotColor="#3e74a8"
                    />
                  </div>
                  <div>
                    <h4 className="type-h4">{item.title}</h4>
                    <p className="mt-3 type-mono">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 05 — DINING (05 —— A TASTE OF GALLE FORT) */}
      <section id="dining" className="scroll-mt-20 py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left 3-Photo Editorial Collage */}
            <Reveal y={40} delay={100} className="lg:col-span-6 space-y-4">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[var(--alabaster)]">
                <img
                  src="/images/dining-main.jpg"
                  alt="Candlelit halal coastal Sri Lankan dinner table under coral-stone arches"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--alabaster)]">
                  <img
                    src="/images/dining-breakfast.jpg"
                    alt="Morning Ceylon tea and tropical courtyard breakfast tray"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--alabaster)]">
                  <img
                    src="/images/dining-private.jpg"
                    alt="Intimate candlelit private courtyard dining alcove"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>

            {/* Right Copy + 4 Numbered Hairline Rows */}
            <Reveal y={40} className="lg:col-span-6 space-y-7">
              <SectionEyebrow index="05" label="A TASTE OF GALLE FORT" />
              <h2 className="type-h2">FLAVOURS WORTH SLOWING DOWN FOR.</h2>
              <p className="type-lead">
                Our kitchen celebrates coastal Sri Lankan and Moorish spice heritage with
                100% halal-certified ingredients, unhurried courtyard tables, and warm
                hospitality from sunrise breakfast to candlelit dinners.
              </p>

              <NumberedList items={DINING_HIGHLIGHTS} compact />

              <div className="pt-2">
                <MarzanaButton label="DISCOVER OUR DINING" href="/dining" variant="dark" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 06 — WELLNESS (06 —— FIND YOUR BALANCE, #1c1c1b Deep Charcoal Dark Band) */}
      <section
        id="wellness"
        className="scroll-mt-20 py-20 md:py-28 bg-[var(--charcoal)] text-[var(--white)]"
      >
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <Reveal y={40} className="lg:col-span-7">
              <SectionEyebrow index="06" label="FIND YOUR BALANCE" dark />
              <h2 className="mt-5 type-h2 !text-[var(--white)]">
                MAKE ROOM FOR PEACE AND WELLBEING.
              </h2>
            </Reveal>
            <Reveal y={40} delay={100} className="lg:col-span-5">
              <p className="type-lead !text-[#b5b5b2] !text-[15px]">
                From quiet daily prayer in our sunlit limestone sanctuary to soothing coastal
                herbal steam rituals, every wellness space invites calm restoration.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WELLNESS_CARDS.map((card, idx) => (
              <Reveal key={card.num} y={40} delay={idx * 100}>
                <Link
                  href="/wellness"
                  className="group relative block aspect-[4/4.3] w-full overflow-hidden bg-[var(--ink)]"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="marzana-image-card-scrim absolute inset-0" aria-hidden="true" />
                  <div
                    className="marzana-image-card-scrim-hover absolute inset-0"
                    aria-hidden="true"
                  />

                  <div className="absolute inset-x-0 bottom-0 p-7 z-10">
                    <span className="type-eyebrow text-[var(--white)]">{card.num}</span>
                    <h3 className="mt-2.5 type-h3 !text-[var(--white)]">{card.title}</h3>
                    <p className="mt-3 type-mono !text-[var(--white-glass)]">
                      {card.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal y={30} delay={100} className="mt-12 text-center">
            <MarzanaButton
              label="EXPLORE WELLNESS"
              href="/wellness"
              variant="outline-light"
            />
          </Reveal>
        </div>
      </section>

      {/* SEC 07 — FULL-BLEED COBALT DOT-MATRIX STATS BAND (24/7 + CONCENTRIC RINGS) */}
      <section className="relative w-full min-h-[820px] lg:min-h-[920px] overflow-hidden bg-[#193b61] text-[var(--white)] py-24 md:py-28 flex flex-col justify-between">
        <img
          src="/images/stats-cobalt.jpg"
          alt="Cobalt-blue heritage courtyard wall framed by tropical palms in Galle Fort"
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
          loading="lazy"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(10, 18, 30, 0.36) 0%, rgba(10, 18, 30, 0.56) 100%)",
          }}
          aria-hidden="true"
        />

        {/* 3 Concentric 1px Translucent Rings Centered High Around 24/7 */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[40%] -translate-y-1/2 flex items-center justify-center overflow-hidden"
          aria-hidden="true"
        >
          <div className="relative flex items-center justify-center">
            <span className="block h-[280px] w-[280px] sm:h-[400px] sm:w-[400px] rounded-full border border-white/35" />
            <span className="absolute h-[430px] w-[430px] sm:h-[580px] sm:w-[580px] rounded-full border border-white/25" />
            <span className="absolute h-[590px] w-[590px] sm:h-[780px] sm:w-[780px] rounded-full border border-white/18" />
          </div>
        </div>

        <div className="container-marzana relative z-10 text-center my-auto pt-12 pb-16">
          <Reveal y={20}>
            <SectionEyebrow index="07" label="ALWAYS CLOSE BY" dark centered />
            <p className="mt-6 type-dot text-[clamp(80px,11.5vw,156px)] text-[var(--white)] leading-[0.88]">
              24/7
            </p>
            <p className="mt-5 mx-auto max-w-[380px] type-mono !text-[var(--white)]/90">
              Personal guest assistance, day and night, from arrival to farewell.
            </p>
          </Reveal>
        </div>

        <div className="container-marzana relative z-10 pt-8">
          <Reveal
            y={30}
            delay={120}
            className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
          >
            {STATS_KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className="border-l border-white/30 pl-5 text-left"
              >
                <p className="type-dot text-[clamp(36px,4.2vw,58px)] text-[var(--white)]">
                  {kpi.value}
                </p>
                <p className="mt-3 type-eyebrow text-white/85">{kpi.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SEC 08 & 09 — SIDE-BY-SIDE SPLIT WITH FEATURE PHOTOS (FAMILY STAYS | PRIVATE HOSPITALITY) */}
      <section className="py-20 md:py-28 bg-[var(--white)] border-b border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-12">
            <Reveal y={40} className="space-y-7">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--alabaster)]">
                <img
                  src="/images/room-family.jpg"
                  alt="Generous two-bedroom Family Suite at MARZANA Galle Fort"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <SectionEyebrow index="08" label="TOGETHER FEELS BETTER" />
              <h3 className="type-h3 !text-[26px] sm:!text-[32px]">
                A WELCOMING STAY FOR EVERY GENERATION.
              </h3>
              <p className="type-mono">
                Generous residences, shaded courtyards, and family-friendly coastal dining
                let parents, children, and elders share Galle Fort at their own easy rhythm.
              </p>
              <NumberedList items={FAMILY_POINTS} />
              <div className="pt-2">
                <MarzanaButton
                  label="EXPLORE FAMILY SUITE"
                  href="/stay/marzana-family-suite"
                  variant="dark"
                />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="space-y-7">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--alabaster)]">
                <img
                  src="/images/wellness-quiet.jpg"
                  alt="Shaded coral-stone courtyard archway for private unhurried rest"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <SectionEyebrow index="09" label="YOUR SPACE, YOUR WAY" />
              <h3 className="type-h3 !text-[26px] sm:!text-[32px]">
                COMFORT BEGINS WITH FEELING AT EASE.
              </h3>
              <p className="type-mono">
                Whether booking a private bathhouse ritual, discreet suite dining, or quiet
                airport transfers, our team honours your space and personal privacy first.
              </p>
              <NumberedList items={PRIVACY_POINTS} />
              <div className="pt-2">
                <MarzanaButton
                  label="EXPLORE EXPERIENCE"
                  href="/experience"
                  variant="dark"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SEC 10 — EXPLORE GALLE FORT (10 —— BEYOND THE HOTEL, #f4f4f1) */}
      <section
        id="galle-fort"
        className="scroll-mt-20 py-20 md:py-28 bg-[var(--alabaster)] border-b border-[var(--line)]"
      >
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[760px]">
            <SectionEyebrow index="10" label="BEYOND THE HOTEL" />
            <h2 className="mt-5 type-h2">DISCOVER THE BEAUTY OF GALLE FORT.</h2>
            <p className="mt-4 type-lead max-w-[600px]">
              Step outside our whitewashed coral-stone doorway directly onto UNESCO-listed
              streets, sunset ramparts, artisan workshops, and quiet southern lagoons.
            </p>
          </Reveal>

          <div className="mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPLORE_DESTINATIONS.slice(0, 4).map((dest, idx) => (
              <Reveal key={dest.num} y={40} delay={idx * 80} className="h-full">
                <Link
                  href="/explore"
                  className="group relative block aspect-[3/4.4] w-full overflow-hidden bg-[var(--charcoal)]"
                >
                  <img
                    src={dest.image}
                    alt={dest.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className="marzana-image-card-scrim absolute inset-0" aria-hidden="true" />
                  <div
                    className="marzana-image-card-scrim-hover absolute inset-0"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 z-10">
                    <span className="type-eyebrow text-white/80">{dest.num}</span>
                    <h3 className="mt-2 type-h3 !text-[23px] !text-[var(--white)]">
                      {dest.title}
                    </h3>
                    <p className="mt-2.5 type-mono !text-[var(--white-glass)]">{dest.short}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal y={30} delay={100} className="mt-12 text-center">
            <MarzanaButton label="EXPLORE GALLE FORT" href="/explore" variant="dark" />
          </Reveal>
        </div>
      </section>

      {/* SEC 11 — GALLERY (11 —— A GLIMPSE OF MARZANA, Centered + 1:1 Square Tiles + Cobalt-Dot Pills) */}
      <section className="py-20 md:py-28 bg-[var(--white)] border-b border-[var(--line)]">
        <div className="container-marzana">
          <Reveal y={40} className="mx-auto max-w-[780px] text-center">
            <SectionEyebrow index="11" label={`A GLIMPSE OF ${BRAND.name}`} centered />
            <h2 className="mt-5 type-h2">BEAUTY IN EVERY LITTLE DETAIL.</h2>
            <p className="mt-4 mx-auto max-w-[540px] type-lead">
              Sunlit arches, woven linens, brass lantern shadows, and ocean breezes across
              our historic Galle Fort sanctuary.
            </p>
          </Reveal>

          <div className="mt-12 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {GALLERY_TILES.map((tile, idx) => (
              <Reveal key={tile.label} y={40} delay={(idx % 3) * 80}>
                <div className="group relative aspect-square w-full overflow-hidden bg-[var(--alabaster)]">
                  <img
                    src={tile.image}
                    alt={tile.label}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                  <span className="marzana-gallery-tag absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 type-eyebrow">
                    <span className="marzana-gallery-tag-dot h-1.5 w-1.5 rounded-full shrink-0" aria-hidden="true" />
                    <span>{tile.label}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal y={30} delay={100} className="mt-12 text-center">
            <MarzanaButton
              label="VIEW FULL GALLERY"
              href="/experience#gallery"
              variant="outline-dark"
            />
          </Reveal>
        </div>
      </section>

      {/* SEC 12 — TESTIMONIALS (12 —— WORDS FROM OUR GUESTS, #f4f4f1) */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-b border-[var(--line)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[760px]">
            <SectionEyebrow index="12" label="WORDS FROM OUR GUESTS" />
            <h2 className="mt-5 type-h2">MOMENTS REMEMBERED. EXPERIENCES CHERISHED.</h2>
            <p className="mt-4 max-w-[560px] type-lead">
              Honest reflections from couples, families, and solo travellers who made our
              Galle Fort courtyard their home along the southern coast.
            </p>
          </Reveal>

          <div className="mt-12 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.author} y={40} delay={idx * 90} className="h-full">
                <article className="h-full min-h-[300px] bg-[var(--white)] border border-[var(--line)] p-8 sm:p-9 flex flex-col justify-between gap-10">
                  <p className="font-light text-[19px] lg:text-[20px] leading-[1.48] tracking-[-0.01em] text-[var(--ink)]" style={{ fontFamily: "var(--font-display)" }}>
                    {item.quote}
                  </p>
                  <div className="pt-5 border-t border-[var(--line)]">
                    <p className="type-row-title">{item.author}</p>
                    <p className="mt-1 type-eyebrow text-[var(--muted)]">{item.meta}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 13 — PHILOSOPHY (13 —— THE MARZANA WAY) */}
      <section className="py-24 md:py-32 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={30} className="mx-auto max-w-[820px] text-center">
            <div className="flex justify-center">
              <MarzanaStar className="h-8 w-8" color="#111111" dotColor="#3e74a8" />
            </div>
            <div className="mt-6">
              <SectionEyebrow index="13" label={`THE ${BRAND.name} WAY`} centered />
            </div>
            <h2 className="mt-6 type-h2">
              HOSPITALITY WITH MEANING, COMFORT WITH PURPOSE.
            </h2>
            <p className="mt-5 mx-auto max-w-[600px] type-lead">
              We created {BRAND.name} in Galle Fort so discerning travellers never have to
              choose between refined heritage architecture, genuine privacy, and their
              everyday values.
            </p>
            <div className="mt-9">
              <MarzanaButton label="LEARN ABOUT US" href="/about" variant="outline-dark" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SEC 14 — FINAL FULL-BLEED DOORWAY CTA */}
      <CtaBanner />
    </div>
  );
}
