"use client";

import React, { useEffect, useRef, useState } from "react";
import { MarzanaButton } from "./MarzanaButton";

const SUBJECTS = [
  "General Enquiry",
  "Suite Reservation",
  "Family Stay & Interconnecting Suites",
  "Halal Dining & Private Table",
  "Herbal Bathhouse & Prayer Facilities",
  "Colombo Airport Transfer",
] as const;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sent) {
      confirmRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [sent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div
        ref={confirmRef}
        className="bg-[var(--alabaster)] border border-[var(--line)] p-7 sm:p-10 space-y-5"
      >
        <p className="type-eyebrow text-[var(--cobalt)]">MESSAGE RECEIVED</p>
        <h3 className="type-h3">THANK YOU FOR REACHING OUT.</h3>
        <p className="type-mono">
          We have received your note regarding <span className="text-[var(--ink)]">{subject}</span>.
          A member of our Galle Fort concierge team will respond to{" "}
          <span className="text-[var(--ink)]">{email}</span> within one working day.
        </p>
        <div className="pt-2">
          <MarzanaButton
            label="SEND ANOTHER MESSAGE"
            variant="outline-dark"
            onClick={() => {
              setSent(false);
              setName("");
              setEmail("");
              setPhone("");
              setMessage("");
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--alabaster)] border border-[var(--line)] p-7 sm:p-10 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block mb-2 type-eyebrow text-[var(--ink)]">
            FULL NAME
          </label>
          <input
            id="contact-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field-marzana"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block mb-2 type-eyebrow text-[var(--ink)]">
            EMAIL ADDRESS
          </label>
          <input
            id="contact-email"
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-phone" className="block mb-2 type-eyebrow text-[var(--ink)]">
            PHONE NUMBER
          </label>
          <input
            id="contact-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+94 77 000 0000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field-marzana"
          />
        </div>
        <div>
          <label htmlFor="contact-subject" className="block mb-2 type-eyebrow text-[var(--ink)]">
            SUBJECT
          </label>
          <select
            id="contact-subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="field-marzana"
          >
            {SUBJECTS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block mb-2 type-eyebrow text-[var(--ink)]">
          MESSAGE
        </label>
        <textarea
          id="contact-message"
          required
          placeholder="Tell us how we can help plan your Galle Fort stay"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="field-marzana"
        />
      </div>

      <div className="pt-2">
        <MarzanaButton type="submit" label="SEND MESSAGE" variant="submit" />
      </div>
    </form>
  );
}
