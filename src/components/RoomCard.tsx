import React from "react";
import Link from "next/link";
import type { MarzanaRoom } from "@/data/rooms";
import { MarzanaButton } from "./MarzanaButton";

/** Exact Noorvella Square-Cornered Room Card (0.45s spring-ease surface + border hover, ZERO photo zoom) */
export function RoomCard({ room }: { room: MarzanaRoom }) {
  return (
    <article className="marzana-room-card h-full flex flex-col">
      <Link
        href={`/stay/${room.slug}`}
        className="block aspect-[9/8] w-full overflow-hidden bg-[var(--alabaster)]"
      >
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
          <p className="type-eyebrow text-[var(--cobalt)]">{room.specsLine}</p>
          <h3 className="mt-3 type-h3 !text-[20px] xl:!text-[22px] !tracking-[-0.02em] leading-[1.15]">
            <Link href={`/stay/${room.slug}`}>{room.name}</Link>
          </h3>
          <p className="mt-3 type-mono">{room.shortDescription}</p>
        </div>

        <div className="mt-7 pt-1">
          <MarzanaButton
            label={room.ctaLabel}
            href={`/stay/${room.slug}`}
            variant="outline-dark"
          />
        </div>
      </div>
    </article>
  );
}
