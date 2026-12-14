import React from "react";
import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { IconArrowRight } from "./Icons";
import { SITE_CONFIG } from "@/lib/site-config";

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  eyebrow,
  title,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F8F5F1] text-[#393638]">
      <header className="bg-[#14243A] border-b border-[#C49A8A]/25 py-5">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 flex items-center justify-between gap-4">
          <Link href="/" aria-label={`Return to ${SITE_CONFIG.brandName} Home`}>
            <BrandLogo variant="light" />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#E9DED4] hover:text-[#C49A8A] transition-colors"
          >
            Back to Sanctuary
            <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <main className="flex-1 py-16 sm:py-24">
        <article className="mx-auto max-w-3xl px-6 sm:px-8 bg-[#FFFFFF] border border-[#E9DED4] p-8 sm:p-14 rounded-[2px] shadow-[0_12px_40px_rgba(20,36,58,0.05)]">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#C49A8A] mb-3">
            {eyebrow}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-[#14243A] mb-8 pb-6 border-b border-[#E9DED4]">
            {title}
          </h1>
          <div className="space-y-6 text-sm sm:text-[0.95rem] leading-relaxed font-light text-[#393638]/90">
            {children}
          </div>
        </article>
      </main>

      <footer className="bg-[#14243A] text-[#E9DED4]/75 py-8 border-t border-[#C49A8A]/20">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-light">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}.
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
      </footer>
    </div>
  );
}
