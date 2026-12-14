import React from "react";
import { SITE_CONFIG } from "@/lib/site-config";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Architectural monogram and editorial wordmark for Spa Kingdom.
 */
export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const titleColor = variant === "light" ? "text-[#FFFFFF]" : "text-[#14243A]";
  const subColor = variant === "light" ? "text-[#E9DED4]/85" : "text-[#263B54]/80";

  return (
    <span className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="18"
          cy="18"
          r="16.5"
          stroke="#C49A8A"
          strokeWidth="1"
          strokeOpacity="0.85"
        />
        <path
          d="M18 7.5C14.8 11.8 14.8 17.5 18 22.5C21.2 17.5 21.2 11.8 18 7.5Z"
          stroke="#C49A8A"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M10.5 16.5C13.8 16.5 16.4 18.8 18 22.5C14.2 22.2 11.3 19.9 10.5 16.5Z"
          stroke="#C49A8A"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 16.5C22.2 16.5 19.6 18.8 18 22.5C21.8 22.2 24.7 19.9 25.5 16.5Z"
          stroke="#C49A8A"
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <path
          d="M12.5 26.2C14.3 25.4 16.1 25 18 25C19.9 25 21.7 25.4 23.5 26.2"
          stroke="#C49A8A"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.15rem] sm:text-[1.3rem] font-semibold tracking-[0.22em] ${titleColor}`}
        >
          {SITE_CONFIG.brandShort}
        </span>
        <span
          className={`font-sans text-[0.58rem] sm:text-[0.62rem] font-medium tracking-[0.34em] mt-1 ${subColor}`}
        >
          {SITE_CONFIG.brandSub}
        </span>
      </span>
    </span>
  );
}
