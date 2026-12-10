import type { Metadata } from "next";
import React from "react";
import { EXPLORE_DESTINATIONS } from "@/data/brand";
import { PageHero } from "@/components/PageHero";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { NumberedList } from "@/components/NumberedList";
import { MarzanaButton } from "@/components/MarzanaButton";
import { CtaBanner } from "@/components/CtaBanner";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Explore Galle Fort",
  description:
    "Discover UNESCO-listed Galle Fort ramparts, Pedlar Street heritage lanes, Meeran Mosque, coastal craft ateliers, and southern Sri Lankan lagoons from MARZANA.",
};

const WALKING_DISTANCES = [
  { num: "01", title: "PEDLAR STREET ARTISAN SHOPS & CAFÉS", text: "1 minute from our teak entrance gate." },
  { num: "02", title: "HISTORIC MEERAN MOSQUE", text: "4 minutes on foot along quiet coastal rampart lanes." },
  { num: "03", title: "GALLE LIGHTHOUSE & FLAG ROCK BASTION", text: "5 minutes on foot — ideal for sunrise and twilight walks." },
  { num: "04", title: "NATIONAL MARITIME & FORT HERITAGE MUSEUMS", text: "6 minutes on foot past Dutch-colonial courtyards." },
  { num: "05", title: "THALPE & UNAWATUNA SOUTHERN LAGOONS", text: "15 minutes by private chauffeur transfer." },
  { num: "06", title: "CINNAMON ISLAND & KOGGALA LAKE BOAT SAFARI", text: "30 minutes along the southern coastal road." },
] as const;

export default function ExplorePage() {
  return (
    <div className="bg-[var(--white)]">
      <PageHero
        eyebrowIndex="01"
        eyebrowLabel="EXPLORE GALLE FORT"
        title="CENTURIES OF COASTAL STORY AT YOUR DOORSTEP."
        description="Step through MARZANA’s carved doorway onto UNESCO coral-stone lanes where Dutch-colonial arches, sea bastions, Moorish spice heritage, and artisan studios meet the Indian Ocean."
        image="/images/explore-ramparts.jpg"
        imageAlt="Galle Fort coral-stone ramparts and lighthouse overlooking the cobalt Indian Ocean"
        primaryCta={{ label: "ARRANGE A PRIVATE WALK", href: "/contact" }}
      />

      {/* SEC 02 — 6 CURATED DESTINATIONS */}
      <section className="py-20 md:py-28 bg-[var(--white)]">
        <div className="container-marzana">
          <Reveal y={40} className="max-w-[740px]">
            <SectionEyebrow index="02" label="AROUND THE SANCTUARY" />
            <h2 className="mt-5 type-h2">
              SIX WAYS TO EXPERIENCE GALLE FORT &amp; THE SOUTHERN COAST.
            </h2>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPLORE_DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.num} y={40} delay={(idx % 3) * 80} className="h-full">
                <article className="marzana-feature-card h-full bg-[var(--alabaster)] border border-[var(--line)] flex flex-col">
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--charcoal)]">
                    <img
                      src={dest.image}
                      alt={dest.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-7 flex-1 flex flex-col">
                    <span className="type-eyebrow text-[var(--cobalt)]">{dest.num}</span>
                    <h3 className="mt-2.5 type-h3">{dest.title}</h3>
                    <p className="mt-3 type-mono">{dest.short}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SEC 03 — WALKING PROXIMITY GUIDE */}
      <section className="py-20 md:py-28 bg-[var(--alabaster)] border-y border-[var(--line)]">
        <div className="container-marzana">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <Reveal y={40} className="lg:col-span-5 space-y-6">
              <SectionEyebrow index="03" label="PROXIMITY GUIDE" />
              <h2 className="type-h2">EVERY LANDMARK WITHIN AN UNHURRIED WALK.</h2>
              <p className="type-lead">
                Our Pedlar Street address places you inside the calm pedestrian heart of the
                fort — close to the seafront ramparts, historic mosques, and artisan galleries.
              </p>
              <div className="pt-2">
                <MarzanaButton label="REQUEST CURATED ITINERARY" href="/contact" variant="dark" />
              </div>
            </Reveal>

            <Reveal y={40} delay={120} className="lg:col-span-7">
              <NumberedList items={WALKING_DISTANCES} />
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrowIndex="04"
        eyebrowLabel="STAY INSIDE THE FORT"
        title="EXPLORE BY DAY. RETURN TO QUIET COURTYARDS BY DUSK."
      />
    </div>
  );
}
