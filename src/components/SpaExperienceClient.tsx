"use client";

import React, { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { AboutSection } from "./AboutSection";
import { TreatmentsSection } from "./TreatmentsSection";
import { PackagesSection } from "./PackagesSection";
import { WhyChooseSection } from "./WhyChooseSection";
import { SignatureSection } from "./SignatureSection";
import { GallerySection } from "./GallerySection";
import { TestimonialsSection } from "./TestimonialsSection";
import { BookingSection } from "./BookingSection";
import { Footer } from "./Footer";
import { MobileStickyCTA } from "./MobileStickyCTA";

export function SpaExperienceClient() {
  const [selectedTreatment, setSelectedTreatment] = useState("");

  const handleSelectTreatment = (treatmentName: string) => {
    setSelectedTreatment(treatmentName);
    const bookingEl = document.getElementById("booking");
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <TreatmentsSection onSelectTreatment={handleSelectTreatment} />
        <PackagesSection onSelectTreatment={handleSelectTreatment} />
        <WhyChooseSection />
        <SignatureSection />
        <GallerySection />
        <TestimonialsSection />
        <BookingSection
          selectedTreatment={selectedTreatment}
          onTreatmentChange={setSelectedTreatment}
        />
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
