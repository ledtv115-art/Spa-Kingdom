"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  PREFERRED_TIMES,
  SITE_CONFIG,
  TREATMENTS,
  WELLNESS_PACKAGES,
} from "@/lib/site-config";
import { Reveal } from "./Reveal";
import {
  IconCalendar,
  IconCheck,
  IconClock,
  IconMail,
  IconMapPin,
  IconPhone,
  IconWhatsApp,
} from "./Icons";

interface BookingSectionProps {
  selectedTreatment: string;
  onTreatmentChange: (treatment: string) => void;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
}

interface SubmittedBooking extends FormValues {
  treatment: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  treatment?: string;
  preferredDate?: string;
  preferredTime?: string;
}

export function BookingSection({
  selectedTreatment,
  onTreatmentChange,
}: BookingSectionProps) {
  const dateInputRef = useRef<HTMLInputElement | null>(null);
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    phone: "",
    email: "",
    preferredDate: "",
    preferredTime: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBooking, setSubmittedBooking] =
    useState<SubmittedBooking | null>(null);

  useEffect(() => {
    if (!dateInputRef.current) return;
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    dateInputRef.current.min = `${yyyy}-${mm}-${dd}`;
  }, []);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    const cleanPhone = values.phone.replace(/[^\d+]/g, "");
    if (cleanPhone.length < 7) {
      next.phone = "Please enter a valid contact phone number.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!selectedTreatment) {
      next.treatment = "Please select a treatment or wellness package.";
    }
    if (!values.preferredDate) {
      next.preferredDate = "Please select your preferred date.";
    }
    if (!values.preferredTime) {
      next.preferredTime = "Please choose a preferred appointment time.";
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmittedBooking({ ...values, treatment: selectedTreatment });
  };

  const buildWhatsAppUrl = (source: {
    fullName: string;
    phone: string;
    treatment: string;
    preferredDate: string;
    preferredTime: string;
  }) => {
    const details = [
      `Hello ${SITE_CONFIG.brandName},`,
      `I would like to request an appointment:`,
      source.fullName ? `• Guest Name: ${source.fullName}` : null,
      source.treatment ? `• Treatment: ${source.treatment}` : null,
      source.preferredDate ? `• Preferred Date: ${source.preferredDate}` : null,
      source.preferredTime ? `• Preferred Time: ${source.preferredTime}` : null,
      source.phone ? `• Phone: ${source.phone}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const base = SITE_CONFIG.contact.whatsappNumber
      ? `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`
      : "https://wa.me/";
    return `${base}?text=${encodeURIComponent(details)}`;
  };

  const handleFieldChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleTreatmentSelect = (val: string) => {
    onTreatmentChange(val);
    setSubmittedBooking(null);
    if (errors.treatment) {
      setErrors((prev) => ({ ...prev, treatment: undefined }));
    }
  };

  const showConfirmation =
    submittedBooking !== null &&
    submittedBooking.treatment === selectedTreatment;

  return (
    <section
      id="booking"
      className="py-24 sm:py-32 bg-[#F8F5F1] text-[#393638] border-t border-[#E9DED4]"
    >
      <div id="contact" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <Reveal>
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-[#C49A8A] mb-4">
              Private Reservations
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.12] text-[#14243A] mb-4">
              Your Journey to Relaxation{" "}
              <span className="italic text-[#263B54]">Begins Here.</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#393638]/80 font-light leading-relaxed">
              Request your preferred treatment and time below, or connect directly
              via WhatsApp concierge for bespoke scheduling assistance.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Midnight Blue Concierge Info Column */}
          <Reveal className="lg:col-span-5">
            <div className="h-full bg-[#14243A] text-[#F8F5F1] p-8 sm:p-11 rounded-[2px] flex flex-col justify-between shadow-[0_24px_60px_rgba(20,36,58,0.14)] border border-[#C49A8A]/25">
              <div>
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-[#C49A8A] mb-3">
                  Spa Concierge
                </p>
                <h3 className="font-serif text-3xl text-[#FFFFFF] mb-4">
                  Plan Your Visit
                </h3>
                <p className="text-sm text-[#E9DED4]/80 font-light leading-relaxed mb-8">
                  We recommend arriving fifteen minutes prior to your scheduled
                  session to unwind in our relaxation lounge and complete a brief
                  personal wellness preference consultation.
                </p>

                <div className="space-y-5 pt-6 border-t border-[#C49A8A]/25 text-sm">
                  <div className="flex items-start gap-3.5">
                    <IconMapPin className="w-4 h-4 text-[#C49A8A] mt-1 shrink-0" />
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#E9DED4]/65 mb-0.5">
                        Location
                      </p>
                      <p className="text-[#FFFFFF] font-light">
                        {SITE_CONFIG.contact.addressPlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <IconPhone className="w-4 h-4 text-[#C49A8A] mt-1 shrink-0" />
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#E9DED4]/65 mb-0.5">
                        Telephone
                      </p>
                      <a
                        href={`tel:+${SITE_CONFIG.contact.whatsappNumber}`}
                        className="text-[#FFFFFF] font-light hover:text-[#C49A8A] transition-colors"
                      >
                        {SITE_CONFIG.contact.phonePlaceholder}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <IconMail className="w-4 h-4 text-[#C49A8A] mt-1 shrink-0" />
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#E9DED4]/65 mb-0.5">
                        Email
                      </p>
                      <p className="text-[#FFFFFF] font-light">
                        {SITE_CONFIG.contact.emailPlaceholder}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <IconClock className="w-4 h-4 text-[#C49A8A] mt-1 shrink-0" />
                    <div>
                      <p className="text-[0.68rem] uppercase tracking-[0.2em] text-[#E9DED4]/65 mb-0.5">
                        Business Hours
                      </p>
                      <p className="text-[#FFFFFF] font-light">
                        {SITE_CONFIG.contact.hoursPlaceholder}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary WhatsApp Booking Option */}
              <div className="mt-10 pt-7 border-t border-[#C49A8A]/25">
                <p className="text-xs text-[#E9DED4]/80 font-light mb-4">
                  Prefer direct messaging for instant availability inquiries?
                </p>
                <a
                  href={buildWhatsAppUrl({
                    ...values,
                    treatment: selectedTreatment,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 border border-[#C49A8A] text-[#E9DED4] hover:bg-[#C49A8A] hover:text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-all duration-300"
                >
                  <IconWhatsApp className="w-4 h-4" />
                  Book via WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          {/* Booking Form Column */}
          <Reveal delayMs={100} className="lg:col-span-7">
            <div className="h-full bg-[#FFFFFF] border border-[#E9DED4] p-7 sm:p-11 rounded-[2px] shadow-[0_18px_50px_rgba(20,36,58,0.06)]">
              {showConfirmation && submittedBooking ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="h-full flex flex-col justify-center py-6"
                >
                  <div className="w-12 h-12 rounded-full bg-[#14243A] text-[#C49A8A] flex items-center justify-center mb-6">
                    <IconCheck className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C49A8A] mb-2">
                    Request Received
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#14243A] mb-4">
                    Thank You, {submittedBooking.fullName}.
                  </h3>
                  <p className="text-sm text-[#393638]/85 font-light leading-relaxed mb-6 max-w-xl">
                    Your appointment preference for{" "}
                    <strong className="font-medium text-[#14243A]">
                      {submittedBooking.treatment}
                    </strong>{" "}
                    on{" "}
                    <strong className="font-medium text-[#14243A]">
                      {submittedBooking.preferredDate}
                    </strong>{" "}
                    at{" "}
                    <strong className="font-medium text-[#14243A]">
                      {submittedBooking.preferredTime}
                    </strong>{" "}
                    is ready. You may also send these details directly via
                    WhatsApp to expedite confirmation.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={buildWhatsAppUrl(submittedBooking)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#C49A8A] hover:bg-[#b28675] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-colors"
                    >
                      <IconWhatsApp className="w-4 h-4" />
                      Confirm via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedBooking(null);
                        onTreatmentChange("");
                        setValues({
                          fullName: "",
                          phone: "",
                          email: "",
                          preferredDate: "",
                          preferredTime: "",
                        });
                      }}
                      className="inline-flex items-center justify-center px-7 py-3.5 border border-[#14243A]/30 hover:border-[#14243A] text-[#14243A] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-colors cursor-pointer"
                    >
                      New Request
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-6"
                  aria-label="Appointment Booking Form"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14243A] mb-2"
                      >
                        Full Name <span className="text-[#C49A8A]">*</span>
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        value={values.fullName}
                        onChange={(e) =>
                          handleFieldChange("fullName", e.target.value)
                        }
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={
                          errors.fullName ? "error-fullName" : undefined
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F5F1] border border-[#E9DED4] focus:border-[#C49A8A] focus:bg-[#FFFFFF] text-sm text-[#393638] rounded-[2px] outline-none transition-colors"
                      />
                      {errors.fullName && (
                        <p
                          id="error-fullName"
                          className="mt-1.5 text-xs text-[#9e4747]"
                        >
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14243A] mb-2"
                      >
                        Phone Number <span className="text-[#C49A8A]">*</span>
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={values.phone}
                        onChange={(e) =>
                          handleFieldChange("phone", e.target.value)
                        }
                        placeholder="Your contact number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "error-phone" : undefined
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F5F1] border border-[#E9DED4] focus:border-[#C49A8A] focus:bg-[#FFFFFF] text-sm text-[#393638] rounded-[2px] outline-none transition-colors"
                      />
                      {errors.phone && (
                        <p
                          id="error-phone"
                          className="mt-1.5 text-xs text-[#9e4747]"
                        >
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14243A] mb-2"
                      >
                        Email Address <span className="text-[#C49A8A]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={(e) =>
                          handleFieldChange("email", e.target.value)
                        }
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? "error-email" : undefined
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F5F1] border border-[#E9DED4] focus:border-[#C49A8A] focus:bg-[#FFFFFF] text-sm text-[#393638] rounded-[2px] outline-none transition-colors"
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 text-xs text-[#9e4747]"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Select Treatment */}
                    <div>
                      <label
                        htmlFor="booking-treatment"
                        className="block text-xs font-semibold uppercase tracking-[0.18em] text-[#14243A] mb-2"
                      >
                        Select Treatment{" "}
                        <span className="text-[#C49A8A]">*</span>
                      </label>
                      <select
                        id="booking-treatment"
                        name="treatment"
                        value={selectedTreatment}
                        onChange={(e) => handleTreatmentSelect(e.target.value)}
                        aria-invalid={Boolean(errors.treatment)}
                        aria-describedby={
                          errors.treatment ? "error-treatment" : undefined
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F5F1] border border-[#E9DED4] focus:border-[#C49A8A] focus:bg-[#FFFFFF] text-sm text-[#393638] rounded-[2px] outline-none transition-colors"
                      >
                        <option value="">Choose a treatment or ritual</option>
                        <optgroup label="Signature Treatments">
                          {TREATMENTS.map((t) => (
                            <option key={t.id} value={t.name}>
                              {t.name}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="Wellness Packages">
                          {WELLNESS_PACKAGES.map((p) => (
                            <option key={p.id} value={p.name}>
                              {p.name}
                            </option>
                          ))}
                        </optgroup>
                      </select>
                      {errors.treatment && (
                        <p
                          id="error-treatment"
                          className="mt-1.5 text-xs text-[#9e4747]"
                        >
                          {errors.treatment}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14243A] mb-2"
                      >
                        <IconCalendar className="w-3.5 h-3.5 text-[#C49A8A]" />
                        <span>
                          Preferred Date{" "}
                          <span className="text-[#C49A8A]">*</span>
                        </span>
                      </label>
                      <input
                        ref={dateInputRef}
                        id="booking-date"
                        name="preferredDate"
                        type="date"
                        value={values.preferredDate}
                        onChange={(e) =>
                          handleFieldChange("preferredDate", e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={
                          errors.preferredDate ? "error-date" : undefined
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F5F1] border border-[#E9DED4] focus:border-[#C49A8A] focus:bg-[#FFFFFF] text-sm text-[#393638] rounded-[2px] outline-none transition-colors"
                      />
                      {errors.preferredDate && (
                        <p
                          id="error-date"
                          className="mt-1.5 text-xs text-[#9e4747]"
                        >
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* Preferred Time */}
                    <div>
                      <label
                        htmlFor="booking-time"
                        className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14243A] mb-2"
                      >
                        <IconClock className="w-3.5 h-3.5 text-[#C49A8A]" />
                        <span>
                          Preferred Time{" "}
                          <span className="text-[#C49A8A]">*</span>
                        </span>
                      </label>
                      <select
                        id="booking-time"
                        name="preferredTime"
                        value={values.preferredTime}
                        onChange={(e) =>
                          handleFieldChange("preferredTime", e.target.value)
                        }
                        aria-invalid={Boolean(errors.preferredTime)}
                        aria-describedby={
                          errors.preferredTime ? "error-time" : undefined
                        }
                        className="w-full px-4 py-3.5 bg-[#F8F5F1] border border-[#E9DED4] focus:border-[#C49A8A] focus:bg-[#FFFFFF] text-sm text-[#393638] rounded-[2px] outline-none transition-colors"
                      >
                        <option value="">Select preferred time</option>
                        {PREFERRED_TIMES.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <p
                          id="error-time"
                          className="mt-1.5 text-xs text-[#9e4747]"
                        >
                          {errors.preferredTime}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center px-8 py-4 bg-[#14243A] hover:bg-[#263B54] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.22em] rounded-[2px] transition-colors duration-300 shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C49A8A]"
                    >
                      Submit Booking
                    </button>

                    <a
                      href={buildWhatsAppUrl({
                        ...values,
                        treatment: selectedTreatment,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-[#C49A8A] text-[#14243A] hover:bg-[#C49A8A] hover:text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.2em] rounded-[2px] transition-colors duration-300"
                    >
                      <IconWhatsApp className="w-4 h-4" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
