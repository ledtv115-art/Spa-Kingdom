"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { GALLERY_ITEMS, GalleryItem } from "@/lib/site-config";
import { Reveal } from "./Reveal";
import { IconClose, IconExpand } from "./Icons";

const CATEGORIES = [
  "All",
  "Luxury Massage Rooms",
  "Spa Interiors",
  "Treatment Experiences",
  "Relaxation Lounge",
  "Reception Area",
] as const;

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#F8F5F1] text-[#393638]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 sm:mb-14">
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
                Atmosphere &amp; Spaces
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.12] text-[#14243A]">
                Inside the{" "}
                <span className="italic text-[#263B54]">Sanctuary.</span>
              </h2>
            </div>

            {/* Category filter bar */}
            <div
              role="tablist"
              aria-label="Filter gallery by spa space"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-[0.7rem] uppercase tracking-[0.16em] rounded-[2px] border transition-all duration-300 cursor-pointer ${
                      active
                        ? "bg-[#14243A] text-[#FFFFFF] border-[#14243A]"
                        : "bg-[#FFFFFF] text-[#263B54] border-[#E9DED4] hover:border-[#C49A8A]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Architectural Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 ${
            selectedCategory === "All"
              ? "md:auto-rows-[250px] lg:auto-rows-[275px]"
              : "md:auto-rows-[300px]"
          }`}
        >
          {visibleItems.map((item, idx) => (
            <Reveal
              key={item.id}
              delayMs={idx * 65}
              className={
                selectedCategory === "All"
                  ? item.spanClass
                  : "md:col-span-6 lg:col-span-4"
              }
            >
              <button
                type="button"
                onClick={() => setLightboxItem(item)}
                className="group relative w-full h-full min-h-[260px] md:min-h-0 overflow-hidden rounded-[2px] bg-[#14243A] text-left block cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A]"
                aria-label={`View ${item.title} (${item.category})`}
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#14243A]/85 via-[#14243A]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-500"
                />

                <div className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-[2px] bg-[#14243A]/60 border border-[#C49A8A]/40 text-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <IconExpand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-[0.65rem] uppercase tracking-[0.24em] text-[#C49A8A] mb-1">
                    {item.category}
                  </p>
                  <p className="font-serif text-xl sm:text-2xl text-[#FFFFFF]">
                    {item.title}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#14243A]/90 backdrop-blur-sm"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#14243A] border border-[#C49A8A]/35 rounded-[2px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 p-2 bg-[#14243A]/85 hover:bg-[#C49A8A] text-[#FFFFFF] rounded-[2px] transition-colors cursor-pointer"
            >
              <IconClose className="w-5 h-5" />
            </button>

            <div className="relative aspect-[16/10] bg-[#14243A]">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            <div className="px-6 py-4 bg-[#14243A] border-t border-[#C49A8A]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.22em] text-[#C49A8A]">
                  {lightboxItem.category}
                </p>
                <p className="font-serif text-2xl text-[#FFFFFF]">
                  {lightboxItem.title}
                </p>
              </div>
              <p className="text-xs text-[#E9DED4]/75 font-light max-w-md">
                {lightboxItem.alt}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
