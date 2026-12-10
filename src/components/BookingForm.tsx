"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { BRAND, buildMarzanaWhatsApp } from "@/data/brand";
import { MARZANA_ROOMS } from "@/data/rooms";
import { MarzanaButton } from "./MarzanaButton";

function addDays(base: Date, days: number) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

/** Exact Noorvella 4-Step Pill-Input Booking Form on #f4f4f1 Warm Stone */
export function BookingForm({ defaultRoom }: { defaultRoom?: string }) {
  const today = useMemo(() => new Date(), []);
  const [checkIn, setCheckIn] = useState(() => addDays(today, 14));
  const [checkOut, setCheckOut] = useState(() => addDays(today, 17));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomName, setRoomName] = useState(
    defaultRoom ?? MARZANA_ROOMS[0].name
  );
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [requests, setRequests] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (submitted) {
      confirmRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [submitted]);

  const selectedRoom =
    MARZANA_ROOMS.find((r) => r.name === roomName) ?? MARZANA_ROOMS[0];

  const nights = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diff = Math.round((end.getTime() - start.getTime()) / 86400000);
    return diff > 0 ? diff : 1;
  }, [checkIn, checkOut]);

  const estimateTotal = nights * selectedRoom.price;

  const whatsappUrl = buildMarzanaWhatsApp(
    `Hello ${BRAND.name} Reservations,\nI would like to enquire about ${roomName} from ${checkIn} to ${checkOut} (${nights} nights, ${adults} adults${
      children > 0 ? `, ${children} children` : ""
    }).\nGuest: ${fullName || "Guest"} (${email || "N/A"}${phone ? `, ${phone}` : ""})${
      requests ? `\nSpecial Requests: ${requests}` : ""
    }`
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        ref={confirmRef}
        className="bg-[var(--alabaster)] border border-[var(--line)] p-7 sm:p-10 space-y-6"
      >
        <p className="type-eyebrow text-[var(--cobalt)]">RESERVATION ENQUIRY RECEIVED</p>
        <h3 className="type-h3">YOUR STAY REQUEST IS WITH OUR TEAM.</h3>
        <p className="type-mono">
          Thank you, <span className="text-[var(--ink)]">{fullName}</span>. Our Galle Fort
          reservations host is reviewing availability for{" "}
          <span className="text-[var(--ink)]">{roomName}</span> ({checkIn} → {checkOut},{" "}
          {nights} {nights === 1 ? "night" : "nights"}, estimated ${estimateTotal}) and will
          reply to <span className="text-[var(--ink)]">{email}</span> within one working day.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
          <MarzanaButton
            label="SEND VIA WHATSAPP"
            href={whatsappUrl}
            external
            variant="dark"
          />
          <MarzanaButton
            label="EDIT REQUEST"
            variant="outline-dark"
            onClick={() => setSubmitted(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--alabaster)] border border-[var(--line)] p-7 sm:p-10 space-y-9"
    >
      {/* STEP 01 */}
      <div className="space-y-5 pb-8 border-b border-[var(--line)]">
        <div className="flex items-center gap-3 type-eyebrow">
          <span className="text-[var(--cobalt)]">STEP 01</span>
          <span className="inline-block h-[1px] w-6 bg-[var(--ink)]/30" aria-hidden="true" />
          <h5 className="text-[var(--ink)]">SELECT YOUR DATES</h5>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="booking-checkin"
              className="block mb-2 type-eyebrow text-[var(--ink)]"
            >
              CHECK-IN DATE
            </label>
            <input
              id="booking-checkin"
              type="date"
              required
              value={checkIn}
              onChange={(e) => {
                const nextIn = e.target.value;
                setCheckIn(nextIn);
                if (nextIn >= checkOut) {
                  setCheckOut(addDays(new Date(nextIn), 1));
                }
              }}
              className="field-marzana"
            />
          </div>

          <div>
            <label
              htmlFor="booking-checkout"
              className="block mb-2 type-eyebrow text-[var(--ink)]"
            >
              CHECK-OUT DATE
            </label>
            <input
              id="booking-checkout"
              type="date"
              required
              min={addDays(new Date(checkIn), 1)}
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              className="field-marzana"
            />
          </div>
        </div>
      </div>

      {/* STEP 02 */}
      <div className="space-y-5 pb-8 border-b border-[var(--line)]">
        <div className="flex items-center gap-3 type-eyebrow">
          <span className="text-[var(--cobalt)]">STEP 02</span>
          <span className="inline-block h-[1px] w-6 bg-[var(--ink)]/30" aria-hidden="true" />
          <h5 className="text-[var(--ink)]">GUESTS</h5>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="booking-adults"
              className="block mb-2 type-eyebrow text-[var(--ink)]"
            >
              ADULTS
            </label>
            <input
              id="booking-adults"
              type="number"
              min={1}
              max={8}
              required
              value={adults}
              onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
              className="field-marzana"
            />
          </div>
          <div>
            <label
              htmlFor="booking-children"
              className="block mb-2 type-eyebrow text-[var(--ink)]"
            >
              CHILDREN
            </label>
            <input
              id="booking-children"
              type="number"
              min={0}
              max={6}
              value={children}
              onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
              className="field-marzana"
            />
          </div>
        </div>
      </div>

      {/* STEP 03 */}
      <div className="space-y-5 pb-8 border-b border-[var(--line)]">
        <div className="flex items-center gap-3 type-eyebrow">
          <span className="text-[var(--cobalt)]">STEP 03</span>
          <span className="inline-block h-[1px] w-6 bg-[var(--ink)]/30" aria-hidden="true" />
          <h5 className="text-[var(--ink)]">ACCOMMODATION</h5>
        </div>

        <div>
          <label
            htmlFor="booking-room"
            className="block mb-2 type-eyebrow text-[var(--ink)]"
          >
            PREFERRED ACCOMMODATION
          </label>
          <select
            id="booking-room"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            className="field-marzana"
          >
            {MARZANA_ROOMS.map((room) => (
              <option key={room.slug} value={room.name}>
                {room.name} ({room.priceLabel})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--white)] border border-[var(--line)] px-5 py-3.5 text-[12px] font-mono">
          <span className="text-[var(--muted)]">
            ESTIMATED STAY ({nights} {nights === 1 ? "NIGHT" : "NIGHTS"} • HALAL BREAKFAST INCLUDED)
          </span>
          <span className="font-medium text-[var(--cobalt)]">${estimateTotal} USD</span>
        </div>
      </div>

      {/* STEP 04 */}
      <div className="space-y-5">
        <div className="flex items-center gap-3 type-eyebrow">
          <span className="text-[var(--cobalt)]">STEP 04</span>
          <span className="inline-block h-[1px] w-6 bg-[var(--ink)]/30" aria-hidden="true" />
          <h5 className="text-[var(--ink)]">GUEST INFORMATION</h5>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="booking-fullname"
              className="block mb-2 type-eyebrow text-[var(--ink)]"
            >
              FULL NAME
            </label>
            <input
              id="booking-fullname"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="field-marzana"
            />
          </div>
          <div>
            <label
              htmlFor="booking-email"
              className="block mb-2 type-eyebrow text-[var(--ink)]"
            >
              EMAIL ADDRESS
            </label>
            <input
              id="booking-email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-marzana"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="block mb-2 type-eyebrow text-[var(--ink)]"
          >
            PHONE NUMBER
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+94 77 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field-marzana"
          />
        </div>

        <div>
          <label
            htmlFor="booking-requests"
            className="block mb-2 type-eyebrow text-[var(--ink)]"
          >
            SPECIAL REQUESTS
          </label>
          <textarea
            id="booking-requests"
            placeholder="Airport transfer, private bathhouse, family bedding, or dining notes"
            value={requests}
            onChange={(e) => setRequests(e.target.value)}
            className="field-marzana"
          />
        </div>

        <div className="pt-2">
          <MarzanaButton type="submit" label="RESERVE NOW" variant="submit" />
        </div>
      </div>
    </form>
  );
}
