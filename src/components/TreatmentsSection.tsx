"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { TREATMENTS, Treatment } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { IconArrowRight, IconCheck, IconClock, IconClose } from "./Icons";

interface TreatmentsSectionProps {
  onSelectTreatment: (treatmentName: string) => void;
}

export function TreatmentsSection({
  onSelectTreatment,
}: TreatmentsSectionProps) {
  const [activeTreatment, setActiveTreatment] = useState<Treatment | null>(null);

  useEffect(() => {
    if (!activeTreatment) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTreatment(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeTreatment]);

  const handleBookFromModal = (treatmentName: string) => {
    setActiveTreatment(null);
    onSelectTreatment(treatmentName);
  };

  return (
    <section
      id="treatments"
      className="py-24 sm:py-32 bg-[#FFFFFF] text-[#393638]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
              Curated Therapies
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.12] text-[#14243A] mb-5">
              Indulge in Exceptional{" "}
              <span className="italic text-[#263B54]">Experiences.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#393638]/80 font-light leading-relaxed">
              Each therapy is delivered in a hushed private suite with warm linens,
              thoughtful pacing, and botanical formulations suited to your body.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-9">
          {TREATMENTS.map((treatment, index) => (
            <Reveal key={treatment.id} delayMs={(index % 3) * 80}>
              <article className="group h-full flex flex-col bg-[#F8F5F1] border border-[#E9DED4] rounded-[2px] overflow-hidden shadow-[0_8px_30px_rgba(20,36,58,0.04)] hover:shadow-[0_18px_45px_rgba(20,36,58,0.1)] transition-all duration-500">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#14243A]">
                  <Image
                    src={treatment.image}
                    alt={treatment.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#14243A]/45 via-transparent to-transparent opacity-80"
                  />
                  <span className="absolute bottom-3.5 left-4 text-[0.66rem] uppercase tracking-[0.22em] text-[#F8F5F1] bg-[#14243A]/75 backdrop-blur-sm px-3 py-1 rounded-[2px] border border-[#C49A8A]/30">
                    {treatment.subtitle}
                  </span>
                </div>

                <div className="flex flex-col flex-1 p-7 sm:p-8">
                  <h3 className="font-serif text-[1.65rem] font-medium text-[#14243A] leading-snug mb-3 group-hover:text-[#263B54] transition-colors">
                    {treatment.name}
                  </h3>

                  <p className="font-sans text-sm text-[#393638]/85 font-light leading-relaxed mb-6 flex-1">
                    {treatment.shortDescription}
                  </p>

                  {/* Duration & Pricing Placeholders */}
                  <div className="pt-4 pb-5 border-t border-b border-[#E9DED4] space-y-1.5 text-xs text-[#263B54]">
                    <div className="flex items-center gap-2">
                      <IconClock className="w-3.5 h-3.5 text-[#C49A8A] shrink-0" />
                      <span className="font-medium tracking-wide">
                        {treatment.durationPlaceholder}
                      </span>
                    </div>
                    <p className="pl-5.5 text-[#393638]/70 font-light">
                      {treatment.pricePlaceholder}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setActiveTreatment(treatment)}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#14243A] hover:text-[#C49A8A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A] rounded-sm"
                    >
                      Discover More
                      <IconArrowRight className="w-3.5 h-3.5 text-[#C49A8A] transition-transform duration-300 group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onSelectTreatment(treatment.name)}
                      className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-[#C49A8A] hover:text-[#14243A] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A] rounded-sm"
                    >
                      Reserve
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Treatment Detail Modal */}
      {activeTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#14243A]/75 backdrop-blur-sm"
          onClick={() => setActiveTreatment(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#F8F5F1] text-[#393638] rounded-[2px] overflow-hidden shadow-2xl border border-[#C49A8A]/35 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveTreatment(null)}
              aria-label="Close treatment details"
              className="absolute top-4 right-4 z-10 p-2 bg-[#14243A]/80 hover:bg-[#14243A] text-[#FFFFFF] rounded-[2px] transition-colors cursor-pointer"
            >
              <IconClose className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/9] bg-[#14243A]">
              <Image
                src={activeTreatment.image}
                alt={activeTreatment.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14243A]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-[0.68rem] uppercase tracking-[0.26em] text-[#E9DED4] mb-1">
                  {activeTreatment.subtitle}
                </p>
                <h3
                  id="treatment-modal-title"
                  className="font-serif text-3xl sm:text-4xl text-[#FFFFFF]"
                >
                  {activeTreatment.name}
                </h3>
              </div>
            </div>

            <div className="p-7 sm:p-9 space-y-6">
              <p className="font-sans text-sm sm:text-base leading-relaxed text-[#393638]/90 font-light">
                {activeTreatment.fullDescription}
              </p>

              <div className="bg-[#FFFFFF] border border-[#E9DED4] p-5 rounded-[2px]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#14243A] mb-3">
                  Session Highlights
                </p>
                <ul className="space-y-2.5">
                  {activeTreatment.focusAreas.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#393638]/85 font-light"
                    >
                      <IconCheck className="w-4 h-4 text-[#C49A8A] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-[#E9DED4]">
                <div className="text-xs text-[#263B54] space-y-1">
                  <p className="font-semibold">
                    {activeTreatment.durationPlaceholder}
                  </p>
                  <p className="text-[#393638]/75">
                    {activeTreatment.pricePlaceholder}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookFromModal(activeTreatment.name)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-colors cursor-pointer"
                >
                  Book This Treatment
                  <IconArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
