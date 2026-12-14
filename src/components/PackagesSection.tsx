"use client";

import React from "react";
import { WELLNESS_PACKAGES } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { IconArrowRight, IconCheck, IconClock } from "./Icons";

interface PackagesSectionProps {
  onSelectTreatment: (packageName: string) => void;
}

export function PackagesSection({ onSelectTreatment }: PackagesSectionProps) {
  return (
    <section
      id="packages"
      className="py-24 sm:py-32 bg-[#E9DED4]/55 text-[#393638] border-y border-[#E9DED4]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
                Wellness Packages
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.12] text-[#14243A]">
                Curated Rituals for{" "}
                <span className="italic text-[#263B54]">Unhurried Renewal.</span>
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm text-[#393638]/80 font-light leading-relaxed">
              Thoughtfully sequenced spa journeys combining bodywork, facial care,
              and serene lounge repose for individuals and couples.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {WELLNESS_PACKAGES.map((pkg, idx) => (
            <Reveal key={pkg.id} delayMs={idx * 90}>
              <article className="h-full flex flex-col justify-between bg-[#FFFFFF] border border-[#E9DED4] p-8 sm:p-9 rounded-[2px] shadow-[0_10px_30px_rgba(20,36,58,0.05)] hover:border-[#C49A8A]/70 transition-all duration-300">
                <div>
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[#C49A8A] mb-3">
                    {pkg.audience}
                  </p>
                  <h3 className="font-serif text-[1.75rem] text-[#14243A] leading-snug mb-4">
                    {pkg.name}
                  </h3>
                  <p className="font-sans text-sm text-[#393638]/80 font-light leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <ul className="space-y-2.5 pt-5 border-t border-[#E9DED4] mb-7">
                    {pkg.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2.5 text-sm text-[#393638]/85 font-light"
                      >
                        <IconCheck className="w-4 h-4 text-[#C49A8A] mt-0.5 shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-[#E9DED4]">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#263B54] mb-1">
                    <IconClock className="w-3.5 h-3.5 text-[#C49A8A]" />
                    <span>{pkg.durationPlaceholder}</span>
                  </div>
                  <p className="text-xs text-[#393638]/70 font-light pl-5.5 mb-6">
                    {pkg.pricePlaceholder}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectTreatment(pkg.name)}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-[#14243A] hover:bg-[#14243A] text-[#14243A] hover:text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-colors duration-300 cursor-pointer"
                  >
                    Select Package
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
