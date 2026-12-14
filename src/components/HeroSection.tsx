import React from "react";
import Image from "next/image";
import { IconArrowRight } from "./Icons";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] lg:min-h-screen flex items-center justify-center overflow-hidden bg-[#14243A]"
    >
      {/* Full-width luxury spa photography */}
      <Image
        src="/images/hero-spa.jpg"
        alt="Spa Kingdom luxury spa treatment room with warm candlelight, ivory massage beds, and natural stone textures"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-[1.02]"
      />

      {/* Subtle Midnight Blue editorial overlays for contrast & mood */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#14243A]/75 via-[#14243A]/50 to-[#14243A]/85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#14243A]/65 via-[#14243A]/25 to-[#14243A]/55"
      />

      {/* Editorial Hero Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 sm:px-10 pt-24 pb-20 text-center">
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-8 bg-[#C49A8A]/80" aria-hidden="true" />
          <p className="font-sans text-[0.7rem] sm:text-xs font-medium uppercase tracking-[0.34em] text-[#E9DED4]">
            ESCAPE THE ORDINARY
          </p>
          <span className="h-px w-8 bg-[#C49A8A]/80" aria-hidden="true" />
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] font-normal tracking-[0.02em] leading-[1.06] text-[#FFFFFF] mb-7">
          Discover the Art of{" "}
          <span className="italic font-normal text-[#E9DED4]">Relaxation.</span>
        </h1>

        <p className="mx-auto max-w-2xl font-sans text-sm sm:text-base lg:text-[1.06rem] leading-relaxed text-[#E9DED4]/90 font-light mb-11">
          Experience exceptional spa therapies, personalised wellness treatments
          and a peaceful sanctuary designed to restore your mind, body and soul.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <a
            href="#treatments"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-all duration-300 shadow-[0_10px_25px_rgba(20,36,58,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9DED4]"
          >
            Explore Treatments
            <IconArrowRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="#booking"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-[#E9DED4]/55 hover:border-[#C49A8A] bg-[#14243A]/40 hover:bg-[#14243A]/75 text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] backdrop-blur-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A]"
          >
            Book Your Experience
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About Spa Kingdom"
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-8 left-1/2 -translate-x-1/2 text-[#E9DED4]/75 hover:text-[#C49A8A] transition-colors"
      >
        <span className="text-[0.65rem] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="w-px h-7 bg-gradient-to-b from-[#C49A8A] to-transparent" />
      </a>
    </section>
  );
}
