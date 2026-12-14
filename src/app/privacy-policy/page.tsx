import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Spa Kingdom appointment inquiries and guest care.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout eyebrow="Guest Care & Discretion" title="Privacy Policy">
      <p>
        At <strong className="font-medium text-[#14243A]">{SITE_CONFIG.brandName}</strong>,
        guest confidentiality and personal discretion are foundational to our
        hospitality. This template outlines how appointment inquiry details are
        handled.
      </p>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-[#14243A]">
          1. Information Collected
        </h2>
        <p>
          When submitting an appointment inquiry, you may provide your name,
          phone number, email address, preferred treatment, and requested date
          and time solely to coordinate your spa reservation.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-[#14243A]">
          2. Purpose &amp; Confidentiality
        </h2>
        <p>
          Guest contact preferences and wellness consultation notes are used
          exclusively to prepare your suite, schedule therapies, and communicate
          appointment updates. Personal details are never sold or shared with
          unauthorised third parties.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-[#14243A]">
          3. Contact &amp; Updates
        </h2>
        <p>
          For privacy inquiries or to update your guest preferences, please
          reach our concierge at{" "}
          <span className="text-[#14243A] font-medium">
            {SITE_CONFIG.contact.emailPlaceholder}
          </span>{" "}
          or{" "}
          <a
            href={`tel:+${SITE_CONFIG.contact.whatsappNumber}`}
            className="text-[#14243A] font-medium hover:text-[#C49A8A] transition-colors"
          >
            {SITE_CONFIG.contact.phonePlaceholder}
          </a>
          .
        </p>
      </section>
    </LegalPageLayout>
  );
}
