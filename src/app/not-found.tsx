import type { Metadata } from "next";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MarzanaButton } from "@/components/MarzanaButton";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested courtyard page at MARZANA Galle Fort could not be found.",
};

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center bg-[var(--alabaster)] border-b border-[var(--line)] py-24">
      <div className="container-marzana">
        <Reveal immediate y={20}>
          <SectionEyebrow index="404" label="ROUTE NOT FOUND" />
        </Reveal>
        <Reveal immediate y={32} delay={100}>
          <p className="mt-6 type-dot text-[72px] sm:text-[108px] leading-none text-[var(--cobalt)]">
            404
          </p>
          <h1 className="mt-4 type-h2">THIS COURTYARD PATH DOES NOT EXIST.</h1>
        </Reveal>
        <Reveal immediate y={24} delay={180}>
          <p className="mt-5 max-w-[520px] type-mono">
            The page you followed may have moved or been archived. Return to our sanctuary
            overview or explore our Galle Fort room collections below.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <MarzanaButton label="RETURN HOME" href="/" variant="dark" />
            <MarzanaButton label="EXPLORE SUITES" href="/stay" variant="outline-dark" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
