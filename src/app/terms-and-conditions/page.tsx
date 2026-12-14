import type { Metadata } from "next";
import { LegalPageLayout } from "@/components/LegalPageLayout";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Reservation guidelines and Terms & Conditions for Spa Kingdom.",
};

export default function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Sanctuary Etiquette"
      title="Terms & Conditions"
    >
      <p>
        Welcome to{" "}
        <strong className="font-medium text-[#14243A]">
          {SITE_CONFIG.brandName}
        </strong>
        . To preserve a serene, unhurried atmosphere for every guest, the
        following reservation and etiquette guidelines apply.
      </p>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-[#14243A]">
          1. Appointments &amp; Arrival
        </h2>
        <p>
          All treatments are subject to suite availability and confirmation by
          our concierge. Guests are encouraged to arrive fifteen minutes prior to
          their scheduled therapy to settle comfortably into the sanctuary.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-[#14243A]">
          2. Rescheduling &amp; Cancellations
        </h2>
        <p>
          [Cancellation &amp; Rescheduling Policy Placeholder — Insert verified
          notice window and booking terms before publishing.]
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-2xl text-[#14243A]">
          3. Personal Wellness Consultation
        </h2>
        <p>
          Guests are invited to inform their therapist of any physical
          sensitivities, allergies, or comfort preferences prior to beginning any
          massage or facial treatment so therapies may be tailored safely.
        </p>
      </section>
    </LegalPageLayout>
  );
}
