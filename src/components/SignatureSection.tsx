import React from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { IconArrowRight } from "./Icons";

export function SignatureSection() {
  return (
    <section
      aria-labelledby="signature-experience-heading"
      className="relative py-28 sm:py-36 lg:py-44 overflow-hidden bg-[#14243A]"
    >
      <Image
        src="/images/signature-thermal.jpg"
        alt="Spa Kingdom thermal sanctuary with dark stone architecture, candlelight, and champagne linen towels"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#14243A]/85 via-[#14243A]/65 to-[#14243A]/75"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 text-center">
        <Reveal>
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.32em] text-[#C49A8A] mb-5">
            Signature Experience
          </p>

          <h2
            id="signature-experience-heading"
            className="font-serif text-4xl sm:text-5xl lg:text-[4rem] font-normal leading-[1.1] text-[#FFFFFF] mb-6"
          >
            Where Luxury Meets{" "}
            <span className="italic text-[#E9DED4]">Wellbeing.</span>
          </h2>

          <p className="mx-auto max-w-2xl font-sans text-sm sm:text-base text-[#E9DED4]/90 font-light leading-relaxed mb-10">
            Step away from urgency into warm thermal calm, unhurried therapeutic
            rituals, and an atmosphere designed to leave you centred long after
            your visit concludes.
          </p>

          <a
            href="#booking"
            className="inline-flex items-center justify-center gap-3 px-9 py-4 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.22em] rounded-[2px] transition-all duration-300 shadow-[0_12px_30px_rgba(20,36,58,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9DED4]"
          >
            Reserve Your Experience
            <IconArrowRight className="w-3.5 h-3.5" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
