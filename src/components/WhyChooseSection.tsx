import React from "react";
import { WHY_CHOOSE_ITEMS } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import {
  IconAmbience,
  IconHygiene,
  IconPersonalised,
  IconTherapists,
} from "./Icons";

function PillarIcon({
  name,
}: {
  name: (typeof WHY_CHOOSE_ITEMS)[number]["iconName"];
}) {
  switch (name) {
    case "therapists":
      return <IconTherapists className="w-7 h-7 text-[#C49A8A]" />;
    case "ambience":
      return <IconAmbience className="w-7 h-7 text-[#C49A8A]" />;
    case "personalised":
      return <IconPersonalised className="w-7 h-7 text-[#C49A8A]" />;
    case "hygiene":
      return <IconHygiene className="w-7 h-7 text-[#C49A8A]" />;
  }
}

export function WhyChooseSection() {
  return (
    <section
      aria-labelledby="why-spa-kingdom-heading"
      className="py-24 sm:py-32 bg-[#14243A] text-[#F8F5F1] relative overflow-hidden"
    >
      {/* Subtle architectural hairline border accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C49A8A]/45 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-16 sm:mb-20">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
              The Spa Kingdom Standard
            </p>
            <h2
              id="why-spa-kingdom-heading"
              className="font-serif text-4xl sm:text-5xl font-normal leading-[1.12] text-[#FFFFFF] mb-5"
            >
              Why Choose{" "}
              <span className="italic text-[#E9DED4]">Spa Kingdom.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#E9DED4]/80 font-light leading-relaxed">
              Quiet excellence across every detail—thoughtful hospitality,
              attentive care, and an environment crafted purely for your repose.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 lg:gap-8">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delayMs={idx * 85}>
              <div className="h-full p-8 bg-[#263B54]/45 border border-[#C49A8A]/25 hover:border-[#C49A8A]/70 rounded-[2px] transition-all duration-300 flex flex-col">
                <div className="w-13 h-13 flex items-center justify-center border border-[#C49A8A]/40 rounded-[2px] bg-[#14243A]/60 mb-6">
                  <PillarIcon name={item.iconName} />
                </div>

                <h3 className="font-serif text-2xl text-[#FFFFFF] mb-3">
                  {item.title}
                </h3>

                <p className="font-sans text-sm text-[#E9DED4]/80 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
