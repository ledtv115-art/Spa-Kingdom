import React from "react";
import Link from "next/link";
import { SITE_CONFIG, TREATMENTS } from "@/lib/site-config";
import { BrandLogo } from "./BrandLogo";
import {
  IconClock,
  IconFacebook,
  IconInstagram,
  IconMail,
  IconMapPin,
  IconPhone,
} from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#14243A] text-[#E9DED4] pt-20 pb-24 md:pb-12 border-t border-[#C49A8A]/25">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-[#FFFFFF]/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#home" aria-label={`${SITE_CONFIG.brandName} Home`}>
              <BrandLogo variant="light" />
            </a>
            <p className="text-sm text-[#E9DED4]/75 font-light leading-relaxed max-w-sm">
              A refined sanctuary for men and women dedicated to restorative spa
              therapies, calm architectural beauty, and unhurried personal
              wellbeing.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={SITE_CONFIG.social.instagramHref}
                aria-label="Spa Kingdom on Instagram"
                className="w-10 h-10 flex items-center justify-center rounded-[2px] border border-[#C49A8A]/40 text-[#C49A8A] hover:bg-[#C49A8A] hover:text-[#FFFFFF] transition-colors"
              >
                <IconInstagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.social.facebookHref}
                aria-label="Spa Kingdom on Facebook"
                className="w-10 h-10 flex items-center justify-center rounded-[2px] border border-[#C49A8A]/40 text-[#C49A8A] hover:bg-[#C49A8A] hover:text-[#FFFFFF] transition-colors"
              >
                <IconFacebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C49A8A] mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm font-light">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E9DED4]/80 hover:text-[#C49A8A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-[#E9DED4]/80 hover:text-[#C49A8A] transition-colors"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Treatment Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C49A8A] mb-5">
              Treatments
            </h3>
            <ul className="space-y-3 text-sm font-light">
              {TREATMENTS.map((treatment) => (
                <li key={treatment.id}>
                  <a
                    href="#treatments"
                    className="text-[#E9DED4]/80 hover:text-[#C49A8A] transition-colors"
                  >
                    {treatment.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C49A8A] mb-5">
              Contact &amp; Hours
            </h3>
            <ul className="space-y-4 text-sm font-light text-[#E9DED4]/80">
              <li className="flex items-start gap-3">
                <IconMapPin className="w-4 h-4 text-[#C49A8A] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.contact.addressPlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <IconPhone className="w-4 h-4 text-[#C49A8A] mt-0.5 shrink-0" />
                <a
                  href={`tel:+${SITE_CONFIG.contact.whatsappNumber}`}
                  className="hover:text-[#C49A8A] transition-colors"
                >
                  {SITE_CONFIG.contact.phonePlaceholder}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <IconMail className="w-4 h-4 text-[#C49A8A] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.contact.emailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-3">
                <IconClock className="w-4 h-4 text-[#C49A8A] mt-0.5 shrink-0" />
                <span>{SITE_CONFIG.contact.hoursPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E9DED4]/65 font-light">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#C49A8A] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#C49A8A] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
