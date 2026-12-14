"use client";

import React, { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { BrandLogo } from "./BrandLogo";
import { IconClose, IconMenu } from "./Icons";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "bg-[#14243A]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(20,36,58,0.22)] border-b border-[#C49A8A]/20 py-3.5"
          : "bg-gradient-to-b from-[#14243A]/75 via-[#14243A]/35 to-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between gap-4">
        <a
          href="#home"
          aria-label={`${SITE_CONFIG.brandName} Home`}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A] rounded-sm"
        >
          <BrandLogo variant="light" />
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.8rem] uppercase tracking-[0.16em] text-[#F8F5F1]/90 hover:text-[#C49A8A] transition-colors duration-300 font-medium whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <a
            href="#booking"
            className="inline-flex items-center justify-center px-6 py-2.5 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-[0.75rem] font-semibold uppercase tracking-[0.18em] rounded-[2px] transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E9DED4]"
          >
            Book Appointment
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden p-2 text-[#F8F5F1] hover:text-[#C49A8A] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A] rounded-sm"
        >
          {mobileOpen ? <IconClose /> : <IconMenu />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileOpen ? "max-h-[480px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <nav
          aria-label="Mobile Navigation"
          className="px-6 pt-4 pb-6 bg-[#14243A] border-t border-[#C49A8A]/20 flex flex-col gap-1"
        >
          {SITE_CONFIG.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-xs uppercase tracking-[0.2em] text-[#F8F5F1]/90 hover:text-[#C49A8A] border-b border-[#FFFFFF]/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#booking"
            onClick={() => setMobileOpen(false)}
            className="mt-4 inline-flex items-center justify-center px-6 py-3.5 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-colors"
          >
            Book Appointment
          </a>
        </nav>
      </div>
    </header>
  );
}
