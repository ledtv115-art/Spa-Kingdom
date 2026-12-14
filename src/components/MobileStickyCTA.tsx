"use client";

import React, { useEffect, useState } from "react";
import { IconCalendar } from "./Icons";

export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="bg-[#14243A]/95 backdrop-blur-md border-t border-[#C49A8A]/35 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_25px_rgba(20,36,58,0.28)]">
        <div className="min-w-0">
          <p className="font-serif text-base text-[#FFFFFF] truncate">
            Spa Kingdom Sanctuary
          </p>
          <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[#C49A8A] truncate">
            Private Spa Reservations
          </p>
        </div>
        <a
          href="#booking"
          className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-[0.7rem] font-semibold uppercase tracking-[0.18em] rounded-[2px] transition-colors"
        >
          <IconCalendar className="w-3.5 h-3.5" />
          Book Now
        </a>
      </div>
    </div>
  );
}
