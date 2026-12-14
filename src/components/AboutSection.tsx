import React from "react";
import Image from "next/image";
import { Reveal } from "./Reveal";
import { IconArrowRight } from "./Icons";

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 bg-[#F8F5F1] text-[#393638] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Luxury Spa Interior Photograph */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[3/4] max-w-lg mx-auto lg:mx-0 overflow-hidden rounded-[2px] shadow-[0_24px_60px_rgba(20,36,58,0.12)]">
                  <Image
                    src="/images/about-sanctuary.jpg"
                    alt="Spa Kingdom tranquil indoor sanctuary with travertine stone and reflection pool"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
                {/* Subtle architectural frame accent */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -bottom-5 -right-3 lg:right-6 w-2/3 h-2/3 border border-[#C49A8A]/45 -z-0 pointer-events-none rounded-[2px]"
                />
              </div>
            </Reveal>
          </div>

          {/* Editorial Copy */}
          <div className="lg:col-span-6 lg:pl-4">
            <Reveal delayMs={120}>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
                About Spa Kingdom
              </p>

              <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.12] tracking-[0.01em] text-[#14243A] mb-7">
                Your Sanctuary of{" "}
                <span className="italic text-[#263B54]">Serenity.</span>
              </h2>

              <div className="w-16 h-px bg-[#C49A8A] mb-8" />

              <div className="space-y-5 font-sans text-[0.97rem] leading-[1.85] text-[#393638]/90 font-light">
                <p>
                  Created as a quiet refuge from the cadence of modern life,{" "}
                  <strong className="font-medium text-[#14243A]">
                    Spa Kingdom
                  </strong>{" "}
                  welcomes both men and women into an environment of understated
                  architectural beauty and restorative calm.
                </p>
                <p>
                  Every detail—from natural stone surfaces and hushed acoustics
                  to warm ambient candlelight and tailored botanical oils—is
                  composed to quiet the senses the moment you cross our
                  threshold.
                </p>
                <p>
                  Whether you arrive seeking targeted muscular recovery, unhurried
                  time together in a private suite, or luminous skin care, each
                  session is shaped thoughtfully around your comfort and rhythm.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-[#E9DED4] grid grid-cols-2 gap-6">
                <div>
                  <p className="font-serif text-xl sm:text-2xl text-[#14243A] mb-1">
                    For Men &amp; Women
                  </p>
                  <p className="text-xs sm:text-sm text-[#393638]/75 font-light">
                    Inclusive, calm therapies tailored to individual wellness needs.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl sm:text-2xl text-[#14243A] mb-1">
                    Private Suites
                  </p>
                  <p className="text-xs sm:text-sm text-[#393638]/75 font-light">
                    Serene individual and dual rooms designed for unhurried rest.
                  </p>
                </div>
              </div>

              <div className="mt-10">
                <a
                  href="#treatments"
                  className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#14243A] hover:text-[#C49A8A] transition-colors group"
                >
                  Explore Our Signature Therapies
                  <IconArrowRight className="w-4 h-4 text-[#C49A8A] transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
