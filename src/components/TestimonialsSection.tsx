import React from "react";
import { TESTIMONIALS } from "@/lib/site-config";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="py-24 sm:py-32 bg-[#FFFFFF] text-[#393638]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
              Guest Reflections
            </p>
            <h2
              id="testimonials-heading"
              className="font-serif text-4xl sm:text-5xl font-normal leading-[1.14] text-[#14243A] mb-4"
            >
              Moments of Relaxation.{" "}
              <span className="italic text-[#263B54]">
                Stories of Satisfaction.
              </span>
            </h2>
            <p className="font-sans text-sm text-[#393638]/75 font-light">
              Reserved space for verified guest testimonials collected after
              in-spa visits.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 90}>
              <figure className="h-full flex flex-col justify-between bg-[#F8F5F1] border border-[#E9DED4] p-8 sm:p-9 rounded-[2px] shadow-[0_6px_24px_rgba(20,36,58,0.03)]">
                <div>
                  <span
                    aria-hidden="true"
                    className="block font-serif text-5xl leading-none text-[#C49A8A]/70 mb-3"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="font-serif text-lg sm:text-[1.22rem] italic leading-relaxed text-[#14243A]/90 mb-8">
                    {item.quotePlaceholder}
                  </blockquote>
                </div>

                <figcaption className="pt-5 border-t border-[#E9DED4]">
                  <p className="font-sans text-sm font-semibold text-[#14243A] tracking-wide">
                    {item.guestPlaceholder}
                  </p>
                  <p className="font-sans text-xs text-[#C49A8A] uppercase tracking-[0.16em] mt-1">
                    {item.treatmentPlaceholder}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
